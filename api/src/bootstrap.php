<?php

declare(strict_types=1);

use Lisam\Config;
use Lisam\Http;

$root = dirname(__DIR__);
require $root . '/vendor/autoload.php';

// Config lookup: environment variable, then one level above public_html (production), then local config.
$candidates = array_filter([
    getenv('LISAM_CONFIG') ?: null,
    dirname($root) . '/lisam-config.php',
    $root . '/config/config.php',
]);
$configFile = null;
foreach ($candidates as $file) {
    if (is_file($file)) {
        $configFile = $file;
        break;
    }
}
if ($configFile === null) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['ok' => false, 'error' => 'API is not configured.']);
    exit;
}
Config::load(require $configFile, $root);

date_default_timezone_set('Africa/Lagos');
ini_set('display_errors', '0');
ini_set('log_errors', '1');
ini_set('error_log', Config::path('storage/logs/php-error.log'));

set_exception_handler(function (Throwable $e): void {
    error_log(sprintf('[%s] %s in %s:%d', get_class($e), $e->getMessage(), $e->getFile(), $e->getLine()));
    Http::json(['ok' => false, 'error' => 'Something went wrong on our side. Please try again.'], 500);
});
