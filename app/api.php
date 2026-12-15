<?php
declare(strict_types=1);

/* Routes de l'API JSON (/api/...). Toutes les requêtes SQL sont préparées. */

function now_sql(): string { return gmdate('Y-m-d H:i:s'); }
function ym(): string { return gmdate('Y-m'); }

function route_api(string $method, string $path): never
{
    security_headers(true);
    $path = trim($path, '/');

    // Le webhook Stripe est signé et n'utilise ni session ni CSRF.
    if ($path === 'stripe-webhook' && $method === 'POST') { stripe_webhook(); }

    $public_get = ['csrf', 'me', 'leaderboard', 'potm', 'rooms', 'config', 'admin/stats', 'admin/users']; // admin/* : contrôle d'accès dans le handler
    if ($method === 'GET') {
        if (!in_array($path, $public_get, true)) { fail('Introuvable.', 404); }
    } elseif ($method === 'POST') {
        // toute écriture : jeton CSRF + même origine
        require_csrf();
    } else {
        fail('Méthode non autorisée.', 405);
    }

    switch ($path) {
        case 'csrf':        out(['ok' => true, 'csrf' => csrf_token()]);
        case 'config':      out(['ok' => true, 'plus' => (bool) config('stripe_secret'), 'accounts' => true, 'google_client_id' => (string) config('google_client_id', '')]);
        case 'me':          api_me();
        case 'register':    api_register();
        case 'login':       api_login();
        case 'google':      api_google();
        case 'logout':      api_logout();
        case 'pseudo':      api_pseudo();
        case 'profile':     api_profile();
        case 'password':    api_password();
        case 'result':      api_result();
        case 'leaderboard': api_leaderboard();
        case 'potm':        api_potm();
        case 'rooms':       api_rooms_list();
        case 'rooms/open':  api_rooms_open();
        case 'rooms/close': api_rooms_close();
        case 'checkout':    api_checkout();
        case 'delete-account': api_delete_account();
        case 'admin/stats': api_admin_stats();
        case 'admin/users': api_admin_users();
        case 'admin/ban':   api_admin_ban();
        case 'admin/plus':  api_admin_plus();
    }
    fail('Introuvable.', 404);
}

function user_links(int $uid): array
{
    $o = [];
    foreach (q('SELECT network, url FROM user_links WHERE user_id = ?', [$uid])->fetchAll() as $r) { $o[$r['network']] = $r['url']; }
    return $o;
}

function api_me(): never
{
    $u = current_user();
    $o = ['ok' => true, 'csrf' => csrf_token(), 'user' => null, 'admin' => $u !== null && !empty($_SESSION['admin'])];
    if ($u) {
        $o['user'] = public_user($u, true) + ['links' => user_links((int) $u['id'])];
        $m = q('SELECT points, games, wins FROM monthly_points WHERE user_id = ? AND ym = ?', [$u['id'], ym()])->fetch();
        $pc = q('SELECT pseudo_changed_at, pseudo_changes FROM users WHERE id = ?', [$u['id']])->fetch();
        $o['pseudo_info'] = ['changes_left' => is_plus($u) ? null : max(0, 3 - (int) $pc['pseudo_changes']), 'next_change' => $pc['pseudo_changed_at'] ? (int) $pc['pseudo_changed_at'] + 7 * 86400 : null];
        $o['month'] = $m ?: ['points' => 0, 'games' => 0, 'wins' => 0];
        $t = q('SELECT COUNT(*) AS games, COALESCE(SUM(won),0) AS wins FROM game_results WHERE user_id = ?', [$u['id']])->fetch();
        $o['stats'] = ['games' => (int) $t['games'], 'wins' => (int) $t['wins']];
    }
    out($o);
}

function set_session_user(int $id): void
{
    start_session();
    session_regenerate_id(true);
    $_SESSION['uid'] = $id;
    $_SESSION['admin'] = false; // l'accès admin n'est donné que par api_google, jamais par un autre mode de connexion
    $_SESSION['csrf'] = bin2hex(random_bytes(24));
}

function api_register(): never
{
    $b = body();
    $ip = client_ip();
    rate_or_fail('reg-ip', $ip, 5, 3600);
    $pseudo = clean_pseudo($b['pseudo'] ?? null);
    $pass = $b['password'] ?? '';
    if (!is_string($pass) || strlen($pass) < 8 || strlen($pass) > 72) { fail('Mot de passe : 8 à 72 caractères.', 422); }
    if (mb_strtolower($pass) === mb_strtolower($pseudo)) { fail('Le mot de passe doit être différent du pseudo.', 422); }
    $email = $b['email'] ?? '';
    $email = is_string($email) ? trim($email) : '';
    if ($email !== '') {
        if (strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL)) { fail('E-mail invalide.', 422); }
    } else { $email = null; }

    $lc = mb_strtolower($pseudo);
    if (q('SELECT 1 FROM users WHERE pseudo_lc = ?', [$lc])->fetch()) { fail('Ce pseudo est déjà pris.', 409); }
    $elc = $email ? mb_strtolower($email) : null;
    if ($elc && q('SELECT 1 FROM users WHERE email_lc = ?', [$elc])->fetch()) { fail('Impossible de créer ce compte avec ces informations.', 409); }

    $avatar = isset($b['avatar']) ? max(0, min(15, (int) $b['avatar'])) : random_int(0, 7);
    try {
        q('INSERT INTO users (pseudo, pseudo_lc, email, email_lc, pass_hash, avatar, created_at, last_seen) VALUES (?,?,?,?,?,?,?,?)',
            [$pseudo, $lc, $email, $elc, password_hash($pass, PASSWORD_DEFAULT), $avatar, now_sql(), now_sql()]);
    } catch (PDOException) { fail('Ce pseudo est déjà pris.', 409); }
    $id = (int) db()->lastInsertId();
    set_session_user($id);
    $u = q('SELECT id, pseudo, email, avatar, bio, xp, plus_until, created_at, banned FROM users WHERE id = ?', [$id])->fetch();
    out(['ok' => true, 'csrf' => csrf_token(), 'user' => public_user($u, true) + ['links' => []]], 201);
}

function api_login(): never
{
    $b = body();
    $pseudo = is_string($b['pseudo'] ?? null) ? trim($b['pseudo']) : '';
    $pass = is_string($b['password'] ?? null) ? $b['password'] : '';
    if ($pseudo === '' || $pass === '' || strlen($pass) > 72 || mb_strlen($pseudo) > 64) { fail('Identifiants incorrects.', 401); }
    rate_or_fail('login-ip', client_ip(), 15, 600);
    rate_or_fail('login-user', mb_strtolower($pseudo), 8, 600);

    $row = q('SELECT id, pass_hash, banned FROM users WHERE pseudo_lc = ?', [mb_strtolower($pseudo)])->fetch();
    // même coût de calcul que le compte existe ou non (limite l'énumération par le temps)
    $hash = $row['pass_hash'] ?? '$2y$10$usesomesillystringforsaleeOqB9Q1k1b5y5jI8O0O7y0KJ9r8m.';
    $ok = password_verify($pass, $hash);
    if (!$row || !$ok || (int) $row['banned'] === 1) { fail('Identifiants incorrects.', 401); }
    if (password_needs_rehash($row['pass_hash'], PASSWORD_DEFAULT)) {
        q('UPDATE users SET pass_hash = ? WHERE id = ?', [password_hash($pass, PASSWORD_DEFAULT), $row['id']]);
    }
    q('UPDATE users SET last_seen = ? WHERE id = ?', [now_sql(), $row['id']]);
    set_session_user((int) $row['id']);
    $u = q('SELECT id, pseudo, email, avatar, bio, xp, plus_until, created_at, banned FROM users WHERE id = ?', [$row['id']])->fetch();
    out(['ok' => true, 'csrf' => csrf_token(), 'user' => public_user($u, true) + ['links' => user_links((int) $u['id'])]]);
}

function api_logout(): never
{
    start_session();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => $p['path'], 'secure' => $p['secure'], 'httponly' => true, 'samesite' => 'Lax']);
    }
    session_destroy();
    out(['ok' => true]);
}

function api_profile(): never
{
    $u = require_user();
    $b = body();
    $uid = (int) $u['id'];
    $bio = is_string($b['bio'] ?? null) ? trim(preg_replace('/[\x00-\x1F\x7F]/u', ' ', $b['bio']) ?? '') : (string) $u['bio'];
    if (mb_strlen($bio) > 140) { fail('Bio : 140 caractères maximum.', 422); }
    $avatar = isset($b['avatar']) ? (int) $b['avatar'] : (int) $u['avatar'];
    if ($avatar < 0 || $avatar > 15) { fail('Avatar invalide.', 422); }
    // les avatars de niveau élevé ne sont pas utilisables avant d'avoir le niveau requis
    if ($avatar >= 8 && $avatar !== (int) $u['avatar'] && level_for((int) $u['xp']) < [2, 3, 4, 5, 6, 8, 10, 12][$avatar - 8] && !is_plus($u)) { fail('Avatar verrouillé pour l’instant.', 403); }

    $links = [];
    if (isset($b['links']) && is_array($b['links'])) {
        foreach ($b['links'] as $net => $url) {
            if (!is_string($net) || !array_key_exists($net, social_networks())) { continue; }
            $clean = clean_link($net, $url);
            if ($clean !== null) { $links[$net] = $clean; }
        }
        if (count($links) > 10) { fail('Trop de liens.', 422); }
    }
    $pdo = db();
    $pdo->beginTransaction();
    try {
        q('UPDATE users SET bio = ?, avatar = ? WHERE id = ?', [$bio, $avatar, $uid]);
        if (isset($b['links']) && is_array($b['links'])) {
            q('DELETE FROM user_links WHERE user_id = ?', [$uid]);
            foreach ($links as $net => $url) { q('INSERT INTO user_links (user_id, network, url) VALUES (?,?,?)', [$uid, $net, $url]); }
        }
        $pdo->commit();
    } catch (Throwable $e) { $pdo->rollBack(); error_log($e->getMessage()); fail('Erreur serveur.', 500); }
    out(['ok' => true, 'bio' => $bio, 'avatar' => $avatar, 'links' => user_links($uid)]);
}

function api_password(): never
{
    $u = require_user();
    $b = body();
    rate_or_fail('pw', (string) $u['id'], 5, 900);
    $old = is_string($b['old'] ?? null) ? $b['old'] : '';
    $new = is_string($b['new'] ?? null) ? $b['new'] : '';
    if (strlen($new) < 8 || strlen($new) > 72) { fail('Mot de passe : 8 à 72 caractères.', 422); }
    $h = q('SELECT pass_hash FROM users WHERE id = ?', [$u['id']])->fetchColumn();
    if (!is_string($h) || !password_verify($old, $h)) { fail('Ancien mot de passe incorrect.', 403); }
    q('UPDATE users SET pass_hash = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $u['id']]);
    set_session_user((int) $u['id']);
    out(['ok' => true, 'csrf' => csrf_token()]);
}

/**
 * Enregistre le résultat d'une partie jouée en ligne.
 * Les parties sont gérées en pair-à-pair : le serveur ne peut pas les vérifier.
 * Il borne donc fortement ce qu'un compte peut gagner (intervalle minimum,
 * plafond quotidien, barème fixe) pour limiter la triche, sans prétendre l'éliminer.
 */
function api_result(): never
{
    $u = require_user();
    $b = body();
    $uid = (int) $u['id'];
    $role = $b['role'] ?? '';
    if (!in_array($role, ['civil', 'undercover', 'mrwhite'], true)) { fail('Rôle invalide.', 422); }
    $won = !empty($b['won']);
    $players = isset($b['players']) ? (int) $b['players'] : 0;
    if ($players < 3 || $players > 12) { fail('Partie non comptabilisée (3 joueurs minimum).', 422); }
    rate_or_fail('result', (string) $uid, 12, 3600);

    $last = q('SELECT created_at FROM game_results WHERE user_id = ? ORDER BY id DESC LIMIT 1', [$uid])->fetchColumn();
    if ($last && time() - strtotime($last . ' UTC') < 90) { fail('Partie déjà comptabilisée à l’instant.', 429); }

    $pts = 15 + ($won ? 25 : 0); // même barème que l'affichage du jeu
    if (is_plus($u)) { $pts = (int) ceil($pts * 1.2); }
    $today = gmdate('Y-m-d');
    $earned = (int) q('SELECT COALESCE(SUM(points),0) FROM game_results WHERE user_id = ? AND created_at >= ?', [$uid, $today . ' 00:00:00'])->fetchColumn();
    $cap = 400; // par jour (≈ 10 victoires)
    if ($earned >= $cap) { out(['ok' => true, 'points' => 0, 'capped' => true, 'xp' => (int) $u['xp']]); }
    $pts = min($pts, $cap - $earned);

    $pdo = db();
    $pdo->beginTransaction();
    try {
        q('INSERT INTO game_results (user_id, role, won, points, created_at) VALUES (?,?,?,?,?)', [$uid, $role, $won ? 1 : 0, $pts, now_sql()]);
        q('UPDATE users SET xp = xp + ?, last_seen = ? WHERE id = ?', [$pts, now_sql(), $uid]);
        $has = q('SELECT 1 FROM monthly_points WHERE user_id = ? AND ym = ?', [$uid, ym()])->fetch();
        if ($has) { q('UPDATE monthly_points SET points = points + ?, games = games + 1, wins = wins + ? WHERE user_id = ? AND ym = ?', [$pts, $won ? 1 : 0, $uid, ym()]); }
        else { q('INSERT INTO monthly_points (user_id, ym, points, games, wins) VALUES (?,?,?,?,?)', [$uid, ym(), $pts, 1, $won ? 1 : 0]); }
        $pdo->commit();
    } catch (Throwable $e) { $pdo->rollBack(); error_log($e->getMessage()); fail('Erreur serveur.', 500); }
    $xp = (int) q('SELECT xp FROM users WHERE id = ?', [$uid])->fetchColumn();
    out(['ok' => true, 'points' => $pts, 'xp' => $xp, 'level' => level_for($xp)]);
}

function leaderboard_rows(string $period, int $limit): array
{
    $limit = max(1, min(100, $limit));
    if ($period === 'all') {
        $sql = 'SELECT id, pseudo, avatar, xp AS points, plus_until FROM users WHERE banned = 0 AND xp > 0 ORDER BY xp DESC, id ASC LIMIT ' . $limit;
        $rows = q($sql)->fetchAll();
    } else {
        $sql = 'SELECT u.id, u.pseudo, u.avatar, u.xp, m.points, m.games, m.wins, u.plus_until FROM monthly_points m JOIN users u ON u.id = m.user_id WHERE m.ym = ? AND u.banned = 0 AND m.points > 0 ORDER BY m.points DESC, u.id ASC LIMIT ' . $limit;
        $rows = q($sql, [ym()])->fetchAll();
    }
    $out = [];
    foreach ($rows as $i => $r) {
        $xp = isset($r['xp']) ? (int) $r['xp'] : (int) $r['points'];
        $out[] = ['rank' => $i + 1, 'pseudo' => $r['pseudo'], 'avatar' => (int) $r['avatar'], 'points' => (int) $r['points'],
            'level' => level_for($xp), 'plus' => is_plus(['plus_until' => $r['plus_until']]), 'games' => (int) ($r['games'] ?? 0), 'wins' => (int) ($r['wins'] ?? 0)];
    }
    return $out;
}

function api_leaderboard(): never
{
    $period = ($_GET['period'] ?? 'month') === 'all' ? 'all' : 'month';
    $limit = (int) ($_GET['limit'] ?? 50);
    header('Cache-Control: public, max-age=30');
    out(['ok' => true, 'period' => $period, 'ym' => ym(), 'rows' => leaderboard_rows($period, $limit)]);
}

/** Joueur du mois : meilleur du mois précédent (figé) + leader du mois en cours. */
function potm_data(): array
{
    $prev = gmdate('Y-m', strtotime('first day of last month'));
    $get = function (string $month): ?array {
        $r = q('SELECT u.id, u.pseudo, u.avatar, u.bio, u.xp, u.plus_until, m.points, m.games, m.wins FROM monthly_points m JOIN users u ON u.id = m.user_id WHERE m.ym = ? AND u.banned = 0 AND m.points >= 20 ORDER BY m.points DESC, u.id ASC LIMIT 1', [$month])->fetch();
        if (!$r) { return null; }
        return ['pseudo' => $r['pseudo'], 'avatar' => (int) $r['avatar'], 'bio' => (string) $r['bio'], 'level' => level_for((int) $r['xp']),
            'plus' => is_plus(['plus_until' => $r['plus_until']]), 'points' => (int) $r['points'], 'games' => (int) $r['games'], 'wins' => (int) $r['wins'],
            'links' => user_links((int) $r['id']), 'month' => $month];
    };
    return ['current_month' => ym(), 'winner' => $get($prev), 'leader' => $get(ym())];
}

function api_potm(): never
{
    header('Cache-Control: public, max-age=60');
    out(['ok' => true] + potm_data());
}

/* ---------- Salons publics ---------- */
function api_rooms_list(): never
{
    $since = gmdate('Y-m-d H:i:s', time() - 90);
    q('DELETE FROM rooms WHERE updated_at < ?', [gmdate('Y-m-d H:i:s', time() - 600)]);
    $rows = q('SELECT r.code, r.name, r.max_players, r.players, r.voice, u.pseudo FROM rooms r JOIN users u ON u.id = r.user_id WHERE r.updated_at >= ? AND r.players < r.max_players ORDER BY r.updated_at DESC LIMIT 30', [$since])->fetchAll();
    $o = [];
    foreach ($rows as $r) { $o[] = ['code' => $r['code'], 'name' => $r['name'], 'max' => (int) $r['max_players'], 'players' => (int) $r['players'], 'voice' => (bool) $r['voice'], 'host' => $r['pseudo']]; }
    header('Cache-Control: public, max-age=5');
    out(['ok' => true, 'rooms' => $o]);
}

/** Ouvre ou rafraîchit le salon public de l'utilisateur (à rappeler toutes les 30 s). */
function api_rooms_open(): never
{
    $u = require_user();
    $b = body();
    rate_or_fail('rooms', (string) $u['id'], 40, 600);
    $code = strtoupper(is_string($b['code'] ?? null) ? $b['code'] : '');
    if (!preg_match('/^[A-Z0-9]{4,8}$/', $code)) { fail('Code de salon invalide.', 422); }
    $name = is_string($b['name'] ?? null) ? trim(preg_replace('/[\x00-\x1F\x7F<>]/u', '', $b['name']) ?? '') : '';
    if ($name === '' || mb_strlen($name) > 30) { fail('Nom du salon : 1 à 30 caractères.', 422); }
    $max = max(3, min(12, (int) ($b['max'] ?? 8)));
    $players = max(1, min($max, (int) ($b['players'] ?? 1)));
    $voice = !empty($b['voice']) ? 1 : 0;
    $uid = (int) $u['id'];
    $taken = q('SELECT user_id FROM rooms WHERE code = ?', [$code])->fetch();
    if ($taken && (int) $taken['user_id'] !== $uid) { fail('Ce code est déjà utilisé.', 409); }
    $mine = q('SELECT 1 FROM rooms WHERE user_id = ?', [$uid])->fetch();
    if ($mine) { q('UPDATE rooms SET code = ?, name = ?, max_players = ?, players = ?, voice = ?, updated_at = ? WHERE user_id = ?', [$code, $name, $max, $players, $voice, now_sql(), $uid]); }
    else { q('INSERT INTO rooms (code, user_id, name, max_players, players, voice, updated_at) VALUES (?,?,?,?,?,?,?)', [$code, $uid, $name, $max, $players, $voice, now_sql()]); }
    out(['ok' => true]);
}

function api_rooms_close(): never
{
    $u = require_user();
    q('DELETE FROM rooms WHERE user_id = ?', [$u['id']]);
    out(['ok' => true]);
}

function api_delete_account(): never
{
    $u = require_user();
    $b = body();
    $pass = is_string($b['password'] ?? null) ? $b['password'] : '';
    rate_or_fail('del', (string) $u['id'], 5, 900);
    $h = q('SELECT pass_hash FROM users WHERE id = ?', [$u['id']])->fetchColumn();
    if (!is_string($h) || !password_verify($pass, $h)) { fail('Mot de passe incorrect.', 403); }
    q('DELETE FROM users WHERE id = ?', [$u['id']]); // cascade sur liens, points, salons
    api_logout();
}


/**
 * Connexion avec Google (Google Identity Services).
 * Le navigateur envoie un jeton (ID token) ; on le fait vérifier par Google puis on contrôle
 * l'audience (notre client ID), l'émetteur et l'expiration. On ne fusionne jamais avec un compte
 * existant à partir de l'e-mail (évite le détournement de compte par pré-inscription).
 */
function api_google(): never
{
    $cid = (string) config('google_client_id', '');
    if ($cid === '' || !function_exists('curl_init')) { fail('Connexion Google non configurée.', 503); }
    rate_or_fail('google-ip', client_ip(), 30, 600);
    $b = body();
    $tok = is_string($b['credential'] ?? null) ? $b['credential'] : '';
    if (!preg_match('/^[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+$/', $tok) || strlen($tok) > 4096) { fail('Jeton Google invalide.', 401); }

    $ch = curl_init('https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode($tok));
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_SSL_VERIFYPEER => true, CURLOPT_SSL_VERIFYHOST => 2, CURLOPT_PROTOCOLS => CURLPROTO_HTTPS]);
    $res = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    $t = is_string($res) ? json_decode($res, true) : null;
    if ($code !== 200 || !is_array($t)) { fail('Jeton Google refusé.', 401); }
    $sub = (string) ($t['sub'] ?? '');
    if (!hash_equals($cid, (string) ($t['aud'] ?? '')) || !in_array($t['iss'] ?? '', ['accounts.google.com', 'https://accounts.google.com'], true)
        || (int) ($t['exp'] ?? 0) < time() || !preg_match('/^\d{5,40}$/', $sub)) { fail('Jeton Google refusé.', 401); }

    $row = q('SELECT id, banned FROM users WHERE google_sub = ?', [$sub])->fetch();
    if ($row) {
        if ((int) $row['banned'] === 1) { fail('Compte suspendu.', 403); }
        $id = (int) $row['id'];
        q('UPDATE users SET last_seen = ? WHERE id = ?', [now_sql(), $id]);
    } else {
        rate_or_fail('reg-ip', client_ip(), 5, 3600);
        $base = (string) ($t['given_name'] ?? $t['name'] ?? 'Joueur');
        $base = preg_replace('/[^\p{L}\p{N}]+/u', '', $base) ?? '';
        $base = mb_substr($base, 0, 10);
        if (mb_strlen($base) < 3) { $base = 'Joueur'; }
        $lcw = (array) config('blocked_words', ['admin', 'moderat', 'incognito', 'support']);
        $pseudo = null;
        for ($i = 0; $i < 20 && $pseudo === null; $i++) {
            $cand = $base . random_int(100, 9999);
            $lc = mb_strtolower($cand);
            $bad = false;
            foreach ($lcw as $w) { if ($w !== '' && str_contains($lc, $w)) { $bad = true; } }
            if (!$bad && !q('SELECT 1 FROM users WHERE pseudo_lc = ?', [$lc])->fetch()) { $pseudo = $cand; }
        }
        if ($pseudo === null) { fail('Réessaie dans un instant.', 503); }
        $email = (!empty($t['email']) && ($t['email_verified'] ?? '') !== 'false' && $t['email_verified'] !== false && strlen((string) $t['email']) <= 190) ? (string) $t['email'] : null;
        $elc = $email ? mb_strtolower($email) : null;
        if ($elc && q('SELECT 1 FROM users WHERE email_lc = ?', [$elc])->fetch()) { $email = null; $elc = null; }
        try {
            q('INSERT INTO users (pseudo, pseudo_lc, email, email_lc, pass_hash, avatar, google_sub, created_at, last_seen) VALUES (?,?,?,?,?,?,?,?,?)',
                [$pseudo, mb_strtolower($pseudo), $email, $elc, password_hash(bin2hex(random_bytes(32)), PASSWORD_DEFAULT), random_int(0, 7), $sub, now_sql(), now_sql()]);
        } catch (PDOException) { fail('Réessaie dans un instant.', 503); }
        $id = (int) db()->lastInsertId();
    }
    set_session_user($id);
    $_SESSION['admin'] = admin_email_ok($t); // e-mail confirmé par Google à CETTE connexion (pas l'e-mail stocké en base)
    $u = q('SELECT id, pseudo, email, avatar, bio, xp, plus_until, created_at, banned FROM users WHERE id = ?', [$id])->fetch();
    out(['ok' => true, 'new_account' => !$row, 'csrf' => csrf_token(), 'user' => public_user($u, true) + ['links' => user_links($id)]]);
}


function api_pseudo(): never
{
    $u = require_user();
    rate_or_fail('pseudo', (string) $u['id'], 6, 3600);
    $b = body();
    $pseudo = clean_pseudo($b['pseudo'] ?? null);
    $lc = mb_strtolower($pseudo);
    $row = q('SELECT google_sub, pseudo_changed_at, pseudo_changes, created_at FROM users WHERE id = ?', [$u['id']])->fetch();
    $last = (int) ($row['pseudo_changed_at'] ?? 0);
    // Choix initial après une inscription Google : gratuit, pendant l'heure qui suit la création, et ne lance pas le délai.
    $initial = !empty($b['first']) && !empty($row['google_sub']) && $last === 0
        && (time() - (int) strtotime($row['created_at'] . ' UTC')) < 3600;
    $wait = 7 * 86400;
    $done = (int) ($row['pseudo_changes'] ?? 0);
    if (!$initial && $done >= 3 && !is_plus($u)) { fail('Tu as utilisé tes 3 changements de pseudo gratuits. Avec Incognito+, tu peux en changer quand tu veux (1 fois tous les 7 jours).', 403); }
    if (!$initial && $last > 0 && time() - $last < $wait) {
        $left = (int) ceil(($wait - (time() - $last)) / 86400);
        fail('Tu pourras changer ton pseudo dans ' . $left . ' jour' . ($left > 1 ? 's' : '') . '.', 429);
    }
    $other = q('SELECT id FROM users WHERE pseudo_lc = ?', [$lc])->fetch();
    if ($other && (int) $other['id'] !== (int) $u['id']) { fail('Ce pseudo est déjà pris.', 409); }
    $stamp = $initial ? ($last ?: null) : time();
    try { q('UPDATE users SET pseudo = ?, pseudo_lc = ?, pseudo_changed_at = ?, pseudo_changes = ? WHERE id = ?', [$pseudo, $lc, $stamp, $initial ? $done : $done + 1, $u['id']]); }
    catch (PDOException) { fail('Ce pseudo est déjà pris.', 409); }
    out(['ok' => true, 'pseudo' => $pseudo, 'next_change' => $initial ? null : $stamp + $wait, 'changes_left' => is_plus($u) ? null : max(0, 3 - ($initial ? $done : $done + 1))]);
}


/* ---------- Administration ---------- */

/** E-mails autorisés : liste par défaut + 'admin_emails' de la configuration (hors dépôt). */
function admin_emails(): array
{
    $list = array_merge(['cratoz9184@gmail.com'], (array) config('admin_emails', []));
    return array_values(array_unique(array_filter(array_map(static fn ($e): string => mb_strtolower(trim((string) $e)), $list))));
}

/** Vrai seulement si Google a confirmé cet e-mail dans le jeton qui vient d'être vérifié. */
function admin_email_ok(array $t): bool
{
    $verified = ($t['email_verified'] ?? false) === true || ($t['email_verified'] ?? '') === 'true';
    $email = mb_strtolower(trim((string) ($t['email'] ?? '')));
    return $verified && $email !== '' && in_array($email, admin_emails(), true);
}

function api_admin_stats(): never
{
    require_admin();
    $now = time();
    $t = static fn (int $sec): string => gmdate('Y-m-d H:i:s', $now - $sec);
    $n = static fn (string $sql, array $p = []): int => (int) q($sql, $p)->fetchColumn();
    $today = gmdate('Y-m-d') . ' 00:00:00';
    $month = gmdate('Y-m') . '-01 00:00:00';

    $rooms = q('SELECT COUNT(*) AS c, COALESCE(SUM(players),0) AS p FROM rooms WHERE updated_at >= ?', [$t(120)])->fetch();
    $games7 = $n('SELECT COUNT(*) FROM game_results WHERE created_at >= ?', [$t(7 * 86400)]);

    // courbes : 14 derniers jours (jours UTC, comblés à 0)
    $series = static function (string $sql) use ($now): array {
        $from = gmdate('Y-m-d', $now - 13 * 86400) . ' 00:00:00';
        $map = [];
        foreach (q($sql, [$from])->fetchAll() as $r) { $map[(string) $r['d']] = (int) $r['c']; }
        $out = [];
        for ($i = 13; $i >= 0; $i--) { $d = gmdate('Y-m-d', $now - $i * 86400); $out[] = ['d' => $d, 'c' => $map[$d] ?? 0]; }
        return $out;
    };
    $day = static fn (string $col): string => str_starts_with((string) config('db_dsn', ''), 'sqlite:') ? "substr($col,1,10)" : "DATE($col)";
    $signups = $series('SELECT ' . $day('created_at') . ' AS d, COUNT(*) AS c FROM users WHERE created_at >= ? GROUP BY d');
    $games = $series('SELECT ' . $day('created_at') . ' AS d, COUNT(*) AS c FROM game_results WHERE created_at >= ? GROUP BY d');

    $roles = [];
    foreach (q('SELECT role, COUNT(*) AS c, COALESCE(SUM(won),0) AS w FROM game_results GROUP BY role')->fetchAll() as $r) {
        $roles[$r['role']] = ['games' => (int) $r['c'], 'wins' => (int) $r['w']];
    }
    $top = [];
    foreach (q('SELECT u.pseudo, m.points, m.games, m.wins FROM monthly_points m JOIN users u ON u.id = m.user_id WHERE m.ym = ? ORDER BY m.points DESC LIMIT 5', [ym()])->fetchAll() as $r) {
        $top[] = ['pseudo' => $r['pseudo'], 'points' => (int) $r['points'], 'games' => (int) $r['games'], 'wins' => (int) $r['wins']];
    }
    $recent = [];
    foreach (q('SELECT pseudo, google_sub, created_at FROM users ORDER BY id DESC LIMIT 5')->fetchAll() as $r) {
        $recent[] = ['pseudo' => $r['pseudo'], 'google' => $r['google_sub'] !== null, 'created_at' => $r['created_at']];
    }
    $total = $n('SELECT COUNT(*) FROM users');
    $plus = $n('SELECT COUNT(*) FROM users WHERE plus_until > ?', [now_sql()]);

    out(['ok' => true, 'now' => now_sql(), 'stats' => [
        'online_now' => $n('SELECT COUNT(*) FROM users WHERE last_seen >= ?', [$t(300)]),
        'online_15m' => $n('SELECT COUNT(*) FROM users WHERE last_seen >= ?', [$t(900)]),
        'rooms_open' => (int) $rooms['c'],
        'players_in_rooms' => (int) $rooms['p'],
        'active_24h' => $n('SELECT COUNT(*) FROM users WHERE last_seen >= ?', [$t(86400)]),
        'active_7d' => $n('SELECT COUNT(*) FROM users WHERE last_seen >= ?', [$t(7 * 86400)]),
        'active_30d' => $n('SELECT COUNT(*) FROM users WHERE last_seen >= ?', [$t(30 * 86400)]),
        'users' => $total,
        'new_today' => $n('SELECT COUNT(*) FROM users WHERE created_at >= ?', [$today]),
        'new_7d' => $n('SELECT COUNT(*) FROM users WHERE created_at >= ?', [$t(7 * 86400)]),
        'new_30d' => $n('SELECT COUNT(*) FROM users WHERE created_at >= ?', [$t(30 * 86400)]),
        'google_users' => $n('SELECT COUNT(*) FROM users WHERE google_sub IS NOT NULL'),
        'with_email' => $n('SELECT COUNT(*) FROM users WHERE email IS NOT NULL'),
        'plus' => $plus,
        'plus_rate' => $total > 0 ? round($plus * 100 / $total, 1) : 0,
        'banned' => $n('SELECT COUNT(*) FROM users WHERE banned = 1'),
        'games_today' => $n('SELECT COUNT(*) FROM game_results WHERE created_at >= ?', [$today]),
        'games_7d' => $games7,
        'games_month' => $n('SELECT COUNT(*) FROM game_results WHERE created_at >= ?', [$month]),
        'games_total' => $n('SELECT COUNT(*) FROM game_results'),
        'players_playing_7d' => $n('SELECT COUNT(DISTINCT user_id) FROM game_results WHERE created_at >= ?', [$t(7 * 86400)]),
        'xp_total' => $n('SELECT COALESCE(SUM(xp),0) FROM users'),
        'avg_xp' => $total > 0 ? round((float) q('SELECT AVG(xp) FROM users')->fetchColumn(), 1) : 0,
    ], 'roles' => $roles, 'signups' => $signups, 'games_series' => $games, 'top_month' => $top, 'recent' => $recent]);
}

function api_admin_users(): never
{
    require_admin();
    $term = trim((string) ($_GET['q'] ?? ''));
    $page = max(0, min(10000, (int) ($_GET['page'] ?? 0)));
    $per = 25;
    $where = '';
    $p = [];
    if ($term !== '') {
        $like = '%' . str_replace(['!', '%', '_'], ['!!', '!%', '!_'], mb_strtolower(mb_substr($term, 0, 60))) . '%';
        $where = " WHERE pseudo_lc LIKE ? ESCAPE '!' OR email_lc LIKE ? ESCAPE '!'";
        $p = [$like, $like];
    }
    $total = (int) q('SELECT COUNT(*) FROM users' . $where, $p)->fetchColumn();
    $rows = q('SELECT id, pseudo, email, google_sub, xp, plus_until, banned, created_at, last_seen FROM users' . $where . ' ORDER BY id DESC LIMIT ' . $per . ' OFFSET ' . ($page * $per), $p)->fetchAll();
    $users = [];
    foreach ($rows as $r) {
        $users[] = [
            'id' => (int) $r['id'], 'pseudo' => $r['pseudo'], 'email' => $r['email'], 'google' => $r['google_sub'] !== null,
            'level' => level_for((int) $r['xp']), 'xp' => (int) $r['xp'], 'plus' => is_plus($r), 'plus_until' => $r['plus_until'],
            'banned' => (int) $r['banned'] === 1, 'created_at' => $r['created_at'], 'last_seen' => $r['last_seen'],
        ];
    }
    out(['ok' => true, 'total' => $total, 'page' => $page, 'per' => $per, 'users' => $users]);
}

function api_admin_ban(): never
{
    $me = require_admin();
    $b = body();
    $id = (int) ($b['id'] ?? 0);
    $ban = !empty($b['banned']);
    if ($id <= 0) { fail('Joueur invalide.', 400); }
    if ($id === (int) $me['id']) { fail('Tu ne peux pas te suspendre toi-même.', 400); }
    $row = q('SELECT id, pseudo FROM users WHERE id = ?', [$id])->fetch();
    if (!$row) { fail('Joueur introuvable.', 404); }
    q('UPDATE users SET banned = ? WHERE id = ?', [$ban ? 1 : 0, $id]);
    if ($ban) { q('DELETE FROM rooms WHERE user_id = ?', [$id]); }
    error_log('ADMIN ' . $me['id'] . ($ban ? ' suspend ' : ' réactive ') . $id);
    out(['ok' => true]);
}

/** Offre (days = 30) ou retire (days = 0) Incognito+ à la main. */
function api_admin_plus(): never
{
    $me = require_admin();
    $b = body();
    $id = (int) ($b['id'] ?? 0);
    $days = (int) ($b['days'] ?? 0);
    if ($id <= 0 || !in_array($days, [0, 30], true)) { fail('Demande invalide.', 400); }
    $row = q('SELECT plus_until FROM users WHERE id = ?', [$id])->fetch();
    if (!$row) { fail('Joueur introuvable.', 404); }
    if ($days === 0) {
        q('UPDATE users SET plus_until = NULL WHERE id = ?', [$id]);
    } else {
        $from = max(time(), !empty($row['plus_until']) ? (int) strtotime($row['plus_until'] . ' UTC') : 0);
        q('UPDATE users SET plus_until = ? WHERE id = ?', [gmdate('Y-m-d H:i:s', $from + $days * 86400), $id]);
    }
    error_log('ADMIN ' . $me['id'] . ' plus ' . $days . ' pour ' . $id);
    out(['ok' => true]);
}
