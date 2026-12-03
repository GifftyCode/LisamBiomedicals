<?php

declare(strict_types=1);

// Front controller. In production this file sits in public_html/api/ and the rest of the API
// lives outside the web root in ~/lisam-api/. Locally it runs from api/public/.

use Lisam\Controllers\AdminController;
use Lisam\Controllers\AuthController;
use Lisam\Controllers\BookingController;
use Lisam\Controllers\OrderController;
use Lisam\Controllers\PaymentController;
use Lisam\Controllers\ContactController;
use Lisam\Http;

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
    'POST /paystack/webhook' => [PaymentController::class, 'webhook'],
];

$handler = $routes["$method $path"] ?? null;
if ($handler === null) {
    Http::error('Not found.', 404);
}
// Paystack signs its webhook, so it is checked by signature instead of origin
if ($method === 'POST' && $path !== '/paystack/webhook') {
    Http::guardWrite();
}
$handler();
