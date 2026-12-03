<?php

declare(strict_types=1);

// Update an order's progress and email the customer, until the admin panel exists.
// php bin/order-status.php LB-OR-XXXXXXXX dispatched "Left our Lagos office" "Carrier name" "TRACKING123"

use Lisam\Config;
use Lisam\Db;
use Lisam\Email;
use Lisam\Mailer;
use Lisam\Orders;

if (PHP_SAPI !== 'cli') {
    exit;
}
require dirname(__DIR__) . '/src/bootstrap.php';

[$_, $reference, $status, $note, $carrier, $tracking] = array_pad($argv, 6, null);
$allowed = array_diff(array_keys(Orders::STATUSES), ['pending_payment']);
if (!$reference || !in_array($status, $allowed, true)) {
    exit('Usage: php bin/order-status.php <order> <' . implode('|', $allowed) . "> [note] [carrier] [tracking number]\n");
}
$order = Db::run('SELECT * FROM orders WHERE reference = ?', [strtoupper($reference)])->fetch();
if (!$order) {
    exit("Order not found.\n");
}
if ($status !== 'cancelled' && $order['payment_status'] !== 'paid') {
    exit("This order has not been paid, so it can only be cancelled.\n");
}
Db::run(
    'UPDATE orders SET status = ?, carrier = COALESCE(?, carrier), tracking_number = COALESCE(?, tracking_number) WHERE id = ?',
    [$status, $carrier ?: null, $tracking ?: null, $order['id']],
);
Orders::addEvent((int) $order['id'], $status, $note ?: null);

$label = Orders::STATUSES[$status];
Mailer::send($order['email'], "Order {$order['reference']}: $label", Email::layout(
    Email::e($label),
    Email::details(['Order' => $order['reference'], 'Update' => $note, 'Carrier' => $carrier, 'Tracking number' => $tracking])
    . Email::button('Track your order', rtrim((string) Config::get('site_url'), '/') . '/account/orders/view/?ref=' . $order['reference']),
));
echo "Updated {$order['reference']} to $label.\n";
