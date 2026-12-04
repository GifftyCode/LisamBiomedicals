<?php

declare(strict_types=1);

namespace Lisam;

/** Testimonials and brands, managed from the staff panel */
final class SiteContent
{
    /** table => the column that makes an entry public */
    public const TYPES = ['testimonials' => 'approved', 'brands' => 'confirmed'];

    private const LOGO_PATH = '#^/(?:testimonials|brands|uploads/logos)/[a-z0-9-]+\.(?:webp|png|jpg|svg)$#';

    public static function type(mixed $type): string
    {
        return is_string($type) && isset(self::TYPES[$type]) ? $type : Http::error('Not found.', 404);
    }

    public static function all(string $type, bool $publicOnly = false): array
    {
        $where = $publicOnly ? ' WHERE ' . self::TYPES[$type] . ' = 1' : '';
        $rows = Db::run("SELECT * FROM $type$where ORDER BY position, id")->fetchAll();
        return array_map(fn ($row) => self::shape($type, $row), $rows);
    }

    public static function save(string $type, array $in): void
    {
        $existing = empty($in['id']) ? null : self::find($type, (int) $in['id']);
        $v = new Validate($in);
        $logo = is_string($in['logo'] ?? null) ? $in['logo'] : '';
        $v->check($logo === '' || preg_match(self::LOGO_PATH, $logo) === 1, 'logo', 'Please upload the logo again.');

        if ($type === 'testimonials') {
            $row = [
                'organisation' => $v->text('organisation', 160, true, 'Organisation'),
                'name' => $v->text('name', 120),
                'role' => $v->text('role', 120, true, 'Role'),
                'headline' => $v->text('headline', 160),
                'quote' => $v->text('quote', 1500),
                'approved' => (int) !empty($in['approved']),
            ];
            if ($row['approved']) {
                $v->check($row['headline'] !== '', 'headline', 'Add a headline before approving.');
                $v->check($row['quote'] !== '', 'quote', 'Add their testimony before approving.');
            }
        } else {
            $row = [
                'name' => $v->text('name', 100, true, 'Brand name'),
                'url' => $v->text('url', 200),
                'width' => max(30, min(220, (int) ($in['width'] ?? 140))),
                'confirmed' => (int) !empty($in['confirmed']),
            ];
            $v->check($row['url'] === '' || preg_match('#^https?://[^\s"<>]+$#i', $row['url']) === 1, 'url', 'Start the web address with https://');
        }
        $v->orFail();
        $row['logo'] = $logo;

        if ($existing === null) {
            $row['position'] = 1 + (int) Db::run("SELECT COALESCE(MAX(position), 0) FROM $type")->fetchColumn();
            Db::insert($type, $row);
            return;
        }
        // Column names come from this class only
        $set = implode(', ', array_map(fn ($c) => "$c = ?", array_keys($row)));
        Db::run("UPDATE $type SET $set WHERE id = ?", [...array_values($row), $existing['id']]);
        Uploads::discardUnusedLogo((string) $existing['logo']);
    }

    public static function delete(string $type, int $id): void
    {
        $existing = self::find($type, $id);
        Db::run("DELETE FROM $type WHERE id = ?", [$id]);
        Uploads::discardUnusedLogo((string) $existing['logo']);
    }

    /** Swap places with the neighbour above (-1) or below (1) */
    public static function move(string $type, int $id, int $direction): void
    {
        $ids = array_map(fn ($row) => $row['id'], self::all($type));
        $from = array_search($id, $ids, true);
        $to = $from === false ? false : $from + ($direction < 0 ? -1 : 1);
        if ($from === false || !isset($ids[$to])) {
            return;
        }
        [$ids[$from], $ids[$to]] = [$ids[$to], $ids[$from]];
        foreach ($ids as $position => $each) {
            Db::run("UPDATE $type SET position = ? WHERE id = ?", [$position + 1, $each]);
        }
    }

    /** Fill a new table with the starting entries */
    public static function import(string $type, array $items): int
    {
        foreach (array_values($items) as $i => $item) {
            $item[self::TYPES[$type]] = (int) $item[self::TYPES[$type]];
            Db::insert($type, $item + ['position' => $i + 1]);
        }
        return count($items);
    }

    private static function find(string $type, int $id): array
    {
        return Db::run("SELECT * FROM $type WHERE id = ?", [$id])->fetch() ?: Http::error('This entry no longer exists.', 404);
    }

    private static function shape(string $type, array $row): array
    {
        $row['id'] = (int) $row['id'];
        $row[self::TYPES[$type]] = (bool) $row[self::TYPES[$type]];
        if ($type === 'brands') {
            $row['width'] = (int) $row['width'];
        }
        unset($row['position']);
        return $row;
    }
}
