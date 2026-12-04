<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Config;
use Lisam\Db;
use Lisam\Email;
use Lisam\Http;
use Lisam\Mailer;
use Lisam\RateLimit;

/** Accounts as staff see them. Password hashes never leave the server. */
final class UserController
{
    private const PAGE = 25;

    public static function index(): never
    {
        $me = Auth::requireAdmin();
        $where = [];
        $params = [];
        if (($_GET['filter'] ?? '') === 'staff') {
            $where[] = 'u.is_admin = 1';
        }
        $q = is_string($_GET['q'] ?? null) ? trim(substr($_GET['q'], 0, 120)) : '';
        if ($q !== '') {
            $like = '%' . strtolower(str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $q)) . '%';
            $where[] = "(LOWER(u.name) LIKE ? ESCAPE '!' OR LOWER(u.email) LIKE ? ESCAPE '!' OR LOWER(COALESCE(u.organisation, '')) LIKE ? ESCAPE '!')";
            array_push($params, $like, $like, $like);
        }
        $page = max(1, (int) ($_GET['page'] ?? 1));
        $sql = "SELECT u.id, u.name, u.email, u.phone, u.organisation, u.is_admin, u.created_at,
                (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id) AS orders,
                (SELECT COALESCE(SUM(o.total), 0) FROM orders o WHERE o.user_id = u.id AND o.payment_status = 'paid' AND o.status <> 'cancelled') AS spent
            FROM users u" . ($where ? ' WHERE ' . implode(' AND ', $where) : '')
            . ' ORDER BY u.id DESC LIMIT ' . (self::PAGE + 1) . ' OFFSET ' . (($page - 1) * self::PAGE);
        $rows = Db::run($sql, $params)->fetchAll();
        $users = array_map(fn ($u) => [
            'id' => (int) $u['id'],
            'name' => $u['name'],
            'email' => $u['email'],
            'phone' => $u['phone'],
            'organisation' => $u['organisation'],
            'createdAt' => $u['created_at'],
            'isStaff' => (bool) $u['is_admin'],
            'isYou' => (int) $u['id'] === (int) $me['id'],
            'orders' => (int) $u['orders'],
            'spent' => (int) $u['spent'],
        ], array_slice($rows, 0, self::PAGE));
        Http::json(['ok' => true, 'users' => $users, 'more' => count($rows) > self::PAGE]);
    }

    /** Give or remove staff access. The person doing it must type their own password again. */
    public static function staff(): never
    {
        $me = Auth::requireAdmin();
        $in = Http::body();
        RateLimit::hit('staff-access', 15);

        $hash = (string) Db::run('SELECT password_hash FROM users WHERE id = ?', [$me['id']])->fetchColumn();
        if (!password_verify((string) ($in['password'] ?? ''), $hash)) {
            Http::error('Your password is not correct.', 422, ['fields' => ['password' => 'Your password is not correct.']]);
        }
        $user = Db::run('SELECT id, name, email FROM users WHERE id = ?', [(int) ($in['id'] ?? 0)])->fetch();
        if (!$user) {
            Http::error('This account no longer exists.', 404);
        }
        // Nobody can remove themselves, so there is always at least one member of staff
        if ((int) $user['id'] === (int) $me['id']) {
            Http::error('You cannot change your own staff access. Ask a colleague.', 409);
        }
        $grant = !empty($in['staff']);
        Db::run('UPDATE users SET is_admin = ? WHERE id = ?', [(int) $grant, $user['id']]);
        // Signed out everywhere, so the change applies from a fresh sign in
        Db::run('DELETE FROM sessions WHERE user_id = ?', [$user['id']]);

        $title = $grant ? 'Staff access given' : 'Staff access removed';
        $body = Email::details(['Account' => "{$user['name']} ({$user['email']})", 'Changed by' => "{$me['name']} ({$me['email']})"])
            . '<p style="font-size:15px;line-height:1.7">If this was not expected, reply to this email straight away.</p>';
        $notify = (string) Config::get('mail.notify_email');
        foreach (array_unique(array_filter([$user['email'], $notify])) as $to) {
            Mailer::send($to, "$title: {$user['name']}", Email::layout($title, $body), $notify);
        }
        Http::json(['ok' => true]);
    }
}
