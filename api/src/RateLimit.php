<?php

declare(strict_types=1);

namespace Lisam;

/** Simple fixed-window limit per IP address and action, stored in the database */
final class RateLimit
{
    public static function hit(string $action, ?int $perHour = null): void
    {
        $limit = $perHour ?? (int) Config::get('rate_limit_per_hour', 10);
        $key = $action . ':' . hash('sha256', Http::ip());
        $window = date('Y-m-d H:00:00');

        $row = Db::run('SELECT hits, window_start FROM rate_limits WHERE rl_key = ?', [$key])->fetch();
        if (!$row || $row['window_start'] !== $window) {
            Db::run('DELETE FROM rate_limits WHERE rl_key = ?', [$key]);
            Db::insert('rate_limits', ['rl_key' => $key, 'window_start' => $window, 'hits' => 1]);
            return;
        }
        if ((int) $row['hits'] >= $limit) {
            Http::error('Too many requests. Please try again later or contact us by phone.', 429);
        }
        Db::run('UPDATE rate_limits SET hits = hits + 1 WHERE rl_key = ?', [$key]);
    }
}
