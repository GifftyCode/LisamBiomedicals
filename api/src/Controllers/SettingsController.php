<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Http;
use Lisam\Settings;
use Lisam\Shipping;

final class SettingsController
{
    /** Contact details shown across the website */
    public static function published(): never
    {
        Http::json(['ok' => true, 'contact' => Settings::contact()]);
    }

    public static function index(): never
    {
        Auth::requireAdmin();
        Http::json(['ok' => true, 'contact' => Settings::contact(), 'zones' => Shipping::zones()]);
    }

    public static function contact(): never
    {
        Auth::requireAdmin();
        Settings::saveContact(Http::body());
        Http::json(['ok' => true]);
    }

    public static function delivery(): never
    {
        Auth::requireAdmin();
        Settings::saveDelivery(Http::body());
        Http::json(['ok' => true]);
    }
}
