<?php
// Copy this file to config.php (local) or to lisam-config.php one level above public_html (production)
// and fill in real values. Never commit the real file.

return [
    // 'development' shows detailed errors in logs and allows localhost origins
    'env' => 'development',

    // Public site address, used in emails and links
    'site_url' => 'http://localhost:3000',

    // Browser origins allowed to call the API
    'allowed_origins' => ['http://localhost:3000'],

    'db' => [
        // Local: SQLite file. Production: mysql:host=localhost;dbname=CPANELUSER_lisam;charset=utf8mb4
        'dsn' => 'sqlite:' . __DIR__ . '/../storage/lisam.sqlite',
        'user' => null,
        'password' => null,
    ],

    'mail' => [
        // 'log' writes emails to storage/mail for testing. 'smtp' sends for real.
        'driver' => 'log',
        'host' => 'mail.lisambiomedicals.com',
        'port' => 465,
        'encryption' => 'ssl', // 'ssl' for 465, 'tls' for 587
        'username' => 'orders@lisambiomedicals.com',
        'password' => '',
        'from_email' => 'orders@lisambiomedicals.com',
        'from_name' => 'Lisam Biomedicals',
        // Where new bookings, messages and orders are sent
        'notify_email' => 'support@lisambiomedicals.com',
    ],

    'paystack' => [
        'secret_key' => '', // sk_test_... locally, sk_live_... in production
    ],

    // Requests allowed per IP address per hour, per form
    'rate_limit_per_hour' => 10,
];
