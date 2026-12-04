<?php

declare(strict_types=1);

namespace Lisam\Controllers;

use Lisam\Auth;
use Lisam\Categories;
use Lisam\Db;
use Lisam\Http;
use Lisam\Products;
use Lisam\Uploads;

final class ProductController
{
    /** What the shop shows: visible products only */
    public static function catalog(): never
    {
        $rows = Db::run('SELECT * FROM products WHERE published = 1 ORDER BY id')->fetchAll();
        Http::json(['ok' => true, 'products' => array_map(fn ($row) => Products::shape($row), $rows), 'categories' => Categories::all()]);
    }

    public static function index(): never
    {
        Auth::requireAdmin();
        $rows = Db::run('SELECT * FROM products ORDER BY id DESC')->fetchAll();
        Http::json(['ok' => true, 'products' => array_map(fn ($row) => Products::shape($row, true), $rows)]);
    }

    public static function show(): never
    {
        Auth::requireAdmin();
        Http::json(['ok' => true, 'product' => Products::shape(Products::find((int) ($_GET['id'] ?? 0)), true)]);
    }

    public static function save(): never
    {
        Auth::requireAdmin();
        $id = Products::save(Http::body());
        Http::json(['ok' => true, 'product' => Products::shape(Products::find($id), true)]);
    }

    public static function quick(): never
    {
        Auth::requireAdmin();
        Products::quickUpdate(Http::body());
        Http::json(['ok' => true]);
    }

    public static function delete(): never
    {
        Auth::requireAdmin();
        Products::delete((int) (Http::body()['id'] ?? 0));
        Http::json(['ok' => true]);
    }

    public static function upload(): never
    {
        Auth::requireAdmin();
        Http::json(['ok' => true, 'image' => Uploads::productImage(Http::file(Uploads::MAX_BYTES))]);
    }
}
