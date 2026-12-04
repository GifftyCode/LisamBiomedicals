<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Categories;
use Lisam\Http;

final class CategoryController
{
    public static function index(): never
    {
        Auth::requireAdmin();
        Http::json(['ok' => true, 'categories' => Categories::all(true)]);
    }

    public static function save(): never
    {
        Auth::requireAdmin();
        Categories::save(Http::body());
        Http::json(['ok' => true]);
    }

    public static function delete(): never
    {
        Auth::requireAdmin();
        Categories::delete((int) (Http::body()['id'] ?? 0));
        Http::json(['ok' => true]);
    }

    public static function move(): never
    {
        Auth::requireAdmin();
        $in = Http::body();
        Categories::move((int) ($in['id'] ?? 0), (int) ($in['direction'] ?? 0));
        Http::json(['ok' => true]);
    }
}
