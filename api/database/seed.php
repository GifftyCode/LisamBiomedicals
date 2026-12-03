<?php

declare(strict_types=1);

// Local development only: creates a test customer and a test staff account. php database/seed.php

use Lisam\Config;
use Lisam\Db;

require dirname(__DIR__) . '/src/bootstrap.php';

if (PHP_SAPI !== 'cli' || Config::isProduction()) {
    exit("The test account is only created in development.\n");
}

const TEST_EMAIL = 'test.customer@example.com';
const TEST_PASSWORD = 'local-test-only-4821';
const ADMIN_EMAIL = 'test.staff@example.com';
const ADMIN_PASSWORD = 'local-staff-only-7356';

$accounts = [
    [TEST_EMAIL, TEST_PASSWORD, 'Test Customer', 'Test Clinic', 0],
    [ADMIN_EMAIL, ADMIN_PASSWORD, 'Test Staff', 'Lisam Biomedicals', 1],
];
foreach ($accounts as [$email, $password, $name, $organisation, $admin]) {
    if (Db::run('SELECT 1 FROM users WHERE email = ?', [$email])->fetch()) {
        echo "Already exists: $email\n";
        continue;
    }
    Db::insert('users', [
        'name' => $name,
        'email' => $email,
        'phone' => '08000000000',
        'organisation' => $organisation,
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        'is_admin' => $admin,
        'created_at' => Db::now(),
    ]);
    echo "Created: $email\n";
}
echo "Sign-in details are at the top of database/seed.php\n";
