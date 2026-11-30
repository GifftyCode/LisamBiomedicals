<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Db;
use Lisam\Email;
use Lisam\Http;
use Lisam\Mailer;
use Lisam\RateLimit;
use Lisam\Validate;

final class ContactController
{
    private const SUBJECTS = [
        'general' => 'General enquiry',
        'product' => 'Question about a product',
        'proforma-invoice' => 'Proforma invoice request',
        'sourcing' => 'Help sourcing a product',
        'training' => 'Training',
        'service' => 'Service or repair',
        'partnership' => 'Partnership',
        'other' => 'Something else',
    ];

    public static function store(): never
    {
        $in = Http::body();
        // Honeypot: bots fill hidden fields. Pretend success so they learn nothing.
        if (!empty($in['website'])) {
            Http::json(['ok' => true]);
        }
        RateLimit::hit('contact');

        $v = new Validate($in);
        $row = [
            'name' => $v->text('name', 120, true, 'Name'),
            'email' => $v->email('email'),
            'phone' => $v->phone('phone'),
            'organisation' => $v->text('organisation', 160),
            'subject' => $v->oneOf('subject', array_keys(self::SUBJECTS), 'general'),
            'product' => $v->text('product', 160),
            'message' => $v->text('message', 5000, true, 'Message'),
        ];
        $v->check($row['message'] === '' || mb_strlen($row['message']) >= 10, 'message', 'Please tell us a little more so we can help.');
        $v->orFail();

        Db::insert('messages', $row + [
            'ip' => Http::ip(),
            'user_agent' => Http::userAgent(),
            'created_at' => Db::now(),
        ]);

        $subjectLabel = self::SUBJECTS[$row['subject']];
        $first = explode(' ', $row['name'])[0];

        Mailer::notify(
            "New message: $subjectLabel from {$row['name']}",
            Email::layout('New website message', Email::details([
                'Subject' => $subjectLabel,
                'Product' => $row['product'],
                'Name' => $row['name'],
                'Organisation' => $row['organisation'],
                'Email' => $row['email'],
                'Phone' => $row['phone'],
                'Message' => $row['message'],
            ]) . '<p style="font-size:14px;color:#5c6670">Reply to this email to answer ' . Email::e($first) . ' directly.</p>'),
            $row['email'],
        );

        Mailer::send(
            $row['email'],
            'We have received your message',
            Email::layout('Thank you, ' . Email::e($first), '<p style="font-size:15px;line-height:1.7">Thank you for contacting Lisam Biomedicals. We have received your message about <strong>' . Email::e(strtolower($subjectLabel)) . '</strong> and will reply as soon as we can.</p>'
                . Email::details(['Your message' => $row['message']])),
        );

        Http::json(['ok' => true]);
    }
}
