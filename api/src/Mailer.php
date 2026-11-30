<?php

declare(strict_types=1);

namespace Lisam;

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

final class Mailer
{
    /**
     * Send an email. Returns false (and logs) instead of throwing, so a mail outage
     * never loses a booking or message that is already saved.
     */
    public static function send(string $to, string $subject, string $html, ?string $replyTo = null): bool
    {
        $text = self::toText($html);

        if (Config::get('mail.driver') === 'log') {
            $file = Config::path('storage/mail/' . date('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.html');
            file_put_contents($file, "<!-- To: $to | Subject: $subject | Reply-To: " . ($replyTo ?? '-') . " -->\n" . $html);
            return true;
        }

        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host = (string) Config::get('mail.host');
            $mail->Port = (int) Config::get('mail.port', 465);
            $mail->SMTPAuth = true;
            $mail->Username = (string) Config::get('mail.username');
            $mail->Password = (string) Config::get('mail.password');
            $mail->SMTPSecure = Config::get('mail.encryption') === 'tls' ? PHPMailer::ENCRYPTION_STARTTLS : PHPMailer::ENCRYPTION_SMTPS;
            $mail->CharSet = 'UTF-8';
            $mail->setFrom((string) Config::get('mail.from_email'), (string) Config::get('mail.from_name'));
            $mail->addAddress($to);
            if ($replyTo) {
                $mail->addReplyTo($replyTo);
            }
            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Body = $html;
            $mail->AltBody = $text;
            $mail->send();
            return true;
        } catch (MailException $e) {
            error_log('Mail failed to ' . $to . ': ' . $mail->ErrorInfo);
            return false;
        }
    }

    public static function notify(string $subject, string $html, ?string $replyTo = null): bool
    {
        return self::send((string) Config::get('mail.notify_email'), $subject, $html, $replyTo);
    }

    private static function toText(string $html): string
    {
        $text = preg_replace(['/<br\s*\/?>/i', '/<\/(p|tr|h1|h2|li)>/i'], "\n", $html) ?? $html;
        return trim(html_entity_decode(strip_tags($text), ENT_QUOTES, 'UTF-8'));
    }
}
