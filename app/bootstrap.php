<?php
declare(strict_types=1);

/*
 * Incognito — bootstrap commun : configuration, base de données, sessions,
 * en-têtes de sécurité, utilitaires JSON, limitation de débit, CSRF.
 */

if (PHP_VERSION_ID < 80100) {
    http_response_code(500);
    exit('PHP 8.1 ou plus récent est requis.');
}

ini_set('display_errors', '0');
ini_set('log_errors', '1');
mb_internal_encoding('UTF-8');
date_default_timezone_set('UTC');

/* ---------- Configuration ---------- */
function config(?string $key = null, mixed $default = null): mixed
{
    static $cfg = null;
    if ($cfg === null) {
        $candidates = [
            getenv('INCOGNITO_CONFIG') ?: '',
            dirname(__DIR__, 2) . '/incognito-config.php', // au-dessus de public_html (idéal)
            dirname(__DIR__) . '/config.php',               // à côté du dossier app/
            __DIR__ . '/config.php',
        ];
        $cfg = [];
        foreach ($candidates as $f) {
            if ($f !== '' && is_file($f)) { $cfg = require $f; break; }
        }
        if (!is_array($cfg)) { $cfg = []; }
    }
    if ($key === null) { return $cfg; }
    return $cfg[$key] ?? $default;
}

function is_https(): bool
{
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') { return true; }
    if (config('trust_proxy', false) && ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') { return true; }
    return false;
}

function base_url(): string
{
    $b = rtrim((string) config('base_url', ''), '/');
    // Garde-fou : si la config de production contient encore une adresse locale,
    // on utilise le vrai domaine du site (liste blanche stricte, pas d'hôte arbitraire).
    $host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
    if (preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#i', $b)
        && preg_match('/^(www\.)?undercover-en-ligne\.fr$/', $host)) {
        return 'https://undercover-en-ligne.fr';
    }
    return $b;
}

/* ---------- En-têtes de sécurité ---------- */
function security_headers(bool $json = false): void
{
    header_remove('X-Powered-By');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Permissions-Policy: camera=(self), microphone=(self), geolocation=(), payment=(self)');
    header('Cross-Origin-Opener-Policy: same-origin-allow-popups');
    if (is_https()) { header('Strict-Transport-Security: max-age=31536000; includeSubDomains'); }
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
    }
}

/* ---------- Réponses JSON ---------- */
function out(array $data, int $code = 200): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    exit;
}

function fail(string $message, int $code = 400, array $extra = []): never
{
    out(['ok' => false, 'error' => $message] + $extra, $code);
}

function body(): array
{
    static $b = null;
    if ($b !== null) { return $b; }
    $raw = file_get_contents('php://input', false, null, 0, 16385);
    if ($raw === false || $raw === '') { return $b = []; }
    if (strlen($raw) > 16384) { fail('Requête trop volumineuse.', 413); }
    $ct = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
    if (!str_contains($ct, 'application/json')) { fail('Content-Type JSON requis.', 415); }
    try { $d = json_decode($raw, true, 8, JSON_THROW_ON_ERROR); }
    catch (Throwable) { fail('JSON invalide.', 400); }
    return $b = is_array($d) ? $d : [];
}

/* ---------- Base de données ---------- */
function db(): PDO
{
    static $pdo = null;
    if ($pdo) { return $pdo; }
    $dsn = (string) config('db_dsn', '');
    if ($dsn === '') { fail('Serveur non configuré.', 503); }
    try {
        $pdo = new PDO($dsn, (string) config('db_user', ''), (string) config('db_pass', ''), [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        if (str_starts_with($dsn, 'mysql:')) { $pdo->exec("SET time_zone = '+00:00'"); }
        if (str_starts_with($dsn, 'sqlite:')) { $pdo->exec('PRAGMA foreign_keys = ON'); }
    } catch (Throwable $e) {
        error_log('DB connect: ' . $e->getMessage());
        fail('Base de données indisponible.', 503);
    }
    return $pdo;
}

function q(string $sql, array $params = []): PDOStatement
{
    $st = db()->prepare($sql);
    $st->execute($params);
    return $st;
}

/* ---------- Sessions ---------- */
function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) { return; }
    $path = config('session_path');
    if (is_string($path) && $path !== '' && is_dir($path) && is_writable($path)) { session_save_path($path); }
    session_name('__Host-inc');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    if (!is_https()) { session_name('inc'); } // __Host- impose Secure
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_maxlifetime', '2592000');
    session_start();
    // expiration glissante : 30 jours d'inactivité
    $now = time();
    if (isset($_SESSION['t']) && $now - (int) $_SESSION['t'] > 2592000) {
        $_SESSION = [];
        session_regenerate_id(true);
    }
    $_SESSION['t'] = $now;
}

function csrf_token(): string
{
    start_session();
    if (empty($_SESSION['csrf'])) { $_SESSION['csrf'] = bin2hex(random_bytes(24)); }
    return $_SESSION['csrf'];
}

function require_csrf(): void
{
    $sent = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    start_session();
    $good = $_SESSION['csrf'] ?? '';
    if ($good === '' || !is_string($sent) || !hash_equals($good, $sent)) { fail('Session expirée, recharge la page.', 403); }
    // défense en profondeur : l'origine doit être le site lui-même
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '') {
        $host = parse_url($origin, PHP_URL_HOST);
        $mine = $_SERVER['HTTP_HOST'] ?? '';
        $mine = preg_replace('/:\d+$/', '', (string) $mine);
        if (!is_string($host) || strcasecmp($host, (string) $mine) !== 0) { fail('Origine refusée.', 403); }
    }
}

/* ---------- Utilisateur courant ---------- */
function current_user(): ?array
{
    static $u = false;
    if ($u !== false) { return $u; }
    start_session();
    $id = (int) ($_SESSION['uid'] ?? 0);
    if ($id <= 0) { return $u = null; }
    $row = q('SELECT id, pseudo, email, avatar, bio, xp, plus_until, created_at, banned FROM users WHERE id = ?', [$id])->fetch();
    if (!$row || (int) $row['banned'] === 1) { $_SESSION = []; return $u = null; }
    if (time() - (int) ($_SESSION['seen'] ?? 0) >= 60) { // présence : « en ligne » = vu il y a moins de 5 min
        $_SESSION['seen'] = time();
        q('UPDATE users SET last_seen = ? WHERE id = ?', [gmdate('Y-m-d H:i:s'), $id]);
    }
    return $u = $row;
}

/** Administrateur : session ouverte par une connexion Google dont l'e-mail vérifié est dans la liste admin (voir api_google). */
function is_admin(): bool
{
    return current_user() !== null && !empty($_SESSION['admin']);
}

function require_admin(): array
{
    // 404 et non 403 : on ne révèle pas que le panel existe.
    $u = current_user();
    if (!$u || empty($_SESSION['admin'])) { fail('Introuvable.', 404); }
    return $u;
}

function require_user(): array
{
    $u = current_user();
    if (!$u) { fail('Connexion requise.', 401); }
    return $u;
}

function is_plus(array $u): bool
{
    return !empty($u['plus_until']) && strtotime((string) $u['plus_until'] . ' UTC') > time();
}

function level_for(int $xp): int
{
    return min(50, 1 + (int) floor(sqrt(max(0, $xp) / 25)));
}

function public_user(array $u, bool $self = false): array
{
    $o = [
        'id' => (int) $u['id'],
        'pseudo' => $u['pseudo'],
        'avatar' => (int) $u['avatar'],
        'bio' => (string) $u['bio'],
        'xp' => (int) $u['xp'],
        'level' => level_for((int) $u['xp']),
        'plus' => is_plus($u),
    ];
    if ($self) { $o['email'] = $u['email']; $o['plus_until'] = $u['plus_until']; }
    return $o;
}

/* ---------- Limitation de débit ---------- */
function client_ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    if (config('trust_proxy', false) && !empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = array_map('trim', explode(',', (string) $_SERVER['HTTP_X_FORWARDED_FOR']));
        $cand = $parts[0] ?? '';
        if (filter_var($cand, FILTER_VALIDATE_IP)) { $ip = $cand; }
    }
    return $ip;
}

/** Renvoie true si l'action est autorisée, false si la limite est dépassée. */
function rate_ok(string $bucket, string $who, int $max, int $windowSec): bool
{
    $key = hash_hmac('sha256', $bucket . '|' . $who, (string) config('app_secret', 'change-me'));
    $now = time();
    $row = q('SELECT hits, reset_at FROM rate_limits WHERE k = ?', [$key])->fetch();
    if (!$row || (int) $row['reset_at'] <= $now) {
        if ($row) { q('UPDATE rate_limits SET hits = 1, reset_at = ? WHERE k = ?', [$now + $windowSec, $key]); }
        else { q('INSERT INTO rate_limits (k, hits, reset_at) VALUES (?, 1, ?)', [$key, $now + $windowSec]); }
        if (random_int(1, 50) === 1) { q('DELETE FROM rate_limits WHERE reset_at < ?', [$now]); }
        return true;
    }
    if ((int) $row['hits'] >= $max) { return false; }
    q('UPDATE rate_limits SET hits = hits + 1 WHERE k = ?', [$key]);
    return true;
}

function rate_or_fail(string $bucket, string $who, int $max, int $windowSec): void
{
    if (!rate_ok($bucket, $who, $max, $windowSec)) {
        header('Retry-After: ' . $windowSec);
        fail('Trop de tentatives, réessaie un peu plus tard.', 429);
    }
}

/* ---------- Validation ---------- */
function clean_pseudo(mixed $v): string
{
    $s = is_string($v) ? trim(preg_replace('/\s+/u', ' ', $v) ?? '') : '';
    if (!preg_match('/^[\p{L}\p{N}][\p{L}\p{N}_ .\-]{1,14}[\p{L}\p{N}]$/u', $s)) {
        fail('Pseudo : 3 à 16 caractères (lettres, chiffres, espace, _ . -).', 422);
    }
    $lc = mb_strtolower($s);
    foreach ((array) config('blocked_words', ['admin', 'moderat', 'incognito', 'support']) as $w) {
        if ($w !== '' && str_contains($lc, $w)) { fail('Ce pseudo n’est pas disponible.', 422); }
    }
    return $s;
}

/** Réseaux autorisés => domaines acceptés. Empêche javascript:, data:, etc. */
function social_networks(): array
{
    return [
        'instagram' => ['instagram.com'], 'tiktok' => ['tiktok.com'], 'snapchat' => ['snapchat.com'],
        'youtube' => ['youtube.com', 'youtu.be'], 'twitch' => ['twitch.tv'], 'discord' => ['discord.gg', 'discord.com'],
        'telegram' => ['t.me', 'telegram.me'], 'x' => ['x.com', 'twitter.com'], 'github' => ['github.com'],
        'website' => [],
    ];
}

function clean_link(string $network, mixed $url): ?string
{
    if (!is_string($url)) { return null; }
    $url = trim($url);
    if ($url === '') { return null; }
    if (strlen($url) > 200) { fail('Lien trop long.', 422); }
    if (!preg_match('#^https://#i', $url)) { $url = 'https://' . ltrim($url, '/'); }
    if (!filter_var($url, FILTER_VALIDATE_URL)) { fail('Lien invalide (' . $network . ').', 422); }
    $p = parse_url($url);
    $host = strtolower((string) ($p['host'] ?? ''));
    if (($p['scheme'] ?? '') !== 'https' || $host === '' || isset($p['user']) || isset($p['pass'])) { fail('Lien invalide (' . $network . ').', 422); }
    $allowed = social_networks()[$network] ?? null;
    if ($allowed === null) { return null; }
    if ($allowed) {
        $ok = false;
        foreach ($allowed as $d) { if ($host === $d || str_ends_with($host, '.' . $d)) { $ok = true; } }
        if (!$ok) { fail('Le lien ' . $network . ' doit pointer vers ' . $allowed[0] . '.', 422); }
    } elseif (!str_contains($host, '.') || filter_var($host, FILTER_VALIDATE_IP)) {
        fail('Site web invalide.', 422);
    }
    return $url;
}
