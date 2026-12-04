<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Catalog;
use Lisam\Config;
use Lisam\Db;
use Lisam\Http;
use Lisam\Orders;
use Lisam\Paystack;
use Lisam\RateLimit;
use Lisam\Shipping;
use Lisam\Validate;

final class OrderController
{
    public static function shipping(): never
    {
        $zones = [];
        foreach (Shipping::zones() as $id => $zone) {
            $zones[] = ['id' => $id] + $zone;
        }
        Http::json(['ok' => true, 'zones' => $zones, 'states' => Shipping::STATES]);
    }

    /** Create an order from the cart and start payment. Prices always come from the server. */
    public static function checkout(): never
    {
        $user = Auth::require();
        $in = Http::body();
        RateLimit::hit('checkout', 30);

        $v = new Validate($in);
        $delivery = [
            'name' => $v->text('name', 120, true, 'Name'),
            'phone' => $v->phone('phone', true),
            'organisation' => $v->text('organisation', 160),
            'address' => $v->text('address', 255, true, 'Address'),
            'city' => $v->text('city', 120, true, 'City'),
            'state' => $v->oneOf('state', Shipping::STATES),
            'notes' => $v->text('notes', 1000),
        ];
        $v->orFail();
        $delivery['zone'] = Shipping::zoneFor($delivery['state']);

        $quantities = [];
        foreach (is_array($in['items'] ?? null) ? array_slice($in['items'], 0, 100) : [] as $line) {
            $slug = is_array($line) && is_string($line['slug'] ?? null) ? $line['slug'] : '';
            $qty = is_array($line) ? (int) ($line['qty'] ?? 0) : 0;
            if ($slug !== '' && $qty > 0) {
                $quantities[$slug] = min(99, ($quantities[$slug] ?? 0) + $qty);
            }
        }
        if (!$quantities) {
            Http::error('Your cart is empty.', 422);
        }

        $items = [];
        $subtotal = 0;
        foreach ($quantities as $slug => $qty) {
            $p = Catalog::find((string) $slug);
            if ($p === null || $p['price'] === null) {
                Http::error('An item in your cart is no longer sold online. Please review your cart.', 422);
            }
            if (!$p['inStock']) {
                Http::error("{$p['name']} is on order and cannot be paid for online yet. Remove it, or ask us for a proforma invoice.", 422);
            }
            $items[] = ['slug' => (string) $slug, 'sku' => $p['sku'], 'name' => $p['name'], 'unit' => $p['unit'], 'price' => (int) $p['price'], 'qty' => $qty];
            $subtotal += (int) $p['price'] * $qty;
        }

        $fee = (int) Shipping::zones()[$delivery['zone']]['fee'];
        // The total the customer saw must match, so a price change never charges them by surprise
        if (isset($in['expected_total']) && (int) $in['expected_total'] !== $subtotal + $fee) {
            Http::error('Prices have changed since this page loaded. Please refresh and check your total.', 409);
        }

        $reference = 'LB-OR-' . strtoupper(bin2hex(random_bytes(4)));
        Db::pdo()->beginTransaction();
        $orderId = Db::insert('orders', $delivery + [
            'reference' => $reference,
            'user_id' => $user['id'],
            'email' => $user['email'],
            'status' => 'pending_payment',
            'subtotal' => $subtotal,
            'shipping_fee' => $fee,
            'total' => $subtotal + $fee,
            'created_at' => Db::now(),
        ]);
        foreach ($items as $item) {
            Db::insert('order_items', ['order_id' => $orderId] + $item);
        }
        Orders::addEvent($orderId, 'pending_payment', 'Order placed.');
        Db::pdo()->commit();

        self::startPayment($orderId, $reference, $user['email'], $subtotal + $fee);
    }

    /** Try payment again for an unpaid order */
    public static function pay(): never
    {
        $user = Auth::require();
        $in = Http::body();
        RateLimit::hit('checkout', 30);
        $order = self::own((string) ($in['reference'] ?? ''), (int) $user['id']);
        if ($order['payment_status'] === 'paid' || $order['status'] !== 'pending_payment') {
            Http::error('This order does not need a payment.', 409);
        }
        self::startPayment((int) $order['id'], $order['reference'], $order['email'], (int) $order['total']);
    }

    public static function index(): never
    {
        $user = Auth::require();
        $rows = Db::run(
            'SELECT reference, status, payment_status, total, created_at, (SELECT SUM(qty) FROM order_items i WHERE i.order_id = orders.id) AS item_count FROM orders WHERE user_id = ? ORDER BY id DESC LIMIT 100',
            [$user['id']],
        )->fetchAll();
        foreach ($rows as &$row) {
            $row['status_label'] = Orders::STATUSES[$row['status']] ?? $row['status'];
        }
        Http::json(['ok' => true, 'orders' => $rows]);
    }

    public static function show(): never
    {
        $user = Auth::require();
        $order = self::own((string) ($_GET['reference'] ?? ''), (int) $user['id']);
        $id = (int) $order['id'];
        $events = Db::run('SELECT status, note, created_at FROM order_events WHERE order_id = ? ORDER BY id', [$id])->fetchAll();
        unset($order['id'], $order['user_id']);
        $order['status_label'] = Orders::STATUSES[$order['status']] ?? $order['status'];
        $order['zone_label'] = Shipping::ZONES[$order['zone']]['label'] ?? $order['zone'];
        $order['eta'] = Shipping::zones()[$order['zone']]['eta'] ?? '';
        Http::json(['ok' => true, 'order' => $order, 'items' => Orders::items($id), 'events' => $events]);
    }

    private static function own(string $reference, int $userId): array
    {
        $order = Db::run('SELECT * FROM orders WHERE reference = ? AND user_id = ?', [strtoupper(trim($reference)), $userId])->fetch();
        return $order ?: Http::error('We could not find that order on your account.', 404);
    }

    private static function startPayment(int $orderId, string $orderReference, string $email, int $total): never
    {
        $reference = $orderReference . '-' . strtoupper(bin2hex(random_bytes(3)));
        Db::insert('payments', ['reference' => $reference, 'order_id' => $orderId, 'amount' => $total, 'created_at' => Db::now()]);
        $callback = rtrim((string) Config::get('site_url'), '/') . '/checkout/complete/';
        $url = Paystack::initialize($email, $total, $reference, $callback, $orderReference);
        if ($url === null) {
            Http::error('Your order is saved, but we could not reach Paystack. Please try the payment again from My orders.', 502, ['order' => $orderReference]);
        }
        Http::json(['ok' => true, 'order' => $orderReference, 'authorization_url' => $url]);
    }
}
