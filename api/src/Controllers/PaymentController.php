<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Db;
use Lisam\Http;
use Lisam\Orders;
use Lisam\Paystack;
use Lisam\RateLimit;

final class PaymentController
{
    /** Called by the return page after Paystack sends the customer back */
    public static function verify(): never
    {
        $user = Auth::require();
        $in = Http::body();
        RateLimit::hit('verify', 60);
        $reference = (string) ($in['reference'] ?? '');
        $order = Db::run(
            'SELECT o.reference FROM payments p JOIN orders o ON o.id = p.order_id WHERE p.reference = ? AND o.user_id = ?',
            [$reference, $user['id']],
        )->fetch();
        if (!$order) {
            Http::error('We could not find that payment on your account.', 404);
        }
        Http::json(['ok' => true, 'payment' => Orders::settle($reference), 'order' => $order['reference']]);
    }

    /** Paystack calls this directly, so orders are confirmed even if the customer closes the tab */
    public static function webhook(): never
    {
        $body = Http::raw();
        if (!Paystack::validSignature($body, (string) ($_SERVER['HTTP_X_PAYSTACK_SIGNATURE'] ?? ''))) {
            Http::error('Invalid signature.', 401);
        }
        $event = json_decode($body, true);
        if (($event['event'] ?? '') === 'charge.success') {
            $result = Orders::settle((string) ($event['data']['reference'] ?? ''));
            if ($result === 'pending') {
                Http::error('Could not verify yet.', 503); // Paystack retries later
            }
        }
        Http::json(['ok' => true]);
    }
}
