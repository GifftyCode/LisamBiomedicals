<?php

declare(strict_types=1);

// Creates or updates the database tables. Safe to run more than once.
// Local: php database/migrate.php   Production: run once from cPanel Terminal, or import schema.mysql.sql in phpMyAdmin.

use Lisam\Categories;
use Lisam\Config;
use Lisam\Db;
use Lisam\Products;
use Lisam\SiteContent;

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
    'users' => "
        id $id,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(190) NOT NULL UNIQUE,
        phone VARCHAR(40) NULL,
        organisation VARCHAR(160) NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at DATETIME NOT NULL",
    'sessions' => "
        token_hash CHAR(64) NOT NULL PRIMARY KEY,
        user_id INT NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME NOT NULL",
    'password_resets' => "
        token_hash CHAR(64) NOT NULL PRIMARY KEY,
        user_id INT NOT NULL,
        expires_at DATETIME NOT NULL",
    'orders' => "
        id $id,
        reference VARCHAR(20) NOT NULL UNIQUE,
        user_id INT NOT NULL,
        status VARCHAR(20) NOT NULL,
        payment_status VARCHAR(20) NOT NULL DEFAULT 'unpaid',
        subtotal INT NOT NULL,
        shipping_fee INT NOT NULL,
        total INT NOT NULL,
        zone VARCHAR(30) NOT NULL,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(190) NOT NULL,
        phone VARCHAR(40) NOT NULL,
        organisation VARCHAR(160) NULL,
        address VARCHAR(255) NOT NULL,
        city VARCHAR(120) NOT NULL,
        state VARCHAR(80) NOT NULL,
        notes TEXT NULL,
        carrier VARCHAR(120) NULL,
        tracking_number VARCHAR(120) NULL,
        paid_at DATETIME NULL,
        created_at DATETIME NOT NULL",
    'order_items' => "
        id $id,
        order_id INT NOT NULL,
        slug VARCHAR(160) NOT NULL,
        sku VARCHAR(40) NOT NULL,
        name VARCHAR(200) NOT NULL,
        unit VARCHAR(120) NOT NULL,
        price INT NOT NULL,
        qty INT NOT NULL",
    'order_events' => "
        id $id,
        order_id INT NOT NULL,
        status VARCHAR(20) NOT NULL,
        note VARCHAR(500) NULL,
        created_at DATETIME NOT NULL",
    'payments' => "
        reference VARCHAR(40) NOT NULL PRIMARY KEY,
        order_id INT NOT NULL,
        amount INT NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'started',
        created_at DATETIME NOT NULL",
    'rate_limits' => "
        rl_key VARCHAR(120) NOT NULL PRIMARY KEY,
        window_start DATETIME NOT NULL,
        hits INT NOT NULL DEFAULT 0",
];

$tables['products'] = "
        id $id,
        slug VARCHAR(100) NOT NULL UNIQUE,
        sku VARCHAR(40) NOT NULL UNIQUE,
        name VARCHAR(200) NOT NULL,
        category VARCHAR(40) NOT NULL,
        unit VARCHAR(120) NOT NULL,
        summary VARCHAR(600) NOT NULL,
        price INT NULL,
        in_stock INT NOT NULL DEFAULT 1,
        is_new INT NOT NULL DEFAULT 0,
        featured INT NOT NULL DEFAULT 0,
        published INT NOT NULL DEFAULT 1,
        images TEXT NOT NULL,
        features TEXT NOT NULL,
        specs TEXT NOT NULL,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL";

$tables['testimonials'] = "
        id $id,
        organisation VARCHAR(160) NOT NULL,
        name VARCHAR(120) NOT NULL DEFAULT '',
        role VARCHAR(120) NOT NULL,
        logo VARCHAR(200) NOT NULL DEFAULT '',
        headline VARCHAR(160) NOT NULL DEFAULT '',
        quote VARCHAR(1500) NOT NULL DEFAULT '',
        approved INT NOT NULL DEFAULT 0,
        position INT NOT NULL DEFAULT 0";
$tables['brands'] = "
        id $id,
        name VARCHAR(100) NOT NULL,
        logo VARCHAR(200) NOT NULL DEFAULT '',
        url VARCHAR(200) NOT NULL DEFAULT '',
        width INT NOT NULL DEFAULT 140,
        confirmed INT NOT NULL DEFAULT 0,
        position INT NOT NULL DEFAULT 0";

$tables['settings'] = "
        name VARCHAR(40) NOT NULL PRIMARY KEY,
        content TEXT NOT NULL";

$tables['categories'] = "
        id $id,
        slug VARCHAR(40) NOT NULL UNIQUE,
        name VARCHAR(60) NOT NULL,
        summary VARCHAR(200) NOT NULL,
        image TEXT NOT NULL,
        position INT NOT NULL DEFAULT 0";

// Starting entries are imported once, when a table is first made, so deleted ones stay deleted
$isNew = [];
foreach (['products', 'testimonials', 'brands', 'categories'] as $table) {
    try {
        Db::pdo()->query("SELECT 1 FROM $table LIMIT 1");
        $isNew[$table] = false;
    } catch (PDOException) {
        $isNew[$table] = true;
    }
}
foreach ($tables as $name => $columns) {
    Db::pdo()->exec("CREATE TABLE IF NOT EXISTS $name ($columns)$suffix");
    echo "Table ready: $name\n";
}
// Columns added after the first release
$columns = [
    ['bookings', 'user_id', 'INT NULL'],
    ['users', 'is_admin', 'INT NOT NULL DEFAULT 0'],
    ['messages', 'handled_at', 'DATETIME NULL'],
];
foreach ($columns as [$table, $column, $type]) {
    try {
        Db::pdo()->query("SELECT $column FROM $table LIMIT 1");
    } catch (PDOException) {
        Db::pdo()->exec("ALTER TABLE $table ADD COLUMN $column $type");
        echo "Column added: $table.$column\n";
    }
}
$seed = fn (string $file) => json_decode((string) file_get_contents(Config::path("data/$file")), true, 512, JSON_THROW_ON_ERROR);
if ($isNew['categories']) {
    echo 'Starting categories imported: ' . Categories::import($seed('seed-categories.json')) . "\n";
}
if ($isNew['products']) {
    echo 'Starting catalogue imported: ' . Products::import($seed('seed-products.json')) . " products\n";
}
foreach (['testimonials', 'brands'] as $type) {
    if ($isNew[$type]) {
        echo "Starting $type imported: " . SiteContent::import($type, $seed('seed-content.json')[$type]) . "\n";
    }
}
echo "Done.\n";
