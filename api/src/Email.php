<?php

declare(strict_types=1);

namespace Lisam;

/** Branded HTML email layout with inline styles for email clients */
final class Email
{
    public static function e(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
    }

    /** Two-column detail table. Rows with empty values are skipped. */
    public static function details(array $rows): string
    {
        $html = '';
        foreach ($rows as $label => $value) {
            if ($value === null || $value === '') {
                continue;
            }
            $html .= '<tr><td style="padding:10px 0;border-bottom:1px solid #e3e6e5;color:#5c6670;font-size:13px;text-transform:uppercase;letter-spacing:1px;width:150px;vertical-align:top">'
                . self::e((string) $label) . '</td><td style="padding:10px 0;border-bottom:1px solid #e3e6e5;color:#142235;font-size:15px">'
                . nl2br(self::e((string) $value)) . '</td></tr>';
        }
        return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:20px 0">' . $html . '</table>';
    }

    public static function button(string $label, string $url): string
    {
        return '<p style="margin:28px 0"><a href="' . self::e($url) . '" style="display:inline-block;background:#1c2f47;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:999px;font-size:13px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">'
            . self::e($label) . '</a></p>';
    }

    public static function layout(string $title, string $body): string
    {
        $site = rtrim((string) Config::get('site_url'), '/');
        $logo = $site . '/brand/lisam.png';
        $year = date('Y');
        return <<<HTML
<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{$title}</title></head>
<body style="margin:0;background:#eff2f1;font-family:Lato,Helvetica,Arial,sans-serif;color:#17212b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eff2f1;padding:32px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="padding:28px 32px;border-bottom:3px solid #c82b21"><img src="{$logo}" alt="Lisam Biomedicals" width="160" style="display:block;height:auto"></td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 16px;font-size:24px;font-weight:300;color:#142235">{$title}</h1>
{$body}
</td></tr>
<tr><td style="padding:20px 32px;background:#142235;color:#ffffff99;font-size:12px">&copy; {$year} Lisam Biomedicals. <a href="{$site}" style="color:#ffffff">lisambiomedicals.com</a></td></tr>
</table>
</td></tr>
</table>
</body></html>
HTML;
    }
}
