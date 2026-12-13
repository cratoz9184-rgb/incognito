<?php
declare(strict_types=1);

/* Stripe sans bibliothèque : appels cURL + vérification de signature du webhook. */

function stripe_call(string $method, string $path, array $params = []): array
{
    $key = (string) config('stripe_secret', '');
    if ($key === '' || !function_exists('curl_init')) { fail('Paiement non configuré.', 503); }
    $ch = curl_init('https://api.stripe.com/v1/' . ltrim($path, '/'));
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_USERPWD => $key . ':',
        CURLOPT_TIMEOUT => 15,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
    ]);
    if ($method === 'POST') { curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($params)); }
    $res = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    $j = is_string($res) ? json_decode($res, true) : null;
    if (!is_array($j) || $code >= 400) { error_log('Stripe ' . $path . ' -> ' . $code . ' ' . (is_string($res) ? substr($res, 0, 300) : '')); fail('Paiement indisponible pour le moment.', 502); }
    return $j;
}

function api_checkout(): never
{
    $u = require_user();
    rate_or_fail('checkout', (string) $u['id'], 6, 3600);
    $price = (string) config('stripe_price_id', '');
    $base = base_url();
    if ($price === '' || $base === '') { fail('Paiement non configuré.', 503); }
    $params = [
        'mode' => (string) config('stripe_mode', 'subscription'),
        'line_items[0][price]' => $price,
        'line_items[0][quantity]' => 1,
        'success_url' => $base . '/compte?plus=ok',
        'cancel_url' => $base . '/incognito-plus?annule=1',
        'client_reference_id' => (string) $u['id'],
        'allow_promotion_codes' => 'true',
        'metadata[user_id]' => (string) $u['id'],
    ];
    if (!empty($u['email'])) { $params['customer_email'] = $u['email']; }
    $s = stripe_call('POST', 'checkout/sessions', $params);
    if (empty($s['url']) || !is_string($s['url']) || !str_starts_with($s['url'], 'https://checkout.stripe.com/')) { fail('Paiement indisponible.', 502); }
    out(['ok' => true, 'url' => $s['url']]);
}

function stripe_verify_signature(string $payload, string $header, string $secret, int $tolerance = 300): bool
{
    $t = null; $sigs = [];
    foreach (explode(',', $header) as $part) {
        $kv = explode('=', trim($part), 2);
        if (count($kv) !== 2) { continue; }
        if ($kv[0] === 't') { $t = (int) $kv[1]; }
        elseif ($kv[0] === 'v1') { $sigs[] = $kv[1]; }
    }
    if (!$t || !$sigs || abs(time() - $t) > $tolerance) { return false; }
    $expected = hash_hmac('sha256', $t . '.' . $payload, $secret);
    foreach ($sigs as $s) { if (hash_equals($expected, $s)) { return true; } }
    return false;
}

function stripe_webhook(): never
{
    $secret = (string) config('stripe_webhook_secret', '');
    if ($secret === '') { fail('Non configuré.', 503); }
    $payload = file_get_contents('php://input', false, null, 0, 1048577) ?: '';
    if (strlen($payload) > 1048576) { fail('Trop volumineux.', 413); }
    $sig = $_SERVER['HTTP_STRIPE_SIGNATURE'] ?? '';
    if (!is_string($sig) || !stripe_verify_signature($payload, $sig, $secret)) { fail('Signature invalide.', 400); }
    $ev = json_decode($payload, true);
    if (!is_array($ev) || empty($ev['id']) || empty($ev['type'])) { fail('Événement invalide.', 400); }

    // idempotence : un événement n'est traité qu'une fois
    try { q('INSERT INTO stripe_events (id, received_at) VALUES (?, ?)', [substr((string) $ev['id'], 0, 80), gmdate('Y-m-d H:i:s')]); }
    catch (PDOException) { out(['ok' => true, 'duplicate' => true]); }

    $obj = $ev['data']['object'] ?? [];
    switch ($ev['type']) {
        case 'checkout.session.completed':
            $uid = (int) ($obj['client_reference_id'] ?? 0);
            if ($uid > 0 && ($obj['payment_status'] ?? '') === 'paid') {
                $until = gmdate('Y-m-d H:i:s', time() + 35 * 86400);
                if (($obj['mode'] ?? '') === 'payment') { $until = gmdate('Y-m-d H:i:s', time() + 366 * 86400); }
                q('UPDATE users SET plus_until = ?, stripe_customer = ? WHERE id = ?', [$until, is_string($obj['customer'] ?? null) ? $obj['customer'] : null, $uid]);
            }
            break;
        case 'invoice.paid':
            $cust = is_string($obj['customer'] ?? null) ? $obj['customer'] : '';
            $end = (int) ($obj['lines']['data'][0]['period']['end'] ?? 0);
            if ($cust !== '' && $end > time()) {
                q('UPDATE users SET plus_until = ? WHERE stripe_customer = ?', [gmdate('Y-m-d H:i:s', $end + 2 * 86400), $cust]);
            }
            break;
        case 'charge.refunded':
        case 'charge.dispute.created':
            $cust = is_string($obj['customer'] ?? null) ? $obj['customer'] : '';
            if ($cust !== '') { q('UPDATE users SET plus_until = ? WHERE stripe_customer = ?', [gmdate('Y-m-d H:i:s', time() - 1), $cust]); }
            break;
        // customer.subscription.deleted : on laisse plus_until expirer naturellement
    }
    out(['ok' => true]);
}
