<?php

declare(strict_types=1);

// Front controller. In production this file sits in public_html/api/ and the rest of the API
// lives outside the web root in ~/lisam-api/. Locally it runs from api/public/.

use Lisam\Controllers\BookingController;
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
];

$handler = $routes["$method $path"] ?? null;
if ($handler === null) {
    Http::error('Not found.', 404);
}
$handler();
