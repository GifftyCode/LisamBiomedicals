<?php

declare(strict_types=1);

namespace Lisam;

/** The shop catalogue, stored in the database and managed from the staff panel */
final class Products
{
    /** Matches web/src/config/categories.ts */
    public const CATEGORIES = ['culture-media', 'consumables', 'equipment', 'micromanipulation', 'cryopreservation', 'andrology'];

    private const MAX_PRICE = 500_000_000;
    private const MAX_IMAGES = 6;
    private const IMAGE_PATH = '#^/(?:images|uploads/products)/[a-z0-9-]+\.webp$#';

    /** Database row to the shape the website uses */
    public static function shape(array $row, bool $staff = false): array
    {
        $product = [
            'slug' => $row['slug'],
            'sku' => $row['sku'],
            'name' => $row['name'],
            'category' => $row['category'],
            'unit' => $row['unit'],
            'summary' => $row['summary'],
            'price' => $row['price'] === null ? null : (int) $row['price'],
            'inStock' => (bool) $row['in_stock'],
            'isNew' => (bool) $row['is_new'],
            'featured' => (bool) $row['featured'],
            'images' => json_decode($row['images'], true) ?: [],
            'features' => json_decode($row['features'], true) ?: [],
            'specs' => json_decode($row['specs'], true) ?: [],
        ];
        return $staff ? ['id' => (int) $row['id'], 'published' => (bool) $row['published'], 'updatedAt' => $row['updated_at']] + $product : $product;
    }

    public static function find(int $id): array
    {
        return Db::run('SELECT * FROM products WHERE id = ?', [$id])->fetch() ?: Http::error('Product not found.', 404);
    }

    /** Create or update from the staff form. Returns the product id. */
    public static function save(array $in): int
    {
        $existing = empty($in['id']) ? null : self::find((int) $in['id']);
        $v = new Validate($in);
        $name = $v->text('name', 200, true, 'Product name');
        $sku = strtoupper($v->text('sku', 40, true, 'Product code'));
        $unit = $v->text('unit', 120, true, 'Pack size');
        $summary = $v->text('summary', 600, true, 'Short description');
        $category = $v->oneOf('category', self::CATEGORIES);

        $price = self::price($in['price'] ?? null);
        $v->check($price !== false, 'price', 'Enter a whole amount in naira, or leave it empty to sell by quotation.');

        $features = [];
        foreach (array_slice((array) ($in['features'] ?? []), 0, 12) as $line) {
            $line = self::clean($line, 200);
            if ($line !== '') {
                $features[] = $line;
            }
        }
        $specs = [];
        foreach (array_slice((array) ($in['specs'] ?? []), 0, 20) as $pair) {
            $label = self::clean($pair[0] ?? '', 60);
            $value = self::clean($pair[1] ?? '', 200);
            if ($label !== '' && $value !== '') {
                $specs[] = [$label, $value];
            }
        }
        $images = [];
        foreach (array_slice((array) ($in['images'] ?? []), 0, self::MAX_IMAGES) as $image) {
            $clean = self::image($image, $name);
            $v->check($clean !== null, 'images', 'One of the photos could not be used. Remove it and upload it again.');
            if ($clean !== null) {
                $images[] = $clean;
            }
        }
        $v->check($images !== [], 'images', 'Add at least one photo.');

        if ($sku !== '') {
            $clash = Db::run('SELECT id FROM products WHERE sku = ?', [$sku])->fetchColumn();
            $v->check($clash === false || ($existing && (int) $clash === (int) $existing['id']), 'sku', 'Another product already uses this code.');
        }
        $v->orFail();

        $row = [
            'sku' => $sku,
            'name' => $name,
            'category' => $category,
            'unit' => $unit,
            'summary' => $summary,
            'price' => $price,
            'in_stock' => (int) !empty($in['inStock']),
            'is_new' => (int) !empty($in['isNew']),
            'featured' => (int) !empty($in['featured']),
            'published' => (int) !empty($in['published']),
            'images' => self::json($images),
            'features' => self::json($features),
            'specs' => self::json($specs),
            'updated_at' => Db::now(),
        ];
        if ($existing === null) {
            // The web address is set once and never changes, so shared links keep working
            return Db::insert('products', ['slug' => self::newSlug($name)] + $row + ['created_at' => Db::now()]);
        }
        self::update((int) $existing['id'], $row);
        Uploads::discardUnused(json_decode($existing['images'], true) ?: []);
        return (int) $existing['id'];
    }

    /** Price, stock and visibility changes made straight from the product list */
    public static function quickUpdate(array $in): void
    {
        $product = self::find((int) ($in['id'] ?? 0));
        $row = [];
        if (array_key_exists('price', $in)) {
            $price = self::price($in['price']);
            if ($price === false) {
                Http::error('Enter a whole amount in naira, or leave it empty to sell by quotation.', 422);
            }
            $row['price'] = $price;
        }
        foreach (['inStock' => 'in_stock', 'published' => 'published'] as $key => $column) {
            if (array_key_exists($key, $in)) {
                $row[$column] = (int) !empty($in[$key]);
            }
        }
        if ($row) {
            self::update((int) $product['id'], $row + ['updated_at' => Db::now()]);
        }
    }

    /** Past orders keep their own copy of names and prices, so removing a product leaves them intact */
    public static function delete(int $id): void
    {
        $product = self::find($id);
        Db::run('DELETE FROM products WHERE id = ?', [$id]);
        Uploads::discardUnused(json_decode($product['images'], true) ?: []);
    }

    /** Fill a new products table with the starting catalogue */
    public static function import(array $items): int
    {
        foreach ($items as $p) {
            Db::insert('products', [
                'slug' => $p['slug'],
                'sku' => $p['sku'],
                'name' => $p['name'],
                'category' => $p['category'],
                'unit' => $p['unit'],
                'summary' => $p['summary'],
                'price' => $p['price'],
                'in_stock' => (int) $p['inStock'],
                'is_new' => (int) $p['isNew'],
                'featured' => (int) $p['featured'],
                'published' => 1,
                'images' => self::json($p['images']),
                'features' => self::json($p['features']),
                'specs' => self::json($p['specs']),
                'created_at' => Db::now(),
                'updated_at' => Db::now(),
            ]);
        }
        return count($items);
    }

    /** Column names come from this class only */
    private static function update(int $id, array $row): void
    {
        $set = implode(', ', array_map(fn ($c) => "$c = ?", array_keys($row)));
        Db::run("UPDATE products SET $set WHERE id = ?", [...array_values($row), $id]);
    }

    /** Whole naira, null for "price on request", false when it cannot be read */
    private static function price(mixed $value): int|null|false
    {
        if ($value === null || $value === '') {
            return null;
        }
        $price = filter_var($value, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => self::MAX_PRICE]]);
        return $price === false ? false : $price;
    }

    private static function clean(mixed $value, int $max): string
    {
        return is_string($value) ? mb_substr(trim(strip_tags($value)), 0, $max) : '';
    }

    /** Only photos that live on this website are accepted */
    private static function image(mixed $image, string $name): ?array
    {
        if (!is_array($image) || !is_string($image['src'] ?? null) || !preg_match(self::IMAGE_PATH, $image['src'])) {
            return null;
        }
        $set = [];
        foreach (explode(',', (string) ($image['srcSet'] ?? '')) as $entry) {
            [$path, $width] = array_pad(explode(' ', trim($entry)), 2, '');
            if (!preg_match(self::IMAGE_PATH, $path) || !preg_match('/^\d{1,4}w$/', $width)) {
                return null;
            }
            $set[] = "$path $width";
        }
        $blur = (string) ($image['blur'] ?? '');
        if (!preg_match('#^data:image/(webp|jpeg|png);base64,[A-Za-z0-9+/=]{1,6000}$#', $blur)) {
            return null;
        }
        return [
            'src' => $image['src'],
            'srcSet' => implode(', ', $set),
            'width' => max(1, (int) ($image['width'] ?? 0)),
            'height' => max(1, (int) ($image['height'] ?? 0)),
            'blur' => $blur,
            'alt' => self::clean($image['alt'] ?? '', 200) ?: $name,
        ];
    }

    private static function newSlug(string $name): string
    {
        $ascii = (string) iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $name);
        $base = trim(substr((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($ascii)), 0, 80), '-') ?: 'product';
        $slug = $base;
        for ($n = 2; Db::run('SELECT 1 FROM products WHERE slug = ?', [$slug])->fetchColumn(); $n++) {
            $slug = "$base-$n";
        }
        return $slug;
    }

    private static function json(array $value): string
    {
        return json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }
}
