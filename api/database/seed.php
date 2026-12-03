<?php

declare(strict_types=1);

// Local development only: creates a test customer. php database/seed.php

use Lisam\Config;
use Lisam\Db;

require dirname(__DIR__) . '/src/bootstrap.php';

if (PHP_SAPI !== 'cli' || Config::isProduction()) {
    exit("The test account is only created in development.\n");
}

const TEST_EMAIL = 'test.customer@example.com';
const TEST_PASSWORD = 'local-test-only-4821';

if (Db::run('SELECT 1 FROM users WHERE email = ?', [TEST_EMAIL])->fetch()) {
    exit("Test account already exists.\n");
}
Db::insert('users', [
    'name' => 'Test Customer',
    'email' => TEST_EMAIL,
    'phone' => '08000000000',
    'organisation' => 'Test Clinic',
    'password_hash' => password_hash(TEST_PASSWORD, PASSWORD_DEFAULT),
    'created_at' => Db::now(),
]);
echo "Test account created. Sign-in details are at the top of database/seed.php\n";
