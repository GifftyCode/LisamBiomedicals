<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Db;
use Lisam\Email;
use Lisam\Http;
use Lisam\Mailer;
use Lisam\RateLimit;
use Lisam\Validate;

final class BookingController
{
    private const TYPES = [
        'lab-setup' => 'Lab setup consultation',
        'demo' => 'Equipment demonstration',
        'quote' => 'Equipment quotation',
        'training' => 'Training enquiry',
        'maintenance' => 'Service and maintenance visit',
    ];

    private const FORMATS = [
        'clinic' => 'At the customer\'s clinic',
        'office' => 'At the Lisam office',
        'video' => 'Video call',
    ];

    private const SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];

    public static function store(): never
    {
        $in = Http::body();
        if (!empty($in['website'])) {
            Http::json(['ok' => true, 'reference' => 'LB-BK-000000']);
        }
        RateLimit::hit('booking');

        $v = new Validate($in);
        $row = [
            'type' => $v->oneOf('type', array_keys(self::TYPES)),
            'product' => $v->text('product', 160),
            'course' => $v->text('course', 160),
            'preferred_date' => self::date((string) ($in['date'] ?? '')),
            'preferred_time' => $v->oneOf('time', self::SLOTS),
            'format' => $v->oneOf('format', array_keys(self::FORMATS), 'video'),
            'name' => $v->text('name', 120, true, 'Name'),
            'organisation' => $v->text('organisation', 160, true, 'Clinic or organisation'),
            'role' => $v->text('role', 120),
            'email' => $v->email('email'),
            'phone' => $v->phone('phone', true),
            'city' => $v->text('city', 120),
            'message' => $v->text('message', 5000),
        ];
        $v->check($row['preferred_date'] !== '', 'date', 'Please choose a working day in the next few weeks.');
        $v->orFail();

        $reference = 'LB-BK-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 6));
        Db::insert('bookings', $row + [
            'reference' => $reference,
            'status' => 'requested',
            'ip' => Http::ip(),
            'user_id' => Auth::user()['id'] ?? null,
            'created_at' => Db::now(),
        ]);

        $typeLabel = self::TYPES[$row['type']];
        $when = date('l j F Y', strtotime($row['preferred_date'])) . ' at ' . $row['preferred_time'];
        $first = explode(' ', $row['name'])[0];
        $summary = [
            'Reference' => $reference,
            'Appointment' => $typeLabel,
            'About' => $row['product'] ?: $row['course'],
            'Preferred time' => $when,
            'Meeting' => self::FORMATS[$row['format']],
        ];

        Mailer::notify(
            "New booking $reference: $typeLabel",
            Email::layout('New booking request', Email::details($summary + [
                'Name' => $row['name'] . ($row['role'] ? ', ' . $row['role'] : ''),
                'Organisation' => $row['organisation'] . ($row['city'] ? ', ' . $row['city'] : ''),
                'Email' => $row['email'],
                'Phone' => $row['phone'],
                'Notes' => $row['message'],
            ]) . '<p style="font-size:14px;color:#5c6670">Please confirm the time with the customer. Reply to this email to reach them directly.</p>'),
            $row['email'],
        );

        Mailer::send(
            $row['email'],
            "Booking request received ($reference)",
            Email::layout('Thank you, ' . Email::e($first), '<p style="font-size:15px;line-height:1.7">We have received your request and will confirm the appointment with you by email or phone. If the time does not suit us, we will suggest another.</p>'
                . Email::details($summary)),
        );

        Http::json(['ok' => true, 'reference' => $reference]);
    }

    /** Accept only a real weekday between tomorrow and 60 days ahead */
    private static function date(string $value): string
    {
        $d = \DateTimeImmutable::createFromFormat('!Y-m-d', $value);
        if (!$d || $d->format('Y-m-d') !== $value) {
            return '';
        }
        $today = new \DateTimeImmutable('today');
        if ($d <= $today || $d > $today->modify('+60 days') || (int) $d->format('N') >= 6) {
            return '';
        }
        return $value;
    }

    /** Appointments requested while signed in */
    public static function mine(): never
    {
        $user = Auth::require();
        $rows = Db::run(
            'SELECT reference, type, course, product, preferred_date, preferred_time, format, status, created_at FROM bookings WHERE user_id = ? ORDER BY id DESC LIMIT 100',
            [$user['id']],
        )->fetchAll();
        foreach ($rows as &$row) {
            $row['type_label'] = self::TYPES[$row['type']] ?? $row['type'];
            $row['format_label'] = self::FORMATS[$row['format']] ?? $row['format'];
        }
        Http::json(['ok' => true, 'appointments' => $rows]);
    }
}
