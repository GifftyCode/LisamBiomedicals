<?php

declare(strict_types=1);

// Creates or updates the database tables. Safe to run more than once.
// Local: php database/migrate.php   Production: run once from cPanel Terminal, or import schema.mysql.sql in phpMyAdmin.

use Lisam\Db;

require dirname(__DIR__) . '/src/bootstrap.php';

$mysql = Db::driver() === 'mysql';
$id = $mysql ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
$suffix = $mysql ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';

$tables = [
    'messages' => "
        id $id,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(190) NOT NULL,
        phone VARCHAR(40) NULL,
        organisation VARCHAR(160) NULL,
        subject VARCHAR(60) NOT NULL,
        product VARCHAR(160) NULL,
        message TEXT NOT NULL,
        ip VARCHAR(45) NULL,
        user_agent VARCHAR(255) NULL,
        created_at DATETIME NOT NULL",
    'bookings' => "
        id $id,
        reference VARCHAR(20) NOT NULL UNIQUE,
        type VARCHAR(30) NOT NULL,
        product VARCHAR(160) NULL,
        course VARCHAR(160) NULL,
        preferred_date DATE NOT NULL,
        preferred_time VARCHAR(5) NOT NULL,
        format VARCHAR(20) NOT NULL,
        name VARCHAR(120) NOT NULL,
        organisation VARCHAR(160) NOT NULL,
        role VARCHAR(120) NULL,
        email VARCHAR(190) NOT NULL,
        phone VARCHAR(40) NOT NULL,
        city VARCHAR(120) NULL,
        message TEXT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'requested',
        ip VARCHAR(45) NULL,
        created_at DATETIME NOT NULL",
    'rate_limits' => "
        rl_key VARCHAR(120) NOT NULL PRIMARY KEY,
        window_start DATETIME NOT NULL,
        hits INT NOT NULL DEFAULT 0",
];

foreach ($tables as $name => $columns) {
    Db::pdo()->exec("CREATE TABLE IF NOT EXISTS $name ($columns)$suffix");
    echo "Table ready: $name\n";
}
echo "Done.\n";
