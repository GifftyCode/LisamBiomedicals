<?php

declare(strict_types=1);

namespace Lisam;

final class Http
{
    /** Send a JSON response and stop */
    public static function json(array $data, int $status = 200): never
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        exit;
    }

    public static function error(string $message, int $status = 400, array $extra = []): never
    {
        self::json(['ok' => false, 'error' => $message] + $extra, $status);
    }

    /** Allow the website (and localhost in development) to call the API */
    public static function cors(): void
    {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        $allowed = (array) Config::get('allowed_origins', []);
        if ($origin !== '' && in_array($origin, $allowed, true)) {
            header('Access-Control-Allow-Origin: ' . $origin);
            header('Access-Control-Allow-Credentials: true');
            header('Vary: Origin');
            header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
            header('Access-Control-Allow-Headers: Content-Type, Accept');
            header('Access-Control-Max-Age: 86400');
        }
        if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
            http_response_code(204);
            exit;
        }
    }

    /**
     * Block cross-site form posts: state-changing calls must come from an allowed origin with a content
     * type that an ordinary web form cannot send. JSON by default, photos for the upload route.
     */
    public static function guardWrite(string $type = '#^application/json#'): void
    {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        if ($origin !== '' && !in_array($origin, (array) Config::get('allowed_origins', []), true)) {
            self::error('This request is not allowed.', 403);
        }
        if (!preg_match($type, strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? '')))) {
            self::error('This request is not allowed.', 415);
        }
    }

    public static function raw(): string
    {
        return file_get_contents('php://input', false, null, 0, 65536) ?: '';
    }

    /** An uploaded file sent as the whole request body */
    public static function file(int $max): string
    {
        $bytes = file_get_contents('php://input', false, null, 0, $max + 1) ?: '';
        return strlen($bytes) > $max ? self::error('This photo is too large. Please use a smaller version.', 413) : $bytes;
    }

    /** Decoded JSON request body (max 64 KB) */
    public static function body(): array
    {
        $raw = self::raw();
        if ($raw === '') {
            return [];
        }
        $data = json_decode($raw, true);
        if (!is_array($data)) {
            self::error('The request could not be read.', 400);
        }
        return $data;
    }

    public static function ip(): string
    {
        return substr((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'), 0, 45);
    }

    public static function userAgent(): string
    {
        return substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255);
    }
}
