<?php

declare(strict_types=1);

namespace Lisam;

/** Cookie sessions. Only a hash of each token is stored in the database. */
final class Auth
{
    private const COOKIE = 'lisam_session';
    private const DAYS = 30;

    private static array|false|null $user = false;

    public static function user(): ?array
    {
        if (self::$user !== false) {
            return self::$user;
        }
        $token = (string) ($_COOKIE[self::COOKIE] ?? '');
        if ($token === '') {
            return self::$user = null;
        }
        $row = Db::run(
            'SELECT u.id, u.name, u.email, u.phone, u.organisation, u.is_admin FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?',
            [hash('sha256', $token), Db::now()],
        )->fetch();
        return self::$user = $row ?: null;
    }

    public static function require(): array
    {
        return self::user() ?? Http::error('Please sign in to continue.', 401);
    }

    /** Staff only. The first account is given access with bin/make-admin.php, others from the staff panel. */
    public static function requireAdmin(): array
    {
        $user = self::require();
        return (int) $user['is_admin'] === 1 ? $user : Http::error('This area is for Lisam staff.', 403);
    }

    public static function start(int $userId): void
    {
        $token = bin2hex(random_bytes(32));
        $expires = time() + self::DAYS * 86400;
        Db::run('DELETE FROM sessions WHERE expires_at <= ?', [Db::now()]);
        Db::insert('sessions', [
            'token_hash' => hash('sha256', $token),
            'user_id' => $userId,
            'expires_at' => date('Y-m-d H:i:s', $expires),
            'created_at' => Db::now(),
        ]);
        self::cookie($token, $expires);
    }

    public static function end(): void
    {
        $token = (string) ($_COOKIE[self::COOKIE] ?? '');
        if ($token !== '') {
            Db::run('DELETE FROM sessions WHERE token_hash = ?', [hash('sha256', $token)]);
        }
        self::cookie('', time() - 3600);
    }

    private static function cookie(string $value, int $expires): void
    {
        setcookie(self::COOKIE, $value, [
            'expires' => $expires,
            'path' => '/',
            'secure' => Config::isProduction(),
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    }
}
