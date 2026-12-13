<?php
declare(strict_types=1);

$app = is_dir(dirname(__DIR__, 2) . '/app') ? dirname(__DIR__, 2) . '/app' : dirname(__DIR__) . '/app';
require $app . '/bootstrap.php';
require $app . '/api.php';
require $app . '/stripe.php';

set_exception_handler(static function (Throwable $e): void {
    error_log('API: ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    if (!headers_sent()) { http_response_code(500); header('Content-Type: application/json; charset=utf-8'); }
    echo '{"ok":false,"error":"Erreur serveur."}';
});

$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = preg_replace('#^.*?/api/?#', '', $uri, 1);
route_api($_SERVER['REQUEST_METHOD'] ?? 'GET', (string) $path);
