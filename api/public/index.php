<?php

declare(strict_types=1);

// Front controller. In production this file sits in public_html/api/ and the rest of the API
// lives outside the web root in ~/lisam-api/. Locally it runs from api/public/.

use Lisam\Controllers\AdminController;
use Lisam\Controllers\AuthController;
use Lisam\Controllers\BookingController;
use Lisam\Controllers\CategoryController;
use Lisam\Controllers\OrderController;
use Lisam\Controllers\PaymentController;
use Lisam\Controllers\ProductController;
use Lisam\Controllers\SettingsController;
use Lisam\Controllers\UserController;
use Lisam\Controllers\ContactController;
use Lisam\Controllers\ContentController;
use Lisam\Http;

// The local PHP server hands every request to this file, so let it serve uploaded photos itself
if (PHP_SAPI === 'cli-server') {
    $asset = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
    if (str_starts_with($asset, '/uploads/') && !str_contains($asset, '..') && is_file(__DIR__ . $asset)) {
        return false;
    }
}
define('LISAM_PUBLIC', __DIR__);

$base = is_file(__DIR__ . '/../src/bootstrap.php') ? dirname(__DIR__) : dirname(__DIR__, 2) . '/lisam-api';
require $base . '/src/bootstrap.php';

Http::cors();

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$path = '/' . trim((string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH), '/');
// Strip the /api prefix used on the live site
$path = preg_replace('#^/api(?=/|$)#', '', $path) ?: '/';

$routes = [
    'GET /' => fn () => Http::json(['ok' => true, 'service' => 'Lisam API']),
    'GET /health' => fn () => Http::json(['ok' => true, 'time' => date(DATE_ATOM)]),
    'POST /contact' => [ContactController::class, 'store'],
    'POST /bookings' => [BookingController::class, 'store'],
    'GET /appointments' => [BookingController::class, 'mine'],
    'POST /auth/register' => [AuthController::class, 'register'],
    'POST /auth/login' => [AuthController::class, 'login'],
    'POST /auth/logout' => [AuthController::class, 'logout'],
    'GET /auth/me' => [AuthController::class, 'me'],
    'POST /auth/forgot' => [AuthController::class, 'forgot'],
    'POST /auth/reset' => [AuthController::class, 'reset'],
    'GET /shipping' => [OrderController::class, 'shipping'],
    'POST /checkout' => [OrderController::class, 'checkout'],
    'GET /orders' => [OrderController::class, 'index'],
    'GET /order' => [OrderController::class, 'show'],
    'POST /orders/pay' => [OrderController::class, 'pay'],
    'POST /payments/verify' => [PaymentController::class, 'verify'],
    'GET /admin/summary' => [AdminController::class, 'summary'],
    'GET /admin/orders' => [AdminController::class, 'orders'],
    'GET /admin/order' => [AdminController::class, 'order'],
    'POST /admin/orders/status' => [AdminController::class, 'orderStatus'],
    'GET /admin/bookings' => [AdminController::class, 'bookings'],
    'POST /admin/bookings/status' => [AdminController::class, 'bookingStatus'],
    'GET /admin/messages' => [AdminController::class, 'messages'],
    'POST /admin/messages/handled' => [AdminController::class, 'messageHandled'],
    'GET /catalog' => [ProductController::class, 'catalog'],
    'GET /admin/products' => [ProductController::class, 'index'],
    'GET /admin/product' => [ProductController::class, 'show'],
    'POST /admin/products/save' => [ProductController::class, 'save'],
    'POST /admin/products/quick' => [ProductController::class, 'quick'],
    'POST /admin/products/delete' => [ProductController::class, 'delete'],
    'POST /admin/uploads' => [ProductController::class, 'upload'],
    'GET /content' => [ContentController::class, 'published'],
    'GET /admin/content' => [ContentController::class, 'index'],
    'POST /admin/content/save' => [ContentController::class, 'save'],
    'POST /admin/content/delete' => [ContentController::class, 'delete'],
    'POST /admin/content/move' => [ContentController::class, 'move'],
    'POST /admin/uploads/logo' => [ContentController::class, 'logo'],
    'GET /settings' => [SettingsController::class, 'published'],
    'GET /admin/settings' => [SettingsController::class, 'index'],
    'POST /admin/settings/contact' => [SettingsController::class, 'contact'],
    'POST /admin/settings/delivery' => [SettingsController::class, 'delivery'],
    'GET /admin/categories' => [CategoryController::class, 'index'],
    'POST /admin/categories/save' => [CategoryController::class, 'save'],
    'POST /admin/categories/delete' => [CategoryController::class, 'delete'],
    'POST /admin/categories/move' => [CategoryController::class, 'move'],
    'GET /admin/users' => [UserController::class, 'index'],
    'POST /admin/users/staff' => [UserController::class, 'staff'],
    'POST /paystack/webhook' => [PaymentController::class, 'webhook'],
];

$handler = $routes["$method $path"] ?? null;
if ($handler === null) {
    Http::error('Not found.', 404);
}
// Paystack signs its webhook, so it is checked by signature instead of origin
if ($method === 'POST' && $path !== '/paystack/webhook') {
    str_starts_with($path, '/admin/uploads') ? Http::guardWrite('#^image/(jpeg|png|webp)$#') : Http::guardWrite();
}
$handler();
