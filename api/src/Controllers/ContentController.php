<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Config;
use Lisam\Http;
use Lisam\SiteContent;
use Lisam\Uploads;

final class ContentController
{
    /** What the website shows. On the live site unapproved entries never leave the server. */
    public static function published(): never
    {
        $publicOnly = Config::isProduction();
        Http::json(['ok' => true] + [
            'testimonials' => SiteContent::all('testimonials', $publicOnly),
            'brands' => SiteContent::all('brands', $publicOnly),
        ]);
    }

    public static function index(): never
    {
        Auth::requireAdmin();
        Http::json(['ok' => true, 'items' => SiteContent::all(SiteContent::type($_GET['type'] ?? null))]);
    }

    public static function save(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        SiteContent::save(SiteContent::type($in['type'] ?? null), $in);
        Http::json(['ok' => true]);
    }

    public static function delete(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        SiteContent::delete(SiteContent::type($in['type'] ?? null), (int) ($in['id'] ?? 0));
        Http::json(['ok' => true]);
    }

    public static function move(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        SiteContent::move(SiteContent::type($in['type'] ?? null), (int) ($in['id'] ?? 0), (int) ($in['direction'] ?? 0));
        Http::json(['ok' => true]);
    }

    public static function logo(): never
    {
        Auth::requireAdmin();
        Http::json(['ok' => true, 'logo' => Uploads::logo(Http::file(Uploads::MAX_BYTES))]);
    }
}
