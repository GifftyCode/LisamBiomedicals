<?php

declare(strict_types=1);

namespace Lisam;

/** Shop categories, managed from the staff panel */
final class Categories
{
    /** Words the website already uses as addresses under /shop/ */
    private const RESERVED = ['item', 'section', 'product'];

    public static function slugs(): array
    {
        return Db::run('SELECT slug FROM categories')->fetchAll(\PDO::FETCH_COLUMN);
    }

    public static function all(bool $staff = false): array
    {
        $counts = $staff ? Db::run('SELECT category, COUNT(*) FROM products GROUP BY category')->fetchAll(\PDO::FETCH_KEY_PAIR) : [];
        return array_map(function (array $row) use ($staff, $counts) {
            $category = ['slug' => $row['slug'], 'name' => $row['name'], 'summary' => $row['summary'], 'image' => json_decode($row['image'], true)];
            return $staff ? ['id' => (int) $row['id'], 'products' => (int) ($counts[$row['slug']] ?? 0)] + $category : $category;
        }, Db::run('SELECT * FROM categories ORDER BY position, id')->fetchAll());
    }

    public static function save(array $in): void
    {
        $existing = empty($in['id']) ? null : self::find((int) $in['id']);
        $v = new Validate($in);
        $name = $v->text('name', 60, true, 'Category name');
        $summary = $v->text('summary', 200, true, 'Short description');
        $image = Products::image($in['image'] ?? null, $name);
        $v->check($image !== null, 'image', 'Add a photo for this category.');
        $v->orFail();

        $row = ['name' => $name, 'summary' => $summary, 'image' => json_encode($image, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR)];
        if ($existing === null) {
            $position = 1 + (int) Db::run('SELECT COALESCE(MAX(position), 0) FROM categories')->fetchColumn();
            Db::insert('categories', ['slug' => self::newSlug($name), 'position' => $position] + $row);
            return;
        }
        // The web address stays the same after renaming, so shared links keep working
        Db::run('UPDATE categories SET name = ?, summary = ?, image = ? WHERE id = ?', [...array_values($row), $existing['id']]);
        Uploads::discardUnused([json_decode($existing['image'], true) ?: []]);
    }

    public static function delete(int $id): void
    {
        $category = self::find($id);
        $used = (int) Db::run('SELECT COUNT(*) FROM products WHERE category = ?', [$category['slug']])->fetchColumn();
        if ($used > 0) {
            Http::error("Move or delete the $used product(s) in this category first.", 409);
        }
        if (count(self::slugs()) < 2) {
            Http::error('The shop needs at least one category.', 409);
        }
        Db::run('DELETE FROM categories WHERE id = ?', [$id]);
        Uploads::discardUnused([json_decode($category['image'], true) ?: []]);
    }

    /** Swap places with the neighbour above (-1) or below (1) */
    public static function move(int $id, int $direction): void
    {
        $ids = array_map(fn ($c) => $c['id'], self::all(true));
        $from = array_search($id, $ids, true);
        $to = $from === false ? false : $from + ($direction < 0 ? -1 : 1);
        if ($from === false || !isset($ids[$to])) {
            return;
        }
        [$ids[$from], $ids[$to]] = [$ids[$to], $ids[$from]];
        foreach ($ids as $position => $each) {
            Db::run('UPDATE categories SET position = ? WHERE id = ?', [$position + 1, $each]);
        }
    }

    public static function import(array $items): int
    {
        foreach (array_values($items) as $i => $c) {
            Db::insert('categories', ['slug' => $c['slug'], 'name' => $c['name'], 'summary' => $c['summary'], 'image' => json_encode($c['image'], JSON_UNESCAPED_SLASHES), 'position' => $i + 1]);
        }
        return count($items);
    }

    private static function find(int $id): array
    {
        return Db::run('SELECT * FROM categories WHERE id = ?', [$id])->fetch() ?: Http::error('This category no longer exists.', 404);
    }

    private static function newSlug(string $name): string
    {
        $ascii = (string) iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $name);
        $base = trim(substr((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($ascii)), 0, 30), '-') ?: 'category';
        $taken = [...self::slugs(), ...self::RESERVED];
        $slug = $base;
        for ($n = 2; in_array($slug, $taken, true); $n++) {
            $slug = "$base-$n";
        }
        return $slug;
    }
}
