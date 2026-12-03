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
use Lisam\Validate;

final class AuthController
{
    public static function me(): never
    {
        Http::json(['ok' => true, 'user' => self::publicUser(Auth::user())]);
    }

    public static function register(): never
    {
        $in = Http::body();
        if (!empty($in['website'])) {
            Http::json(['ok' => true, 'user' => null]);
        }
        RateLimit::hit('register');

        $v = new Validate($in);
        $row = [
            'name' => $v->text('name', 120, true, 'Name'),
            'email' => $v->email('email'),
            'phone' => $v->phone('phone', true),
            'organisation' => $v->text('organisation', 160),
        ];
        $password = self::newPassword($v, $in);
        if ($row['email'] !== '') {
            $v->check(!Db::run('SELECT 1 FROM users WHERE email = ?', [$row['email']])->fetch(), 'email', 'An account with this email already exists. Please sign in.');
        }
        $v->orFail();

        $id = Db::insert('users', $row + ['password_hash' => password_hash($password, PASSWORD_DEFAULT), 'created_at' => Db::now()]);
        Auth::start($id);

        Mailer::send($row['email'], 'Welcome to Lisam Biomedicals', Email::layout(
            'Your account is ready',
            '<p style="font-size:15px;line-height:1.7">Hello ' . Email::e(explode(' ', $row['name'])[0]) . ', you can now check out faster, follow your orders and see your appointments in one place.</p>'
            . Email::button('Go to your account', self::site() . '/account/'),
        ));

        Http::json(['ok' => true, 'user' => self::publicUser(['id' => $id] + $row)]);
    }

    public static function login(): never
    {
        $in = Http::body();
        RateLimit::hit('login', 20);

        $v = new Validate($in);
        $email = $v->email('email');
        $password = (string) ($in['password'] ?? '');
        $v->check($password !== '', 'password', 'Please enter your password.');
        $v->orFail();

        $user = Db::run('SELECT * FROM users WHERE email = ?', [$email])->fetch();
        // Verify against a throwaway hash when the email is unknown, so timing reveals nothing
        $hash = $user['password_hash'] ?? password_hash('unused', PASSWORD_DEFAULT);
        if (!password_verify($password, $hash) || !$user) {
            Http::error('That email and password do not match.', 401);
        }
        Auth::start((int) $user['id']);
        Http::json(['ok' => true, 'user' => self::publicUser($user)]);
    }

    public static function logout(): never
    {
        Auth::end();
        Http::json(['ok' => true]);
    }

    public static function forgot(): never
    {
        $in = Http::body();
        RateLimit::hit('forgot', 5);
        $v = new Validate($in);
        $email = $v->email('email');
        $v->orFail();

        $user = Db::run('SELECT id, name FROM users WHERE email = ?', [$email])->fetch();
        if ($user) {
            $token = bin2hex(random_bytes(32));
            Db::run('DELETE FROM password_resets WHERE user_id = ?', [$user['id']]);
            Db::insert('password_resets', [
                'token_hash' => hash('sha256', $token),
                'user_id' => $user['id'],
                'expires_at' => date('Y-m-d H:i:s', time() + 3600),
            ]);
            Mailer::send($email, 'Reset your password', Email::layout(
                'Reset your password',
                '<p style="font-size:15px;line-height:1.7">Use the button below to choose a new password. The link works once and expires in one hour. If you did not ask for this, you can ignore this email.</p>'
                . Email::button('Choose a new password', self::site() . '/account/reset/?token=' . $token),
            ));
        }
        // Same answer either way, so nobody can check which emails have accounts
        Http::json(['ok' => true]);
    }

    public static function reset(): never
    {
        $in = Http::body();
        RateLimit::hit('reset');
        $v = new Validate($in);
        $password = self::newPassword($v, $in);
        $v->orFail();

        $hash = hash('sha256', (string) ($in['token'] ?? ''));
        $row = Db::run('SELECT user_id FROM password_resets WHERE token_hash = ? AND expires_at > ?', [$hash, Db::now()])->fetch();
        if (!$row) {
            Http::error('This reset link has expired or was already used. Please ask for a new one.', 400);
        }
        Db::run('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $row['user_id']]);
        Db::run('DELETE FROM password_resets WHERE user_id = ?', [$row['user_id']]);
        Db::run('DELETE FROM sessions WHERE user_id = ?', [$row['user_id']]);
        Auth::start((int) $row['user_id']);
        Http::json(['ok' => true]);
    }

    private static function newPassword(Validate $v, array $in): string
    {
        $password = (string) ($in['password'] ?? '');
        $v->check(strlen($password) >= 8, 'password', 'Use at least 8 characters.');
        $v->check(strlen($password) <= 72, 'password', 'Use 72 characters or fewer.');
        return $password;
    }

    private static function publicUser(?array $user): ?array
    {
        return $user ? [
            'name' => $user['name'],
            'email' => $user['email'],
            'phone' => $user['phone'] ?? '',
            'organisation' => $user['organisation'] ?? '',
            'isAdmin' => (int) ($user['is_admin'] ?? 0) === 1,
        ] : null;
    }

    private static function site(): string
    {
        return rtrim((string) Config::get('site_url'), '/');
    }
}
