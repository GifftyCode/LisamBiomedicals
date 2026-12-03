<?php

declare(strict_types=1);

// Update an order's progress and email the customer, until the admin panel exists.
// php bin/order-status.php LB-OR-XXXXXXXX dispatched "Left our Abuja office" "Carrier name" "TRACKING123"

use Lisam\Db;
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
$error = Orders::updateStatus($order, $status, $note, $carrier, $tracking);
echo $error ? "$error\n" : "Updated {$order['reference']} to " . Orders::STATUSES[$status] . ".\n";
