<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Db;
use Lisam\Email;
use Lisam\Http;
use Lisam\Mailer;
use Lisam\Orders;
use Lisam\Shipping;
use Lisam\Validate;

/** Staff panel. Every action checks for a staff account first. */
final class AdminController
{
    private const PAGE = 25;

    private const BOOKING_STATUSES = [
        'requested' => 'Requested',
        'confirmed' => 'Confirmed',
        'declined' => 'Declined',
        'completed' => 'Completed',
    ];

    public static function summary(): never
    {
        Auth::requireAdmin();
        $count = fn (string $sql) => (int) Db::run($sql)->fetchColumn();
        Http::json(['ok' => true, 'summary' => [
            'orders' => $count("SELECT COUNT(*) FROM orders WHERE status IN ('confirmed', 'preparing')"),
            'bookings' => $count("SELECT COUNT(*) FROM bookings WHERE status = 'requested'"),
            'messages' => $count('SELECT COUNT(*) FROM messages WHERE handled_at IS NULL'),
            'revenue' => $count("SELECT COALESCE(SUM(total), 0) FROM orders WHERE payment_status = 'paid' AND status <> 'cancelled'"),
        ]]);
    }

    public static function orders(): never
    {
        Auth::requireAdmin();
        $where = [];
        $params = [];
        $status = self::query('status');
        if (isset(Orders::STATUSES[$status])) {
            $where[] = 'status = ?';
            $params[] = $status;
        }
        $q = self::query('q');
        if ($q !== '') {
            $like = '%' . strtolower(str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $q)) . '%';
            $where[] = "(LOWER(reference) LIKE ? ESCAPE '!' OR LOWER(email) LIKE ? ESCAPE '!' OR LOWER(name) LIKE ? ESCAPE '!')";
            array_push($params, $like, $like, $like);
        }
        [$rows, $more] = self::page('SELECT reference, name, organisation, email, status, payment_status, total, created_at FROM orders', $where, $params);
        foreach ($rows as &$row) {
            $row['status_label'] = Orders::STATUSES[$row['status']] ?? $row['status'];
        }
        Http::json(['ok' => true, 'orders' => $rows, 'more' => $more]);
    }

    public static function order(): never
    {
        Auth::requireAdmin();
        $order = self::findOrder(self::query('reference'));
        $id = (int) $order['id'];
        $events = Db::run('SELECT status, note, created_at FROM order_events WHERE order_id = ? ORDER BY id', [$id])->fetchAll();
        $payments = Db::run('SELECT reference, amount, status, created_at FROM payments WHERE order_id = ? ORDER BY created_at', [$id])->fetchAll();
        unset($order['id'], $order['user_id']);
        $order['status_label'] = Orders::STATUSES[$order['status']] ?? $order['status'];
        $order['zone_label'] = Shipping::ZONES[$order['zone']]['label'] ?? $order['zone'];
        Http::json(['ok' => true, 'order' => $order, 'items' => Orders::items($id), 'events' => $events, 'payments' => $payments]);
    }

    public static function orderStatus(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        $v = new Validate($in);
        $note = $v->text('note', 500);
        $carrier = $v->text('carrier', 120);
        $tracking = $v->text('tracking', 120);
        $v->orFail();
        $order = self::findOrder((string) ($in['reference'] ?? ''));
        $error = Orders::updateStatus($order, (string) ($in['status'] ?? ''), $note, $carrier, $tracking);
        if ($error !== null) {
            Http::error($error, 422);
        }
        Http::json(['ok' => true]);
    }

    public static function bookings(): never
    {
        Auth::requireAdmin();
        $status = self::query('status');
        $filtered = isset(self::BOOKING_STATUSES[$status]);
        [$rows, $more] = self::page(
            'SELECT reference, type, product, course, preferred_date, preferred_time, format, name, organisation, role, email, phone, city, message, status, created_at FROM bookings',
            $filtered ? ['status = ?'] : [],
            $filtered ? [$status] : [],
        );
        foreach ($rows as &$row) {
            $row['type_label'] = BookingController::TYPES[$row['type']] ?? $row['type'];
            $row['format_label'] = BookingController::FORMATS[$row['format']] ?? $row['format'];
        }
        Http::json(['ok' => true, 'bookings' => $rows, 'more' => $more]);
    }

    public static function bookingStatus(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        $v = new Validate($in);
        $status = $v->oneOf('status', array_keys(self::BOOKING_STATUSES));
        $note = $v->text('note', 1000);
        $v->orFail();
        $booking = Db::run('SELECT * FROM bookings WHERE reference = ?', [(string) ($in['reference'] ?? '')])->fetch();
        if (!$booking) {
            Http::error('Booking not found.', 404);
        }
        Db::run('UPDATE bookings SET status = ? WHERE id = ?', [$status, $booking['id']]);

        // The customer hears about decisions, not internal housekeeping
        if (in_array($status, ['confirmed', 'declined'], true) && ($status !== $booking['status'] || $note !== '')) {
            $confirmed = $status === 'confirmed';
            $title = $confirmed ? 'Your appointment is confirmed' : 'About your appointment request';
            $intro = $confirmed
                ? 'We look forward to meeting you. Here are the details.'
                : 'We are not able to take this appointment as requested. Please reply to this email or book another time.';
            Mailer::send($booking['email'], "$title ({$booking['reference']})", Email::layout(
                $title,
                '<p style="font-size:15px;line-height:1.7">' . $intro . '</p>' . Email::details([
                    'Reference' => $booking['reference'],
                    'Appointment' => BookingController::TYPES[$booking['type']] ?? $booking['type'],
                    'Requested for' => date('l j F Y', strtotime($booking['preferred_date'])) . ' at ' . $booking['preferred_time'],
                    'Format' => BookingController::FORMATS[$booking['format']] ?? $booking['format'],
                    'Note from us' => $note,
                ]),
            ), (string) \Lisam\Config::get('mail.notify_email'));
        }
        Http::json(['ok' => true]);
    }

    public static function messages(): never
    {
        Auth::requireAdmin();
        [$rows, $more] = self::page(
            'SELECT id, name, email, phone, organisation, subject, product, message, handled_at, created_at FROM messages',
            self::query('filter') === 'all' ? [] : ['handled_at IS NULL'],
            [],
        );
        Http::json(['ok' => true, 'messages' => $rows, 'more' => $more]);
    }

    public static function messageHandled(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        Db::run('UPDATE messages SET handled_at = ? WHERE id = ?', [!empty($in['handled']) ? Db::now() : null, (int) ($in['id'] ?? 0)]);
        Http::json(['ok' => true]);
    }

    private static function query(string $key): string
    {
        $value = $_GET[$key] ?? '';
        return is_string($value) ? trim(substr($value, 0, 120)) : '';
    }

    /** Newest first, one page at a time. SQL fragments come from this class only. */
    private static function page(string $select, array $where, array $params): array
    {
        $offset = (max(1, (int) self::query('page')) - 1) * self::PAGE;
        $sql = $select . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY id DESC LIMIT ' . (self::PAGE + 1) . ' OFFSET ' . $offset;
        $rows = Db::run($sql, $params)->fetchAll();
        return [array_slice($rows, 0, self::PAGE), count($rows) > self::PAGE];
    }

    private static function findOrder(string $reference): array
    {
        $order = Db::run('SELECT * FROM orders WHERE reference = ?', [strtoupper(trim($reference))])->fetch();
        return $order ?: Http::error('Order not found.', 404);
    }
}
