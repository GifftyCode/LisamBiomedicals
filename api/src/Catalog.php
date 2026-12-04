<?php

declare(strict_types=1);

namespace Lisam;

/** Trusted prices for checkout, read from the database */
final class Catalog
{
    public static function find(string $slug): ?array
    {
        $row = Db::run('SELECT * FROM products WHERE slug = ? AND published = 1', [$slug])->fetch();
        return $row ? Products::shape($row) : null;
    }
}
