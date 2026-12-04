<?php

declare(strict_types=1);

namespace Lisam;

/** Product photos uploaded from the staff panel, kept in the public uploads folder */
final class Uploads
{
    public const MAX_BYTES = 8 * 1024 * 1024;

    private const WIDTHS = [480, 960, 1600];
    private const MAX_PIXELS = 25_000_000;

    /**
     * Re-encodes the photo as WebP in several widths. Nothing from the original file is kept,
     * which also drops hidden data such as the location a phone records.
     */
    public static function productImage(string $bytes): array
    {
        $source = self::read($bytes, 200);
        [$width, $height] = [imagesx($source), imagesy($source)];

        $dir = self::dir();
        if (!is_dir($dir) && !mkdir($dir, 0755, true)) {
            throw new \RuntimeException('Cannot create the uploads folder.');
        }
        $name = bin2hex(random_bytes(10));
        $set = [];
        foreach (array_unique(array_map(fn ($w) => min($w, $width), self::WIDTHS)) as $w) {
            if (!imagewebp(self::resize($source, $w), "$dir/$name-$w.webp", 80)) {
                throw new \RuntimeException('Cannot save the photo.');
            }
            $set[$w] = "/uploads/products/$name-$w.webp";
        }
        ob_start();
        imagewebp(self::resize($source, 24), null, 40);
        $blur = 'data:image/webp;base64,' . base64_encode((string) ob_get_clean());

        $largest = (int) array_key_last($set);
        return [
            'src' => $set[min(960, $largest)] ?? $set[$largest],
            'srcSet' => implode(', ', array_map(fn ($w, $path) => "$path {$w}w", array_keys($set), $set)),
            'width' => $largest,
            'height' => (int) round($height * $largest / $width),
            'blur' => $blur,
            'alt' => '',
        ];
    }

    /** A logo keeps its transparency and colours. Empty margins at the sides are trimmed. */
    public static function logo(string $bytes): array
    {
        $source = self::read($bytes, 20);
        $source = @imagecropauto($source, IMG_CROP_SIDES) ?: $source;
        $scale = min(1, 600 / max(imagesx($source), imagesy($source)));
        $logo = self::resize($source, max(1, (int) round(imagesx($source) * $scale)));
        $dir = self::dir('logos');
        if (!is_dir($dir) && !mkdir($dir, 0755, true)) {
            throw new \RuntimeException('Cannot create the uploads folder.');
        }
        $name = bin2hex(random_bytes(10));
        if (!imagewebp($logo, "$dir/$name.webp", 92)) {
            throw new \RuntimeException('Cannot save the logo.');
        }
        return ['src' => "/uploads/logos/$name.webp", 'width' => imagesx($logo), 'height' => imagesy($logo)];
    }

    public static function discardUnusedLogo(string $path): void
    {
        if (!preg_match('#^/uploads/logos/([a-f0-9]{20})\.webp$#', $path, $m)) {
            return;
        }
        foreach (['testimonials', 'brands'] as $table) {
            if (Db::run("SELECT 1 FROM $table WHERE logo = ?", [$path])->fetchColumn()) {
                return;
            }
        }
        $file = self::dir('logos') . "/{$m[1]}.webp";
        if (is_file($file)) {
            unlink($file);
        }
    }

    /** Deletes uploaded files once no product or category shows them. Built-in site images are never touched. */
    public static function discardUnused(array $images): void
    {
        foreach ($images as $image) {
            if (!preg_match('#^/uploads/products/([a-f0-9]{20})-\d+\.webp$#', (string) ($image['src'] ?? ''), $m)) {
                continue;
            }
            $like = ['%' . $m[1] . '%'];
            if (Db::run('SELECT 1 FROM products WHERE images LIKE ?', $like)->fetchColumn()
                || Db::run('SELECT 1 FROM categories WHERE image LIKE ?', $like)->fetchColumn()) {
                continue;
            }
            foreach (glob(self::dir() . "/{$m[1]}-*.webp") ?: [] as $file) {
                unlink($file);
            }
        }
    }

    /** Checks that the bytes really are a picture of a sensible size, then opens it */
    private static function read(string $bytes, int $smallest): \GdImage
    {
        if (!function_exists('imagewebp')) {
            Http::error('The server cannot process photos yet. The GD extension with WebP support is needed.', 500);
        }
        $info = $bytes === '' ? false : @getimagesizefromstring($bytes);
        if (!$info || !in_array($info[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP], true)) {
            Http::error('Please choose a JPG, PNG or WebP picture.', 422);
        }
        [$width, $height] = $info;
        if ($width < $smallest || $height < $smallest) {
            Http::error("This picture is too small. Use one at least $smallest pixels wide and tall.", 422);
        }
        if ($width * $height > self::MAX_PIXELS) {
            Http::error('This picture is too large. Please use a smaller version.', 422);
        }
        $source = @imagecreatefromstring($bytes);
        if (!$source) {
            Http::error('This picture could not be read. Please try another.', 422);
        }
        imagepalettetotruecolor($source);
        imagesavealpha($source, true);
        return $source;
    }

    private static function resize(\GdImage $source, int $width): \GdImage
    {
        $height = max(1, (int) round(imagesy($source) * $width / imagesx($source)));
        $canvas = imagecreatetruecolor($width, $height);
        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        imagecopyresampled($canvas, $source, 0, 0, 0, 0, $width, $height, imagesx($source), imagesy($source));
        return $canvas;
    }

    private static function dir(string $folder = 'products'): string
    {
        // Set by the front controller; the migration script has no web folder of its own
        return (defined('LISAM_PUBLIC') ? LISAM_PUBLIC : Config::path('public')) . "/uploads/$folder";
    }
}
