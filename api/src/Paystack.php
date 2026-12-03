<?php

declare(strict_types=1);

namespace Lisam;

final class Paystack
{
    /** Create a transaction and return the Paystack checkout address, or null if it failed */
    public static function initialize(string $email, int $naira, string $reference, string $callback, string $order): ?string
    {
        $res = self::request('POST', '/transaction/initialize', [
            'email' => $email,
            'amount' => $naira * 100, // kobo
            'currency' => 'NGN',
            'reference' => $reference,
            'callback_url' => $callback,
            'metadata' => ['order' => $order],
        ]);
        return $res['data']['authorization_url'] ?? null;
    }

    public static function verify(string $reference): ?array
    {
        $res = self::request('GET', '/transaction/verify/' . rawurlencode($reference));
        return $res['data'] ?? null;
    }

    public static function validSignature(string $body, string $signature): bool
    {
        $secret = (string) Config::get('paystack.secret_key');
        return $secret !== '' && hash_equals(hash_hmac('sha512', $body, $secret), $signature);
    }

    private static function request(string $method, string $path, ?array $body = null): ?array
    {
        $secret = (string) Config::get('paystack.secret_key');
        if ($secret === '') {
            error_log('Paystack secret key is missing from the config file.');
            return null;
        }
        $ch = curl_init('https://api.paystack.co' . $path);
        curl_setopt_array($ch, [
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 25,
            CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $secret, 'Content-Type: application/json', 'Cache-Control: no-cache'],
        ]);
        if ($body !== null) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
        }
        $raw = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        if ($raw === false) {
            error_log('Paystack request failed: ' . curl_error($ch));
            return null;
        }
        $json = json_decode((string) $raw, true);
        if ($status >= 300 || empty($json['status'])) {
            error_log("Paystack $path returned $status: " . ($json['message'] ?? 'no message'));
            return null;
        }
        return $json;
    }
}
