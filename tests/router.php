<?php
// Imite le .htaccess pour le serveur PHP intégré (tests locaux uniquement).
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$root = __DIR__ . '/../public';
if (str_starts_with($p, '/api/')) { require $root . '/api/index.php'; return true; }
if ($p === '/jouer' || $p === '/jouer/') { readfile($root . '/index.html'); return true; }
if ($p === '/') {
    if (preg_match('/(^|&)room=[A-Za-z]{4}(&|$)/', (string) ($_SERVER['QUERY_STRING'] ?? ''))) { readfile($root . '/index.html'); return true; }
    require $root . '/page.php'; return true;
}
if (is_file($root . $p) && !str_ends_with($p, '.php')) { return false; }
require $root . '/page.php'; return true;
