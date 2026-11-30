<?php

declare(strict_types=1);

namespace Lisam;

final class Config
{
    private static array $values = [];
    private static string $root = '';

    public static function load(array $values, string $root): void
    {
        self::$values = $values;
        self::$root = $root;
    }

    /** Dot notation lookup, for example Config::get('mail.driver') */
    public static function get(string $key, mixed $default = null): mixed
    {
        $value = self::$values;
        foreach (explode('.', $key) as $part) {
            if (!is_array($value) || !array_key_exists($part, $value)) {
                return $default;
            }
            $value = $value[$part];
        }
        return $value;
    }

    public static function isProduction(): bool
    {
        return self::get('env') === 'production';
    }

    /** Absolute path inside the API folder */
    public static function path(string $relative): string
    {
        return self::$root . '/' . ltrim($relative, '/');
    }
}
