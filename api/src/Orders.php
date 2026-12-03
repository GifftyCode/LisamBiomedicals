<?php

declare(strict_types=1);

namespace Lisam;

/** Order lifecycle shared by the controllers, the webhook and the status script */
final class Orders
{
    public const STATUSES = [
        'pending_payment' => 'Awaiting payment',
        'confirmed' => 'Order confirmed',
        'preparing' => 'Being prepared',
        'dispatched' => 'Dispatched',
        'delivered' => 'Delivered',
        'cancelled' => 'Cancelled',
    ];

    public static function naira(int $amount): string
    {
        return '₦' . number_format($amount);
    }

    public static function items(int $orderId): array
    {
        return Db::run('SELECT slug, sku, name, unit, price, qty FROM order_items WHERE order_id = ? ORDER BY id', [$orderId])->fetchAll();
    }

    /**
     * Move an order along and email the customer. Used by the admin panel and the status script.
     * Returns an error message, or null when the update was saved.
     */
    public static function updateStatus(array $order, string $status, ?string $note, ?string $carrier, ?string $tracking): ?string
    {
        if ($status === 'pending_payment' || !isset(self::STATUSES[$status])) {
            return 'Please choose a valid status.';
        }
        if ($status !== 'cancelled' && $order['payment_status'] !== 'paid') {
            return 'This order has not been paid, so it can only be cancelled.';
        }
        Db::run(
            'UPDATE orders SET status = ?, carrier = COALESCE(?, carrier), tracking_number = COALESCE(?, tracking_number) WHERE id = ?',
            [$status, $carrier ?: null, $tracking ?: null, $order['id']],
        );
        self::addEvent((int) $order['id'], $status, $note ?: null);

        $label = self::STATUSES[$status];
        Mailer::send($order['email'], "Order {$order['reference']}: $label", Email::layout(
            Email::e($label),
            Email::details(['Order' => $order['reference'], 'Update' => $note, 'Carrier' => $carrier, 'Tracking number' => $tracking])
            . Email::button('Track your order', rtrim((string) Config::get('site_url'), '/') . '/account/orders/view/?ref=' . $order['reference']),
        ));
        return null;
    }

    public static function addEvent(int $orderId, string $status, ?string $note = null): void
    {
        Db::insert('order_events', ['order_id' => $orderId, 'status' => $status, 'note' => $note, 'created_at' => Db::now()]);
    }

    /**
     * Apply a Paystack verification result. Safe to call repeatedly from both the
     * return page and the webhook: only the first successful call changes the order.
     */
    public static function settle(string $reference): string
    {
        $payment = Db::run('SELECT * FROM payments WHERE reference = ?', [$reference])->fetch();
        if (!$payment) {
            return 'unknown';
        }
        if ($payment['status'] === 'paid') {
            return 'paid';
        }
        $data = Paystack::verify($reference);
        if ($data === null) {
            return 'pending';
        }
        if (($data['status'] ?? '') !== 'success') {
            return in_array($data['status'] ?? '', ['failed', 'abandoned', 'reversed'], true) ? 'failed' : 'pending';
        }
        if ((int) ($data['amount'] ?? 0) !== (int) $payment['amount'] * 100 || ($data['currency'] ?? '') !== 'NGN') {
            error_log("Payment $reference amount or currency does not match the order.");
            return 'mismatch';
        }

        $claimed = Db::run("UPDATE payments SET status = 'paid' WHERE reference = ? AND status <> 'paid'", [$reference])->rowCount();
        if ($claimed === 0) {
            return 'paid';
        }
        $first = Db::run(
            "UPDATE orders SET payment_status = 'paid', status = 'confirmed', paid_at = ? WHERE id = ? AND payment_status <> 'paid'",
            [Db::now(), $payment['order_id']],
        )->rowCount();
        $order = Db::run('SELECT * FROM orders WHERE id = ?', [$payment['order_id']])->fetch();

        if ($first === 0) {
            Mailer::notify("Second payment on order {$order['reference']}", Email::layout(
                'A second payment was received',
                '<p style="font-size:15px;line-height:1.7">Order <strong>' . Email::e($order['reference']) . '</strong> was already paid. Please check payment <strong>' . Email::e($reference) . '</strong> in Paystack and refund it.</p>',
            ));
            return 'paid';
        }
        self::addEvent((int) $order['id'], 'confirmed', 'Payment received.');
        self::sendConfirmation($order, $reference);
        return 'paid';
    }

    private static function sendConfirmation(array $order, string $paymentReference): void
    {
        $lines = [];
        foreach (self::items((int) $order['id']) as $i) {
            $lines[] = $i['qty'] . ' x ' . $i['name'] . ' (' . self::naira($i['price'] * $i['qty']) . ')';
        }
        $table = Email::details([
            'Order' => $order['reference'],
            'Items' => implode("\n", $lines),
            'Delivery' => self::naira((int) $order['shipping_fee']),
            'Total paid' => self::naira((int) $order['total']),
            'Deliver to' => implode("\n", array_filter([$order['name'], $order['organisation'], $order['address'], $order['city'] . ', ' . $order['state'], $order['phone']])),
            'Notes' => $order['notes'],
        ]);
        $link = rtrim((string) Config::get('site_url'), '/') . '/account/orders/view/?ref=' . $order['reference'];

        Mailer::send($order['email'], "Order {$order['reference']} confirmed", Email::layout(
            'Thank you for your order',
            '<p style="font-size:15px;line-height:1.7">We have received your payment and will keep you updated as your order moves.</p>' . $table . Email::button('Track your order', $link),
        ));
        Mailer::notify("Paid order {$order['reference']}: " . self::naira((int) $order['total']), Email::layout(
            'New paid order',
            $table . Email::details(['Email' => $order['email'], 'Payment reference' => $paymentReference]),
        ), $order['email']);
    }
}
