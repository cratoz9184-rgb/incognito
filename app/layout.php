<?php
declare(strict_types=1);

function h(mixed $s): string { return htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }

function faces_svg(): string
{
    return '<svg viewBox="0 0 390 300" class="faces" aria-hidden="true" focusable="false"><path class="t0" d="M52 36v14M45 43h14" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round"/><path class="t1" d="M338 24v10M333 29h10" stroke="#C8F25A" stroke-width="3" stroke-linecap="round"/><path class="t2" d="M350 250v12M344 256h12" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="190" r="4" fill="#FF6F59"/><circle cx="372" cy="160" r="3" fill="#C8F25A"/><circle cx="210" cy="14" r="3" fill="#F4F1EA"/><g class="fl2"><path d="M20 100c0-15 24-15 24 0c0 11-12 11-12 24" stroke="#FF6F59" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="32" cy="138" r="3.6" fill="#FF6F59"/></g><g class="fl1"><path d="M348 200c0-13 21-13 21 0c0 10-10 10-10 21" stroke="#C8F25A" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="359" cy="233" r="3.4" fill="#C8F25A"/></g><g class="fl2"><g transform="rotate(11 275 115)"><rect x="190" y="30" width="170" height="170" rx="46" fill="#FF6F59"/><circle class="bl" cx="255" cy="108" r="12" fill="#14121F"/><circle class="bl" cx="310" cy="102" r="12" fill="#14121F"/><path d="M246 150q30 16 66-6" stroke="#14121F" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M296 80l26-8" stroke="#14121F" stroke-width="8" stroke-linecap="round"/></g></g><g class="fl1"><g transform="rotate(-8 135 165)"><rect x="40" y="70" width="190" height="190" rx="50" fill="#C8F25A"/><circle class="bl" cx="105" cy="150" r="13" fill="#14121F"/><circle class="bl" cx="165" cy="150" r="13" fill="#14121F"/><path d="M92 196q43 30 86 0" stroke="#14121F" stroke-width="12" stroke-linecap="round" fill="none"/></g></g></svg>';
}

function site_name(): string { return 'Incognito'; }

function abs_url(string $path): string
{
    $b = base_url();
    if ($b === '') {
        $scheme = is_https() ? 'https' : 'http';
        $host = preg_replace('/[^A-Za-z0-9.\-:]/', '', (string) ($_SERVER['HTTP_HOST'] ?? 'localhost'));
        $b = $scheme . '://' . $host;
    }
    return $b . $path;
}

function nav_items(): array
{
    return [
        ['/jouer', 'Jouer'], ['/classement', 'Classement'], ['/joueur-du-mois', 'Joueur du mois'],
        ['/comment-jouer-undercover', 'Règles'], ['/blog', 'Blog'], ['/incognito-plus', 'Incognito+'], ['/compte', 'Compte'],
    ];
}

/**
 * Affiche une page complète.
 * $o : title, desc, path, h1, body (HTML de confiance), jsonld (tableau), noindex, extra_js (liste de scripts /assets/…)
 */
function render_page(array $o): never
{
    $path = (string) ($o['path'] ?? '/');
    $title = (string) $o['title'];
    $desc = (string) $o['desc'];
    $canonical = abs_url($path === '/' ? '/' : $path);
    $noindex = !empty($o['noindex']);
    $status = (int) ($o['status'] ?? 200);
    http_response_code($status);
    security_headers();
    header('Content-Type: text/html; charset=utf-8');
    $g = !empty($o['google']); // page avec le bouton « Continuer avec Google » : autorise uniquement Google Identity Services
    header("Content-Security-Policy: default-src 'self'; script-src 'self'" . ($g ? ' https://accounts.google.com/gsi/client' : '') . "; style-src 'self' https://fonts.googleapis.com" . ($g ? ' https://accounts.google.com/gsi/style' : '') . "; img-src 'self' data: https:; font-src https://fonts.gstatic.com; connect-src 'self'" . ($g ? ' https://accounts.google.com/gsi/' : '') . ($g ? '; frame-src https://accounts.google.com/gsi/' : '') . "; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'");
    if (empty($o['no_cache'])) { header('Cache-Control: public, max-age=300'); } else { header('Cache-Control: no-store'); }

    $ld = [];
    $ld[] = ['@context' => 'https://schema.org', '@type' => 'Organization', 'name' => site_name(), 'url' => abs_url('/'), 'logo' => abs_url('/icon.png')];
    $crumbs = [['Accueil', '/']];
    if (!empty($o['crumbs'])) { foreach ($o['crumbs'] as $c) { $crumbs[] = $c; } }
    elseif ($path !== '/') { $crumbs[] = [(string) ($o['crumb'] ?? $o['h1'] ?? $title), $path]; }
    $items = [];
    foreach ($crumbs as $i => $c) { $items[] = ['@type' => 'ListItem', 'position' => $i + 1, 'name' => $c[0], 'item' => abs_url($c[1])]; }
    $ld[] = ['@context' => 'https://schema.org', '@type' => 'BreadcrumbList', 'itemListElement' => $items];
    foreach ((array) ($o['jsonld'] ?? []) as $j) { $ld[] = $j; }
    ?>
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title><?= h($title) ?></title>
<meta name="description" content="<?= h($desc) ?>">
<link rel="canonical" href="<?= h($canonical) ?>">
<link rel="alternate" hreflang="fr" href="<?= h($canonical) ?>">
<link rel="alternate" type="application/rss+xml" title="Blog Incognito" href="/blog/feed.xml">
<meta name="robots" content="<?= $noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large' ?>">
<meta name="theme-color" content="#14121F">
<meta property="og:type" content="<?= h($o['og_type'] ?? 'website') ?>">
<meta property="og:site_name" content="<?= h(site_name()) ?>">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="<?= h($title) ?>">
<meta property="og:description" content="<?= h($desc) ?>">
<meta property="og:url" content="<?= h($canonical) ?>">
<meta property="og:image" content="<?= h(abs_url('/og.png')) ?>">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Incognito, le jeu Undercover en ligne">
<?php if (!empty($o['published'])): ?><meta property="article:published_time" content="<?= h($o['published']) ?>">
<meta property="article:modified_time" content="<?= h($o['modified'] ?? $o['published']) ?>">
<?php endif; ?>
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="<?= h($title) ?>">
<meta name="twitter:description" content="<?= h($desc) ?>">
<meta name="twitter:image" content="<?= h(abs_url('/og.png')) ?>">
<link rel="icon" href="/icon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Incognito">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=12">
<?php foreach ((array) ($o['extra_css'] ?? []) as $css): ?><link rel="stylesheet" href="<?= h($css) ?>">
<?php endforeach; ?>
<?php foreach ((array) ($o['head_js'] ?? []) as $js): ?><script src="<?= h($js) ?>"></script>
<?php endforeach; ?>
<?php foreach ($ld as $j): ?>
<script type="application/ld+json"><?= json_encode($j, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?></script>
<?php endforeach; ?>
</head>
<body<?= !empty($o['body_class']) ? ' class="' . h($o['body_class']) . '"' : '' ?>>
<div id="bg" aria-hidden="true"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><i class="tw tw1"></i><i class="tw tw2"></i><i class="tw tw3"></i><i class="tw tw4"></i><svg viewBox="0 0 390 300" preserveAspectRatio="none"><path d="M0 300V160h40v-40h50v70h40v-60h50v90h40V90h50v100h40v-70h50v80h30v100z" fill="#1C1639"/><path d="M0 300V220h60v-30h50v60h60v-40h60v50h60v-60h50v90z" fill="#0E0C19"/></svg></div>
<a class="skip" href="#main">Aller au contenu</a>
<header class="top">
  <a class="brand" href="/" aria-label="Incognito — accueil"><img src="/logo.webp" alt="" width="36" height="36"><span>INCOGNITO</span></a>
  <a class="btn top-cta" href="/jouer">Jouer</a>
  <button class="burger" id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
  <nav id="menu" aria-label="Navigation principale">
    <?php foreach (nav_items() as $n): if ($n[0] === '/jouer') { continue; } ?><a href="<?= h($n[0]) ?>"<?= ($n[0] === $path || ($n[0] === '/blog' && str_starts_with($path, '/blog/'))) ? ' aria-current="page"' : '' ?>><?= h($n[1]) ?></a><?php endforeach; ?>
  </nav>
</header>
<main id="main">
<?php if (!empty($o['custom_hero'])) { $o['h1'] = null; } if (!empty($o['h1'])): $plain = in_array($path, ['/mentions-legales', '/confidentialite', '/cgu', '/compte'], true) || $status !== 200; ?>
<section class="hero<?= $plain ? ' plain' : '' ?>">
<div class="hero-t">
<?php if (!$plain): ?><span class="kicker">Le jeu Undercover en ligne</span><?php endif; ?>
<h1><?= h($o['h1']) ?></h1>
</div>
<?php if (!$plain): ?><div class="hero-art"><?= faces_svg() ?></div><?php endif; ?>
</section>
<?php endif; ?>
<?= $o['body'] ?>
</main>
<footer class="foot">
  <div class="cta-band"><div><strong>Prêt à démasquer l’infiltré ?</strong><span>Gratuit, sans installation, avec vocal.</span></div><a class="btn" href="/jouer">Jouer maintenant</a></div>
  <nav aria-label="Pages utiles">
    <a href="/comment-jouer-undercover">Comment jouer</a>
    <a href="/regles-undercover">Règles</a>
    <a href="/mr-white">Mr. White</a>
    <a href="/undercover-un-seul-telephone">Un seul téléphone</a>
    <a href="/undercover-en-ligne-vocal">En ligne en vocal</a>
    <a href="/blog">Blog</a>
    <a href="/mentions-legales">Mentions légales</a>
    <a href="/confidentialite">Confidentialité</a>
    <a href="/cgu">Conditions</a>
  </nav>
  <p>© <?= gmdate('Y') ?> Incognito. Le jeu de déduction qui se joue entre amis.</p>
</footer>
<script src="/assets/nav.js" defer></script>
<script src="/assets/install.js" defer></script>
<?php foreach ((array) ($o['extra_js'] ?? []) as $js): ?><script src="<?= h($js) ?>" defer></script>
<?php endforeach; ?>
</body>
</html>
    <?php
    exit;
}
