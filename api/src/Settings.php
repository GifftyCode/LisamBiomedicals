<?php

declare(strict_types=1);

namespace Lisam;

/** Details staff can change without touching code. Defaults apply until something is saved. */
final class Settings
{
    public const CONTACT = [
        'address' => 'Plot 117, Hillside Extension, Dawaki, Abuja',
        'phone' => '+234 818 397 1129',
        'whatsapp' => '+234 818 397 1129',
        'email' => 'support@lisambiomedicals.com',
        'hours' => 'Monday to Friday, 8:30am to 5:30pm',
        'facebook' => 'https://www.facebook.com/lisambiomedicals',
        'instagram' => 'https://www.instagram.com/lisambiomedicals',
        'twitter' => 'https://x.com/lisambiomedicals',
        'linkedin' => 'https://www.linkedin.com/company/lisambiomedicals',
    ];

    private const SOCIAL = ['facebook', 'instagram', 'twitter', 'linkedin'];
    private const MAX_FEE = 1_000_000;

    public static function contact(): array
    {
        return array_replace(self::CONTACT, array_intersect_key(self::read('contact'), self::CONTACT));
    }

    public static function saveContact(array $in): void
    {
        $v = new Validate($in);
        $contact = [
            'address' => $v->text('address', 200),
            'phone' => $v->phone('phone'),
            'whatsapp' => $v->phone('whatsapp'),
            'email' => $v->email('email', false),
            'hours' => $v->text('hours', 120),
        ];
        foreach (self::SOCIAL as $key) {
            $contact[$key] = $v->text($key, 200);
            $v->check($contact[$key] === '' || preg_match('#^https://[^\s"<>]+$#i', $contact[$key]) === 1, $key, 'Start the web address with https://');
        }
        $v->orFail();
        self::write('contact', $contact);
    }

    /** Fee and delivery time for each zone, keyed by zone id */
    public static function delivery(): array
    {
        return self::read('delivery');
    }

    public static function saveDelivery(array $in): void
    {
        $zones = [];
        $errors = [];
        foreach (array_keys(Shipping::ZONES) as $id) {
            $zone = is_array($in[$id] ?? null) ? $in[$id] : [];
            $fee = filter_var($zone['fee'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => self::MAX_FEE]]);
            $eta = is_string($zone['eta'] ?? null) ? mb_substr(trim(strip_tags($zone['eta'])), 0, 60) : '';
            if ($fee === false) {
                $errors["$id.fee"] = 'Enter a whole amount in naira. Use 0 for free delivery.';
            }
            if ($eta === '') {
                $errors["$id.eta"] = 'Say how long delivery takes.';
            }
            $zones[$id] = ['fee' => $fee, 'eta' => $eta];
        }
        if ($errors) {
            Http::error('Please check the highlighted fields.', 422, ['fields' => $errors]);
        }
        self::write('delivery', $zones);
    }

    private static function read(string $name): array
    {
        $value = Db::run('SELECT content FROM settings WHERE name = ?', [$name])->fetchColumn();
        return $value ? (json_decode((string) $value, true) ?: []) : [];
    }

    private static function write(string $name, array $value): void
    {
        $content = json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        Db::run('DELETE FROM settings WHERE name = ?', [$name]);
        Db::insert('settings', ['name' => $name, 'content' => $content]);
    }
}
