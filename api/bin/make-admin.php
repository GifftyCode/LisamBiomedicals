<?php

declare(strict_types=1);

// Give (or remove) staff access to an existing account.
// php bin/make-admin.php person@lisambiomedicals.com [--remove]
// Check the account really belongs to that person before running this.

use Lisam\Db;

if (PHP_SAPI !== 'cli') {
    exit;
}
require dirname(__DIR__) . '/src/bootstrap.php';

$email = strtolower(trim($argv[1] ?? ''));
$admin = ($argv[2] ?? '') === '--remove' ? 0 : 1;
$user = $email ? Db::run('SELECT id, name FROM users WHERE email = ?', [$email])->fetch() : null;
if (!$user) {
    exit("No account with that email. The person should register on the website first.\n");
}
Db::run('UPDATE users SET is_admin = ? WHERE id = ?', [$admin, $user['id']]);
// Sign them out everywhere so the change takes effect from a fresh sign in
Db::run('DELETE FROM sessions WHERE user_id = ?', [$user['id']]);
echo ($admin ? 'Staff access given to ' : 'Staff access removed from ') . "{$user['name']} ($email).\n";
