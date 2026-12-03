<?php

declare(strict_types=1);

namespace Lisam;

/** Trusted prices, exported from the website catalogue with `npm run catalog` */
final class Catalog
{
    public static function find(string $slug): ?array
    {
        static $items = null;
        if ($items === null) {
            $items = json_decode((string) file_get_contents(Config::path('data/catalog.json')), true, 512, JSON_THROW_ON_ERROR);
        }
        return $items[$slug] ?? null;
    }
}
