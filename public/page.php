<?php
declare(strict_types=1);

$app = is_dir(dirname(__DIR__) . '/app') ? dirname(__DIR__) . '/app' : __DIR__ . '/app';
require $app . '/bootstrap.php';
require $app . '/api.php';
require $app . '/layout.php';
require $app . '/pages.php';

set_exception_handler(static function (Throwable $e): void {
    error_log('PAGE: ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Erreur serveur.';
});

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET' && ($_SERVER['REQUEST_METHOD'] ?? '') !== 'HEAD') { http_response_code(405); exit; }
route_page(urldecode($path));
