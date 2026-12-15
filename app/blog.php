<?php
declare(strict_types=1);

/* Blog Incognito : articles éditoriaux (SEO) rendus côté serveur, comme les autres pages de contenu.
 * Pour ajouter un article : une entrée de plus dans blog_articles() (la clé = l'adresse /blog/<clé>). */

function blog_date_fr(string $iso): string
{
    $mois = ['01' => 'janvier', '02' => 'février', '03' => 'mars', '04' => 'avril', '05' => 'mai', '06' => 'juin', '07' => 'juillet', '08' => 'août', '09' => 'septembre', '10' => 'octobre', '11' => 'novembre', '12' => 'décembre'];
    [$y, $m, $d] = explode('-', $iso);
    return ((int) $d === 1 ? '1er' : (string) (int) $d) . ' ' . ($mois[$m] ?? $m) . ' ' . $y;
}

/**
 * Articles : un fichier par article dans app/blog/<slug>.php qui retourne un tableau.
 * Champs : title (titre complet de la page, 60 caractères max), h1, crumb, desc (140-160), date (AAAA-MM-JJ),
 * updated (facultatif), read (minutes), excerpt (facultatif, sinon desc), faq ([[question, réponse], …]), body (HTML).
 * Un article daté dans le futur n'apparaît pas encore (publication programmée). Tri : du plus récent au plus ancien.
 */
function blog_articles(): array
{
    static $cache = null;
    if ($cache !== null) { return $cache; }
    $today = gmdate('Y-m-d');
    $all = [];
    foreach (glob(__DIR__ . '/blog/*.php') ?: [] as $file) {
        $slug = basename($file, '.php');
        if (!preg_match('/^[a-z0-9]+(-[a-z0-9]+)*$/', $slug)) { continue; }
        $a = require $file;
        if (!is_array($a) || empty($a['title']) || empty($a['body']) || empty($a['desc']) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($a['date'] ?? ''))) { continue; }
        if ($a['date'] > $today) { continue; }
        $a['slug'] = $slug;
        $a['h1'] = (string) ($a['h1'] ?? $a['title']);
        $a['crumb'] = (string) ($a['crumb'] ?? $a['h1']);
        $a['minutes'] = max(1, (int) ($a['read'] ?? $a['minutes'] ?? 5));
        $a['excerpt'] = (string) ($a['excerpt'] ?? $a['desc']);
        $a['faq'] = (array) ($a['faq'] ?? []);
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($a['updated'] ?? ''))) { $a['updated'] = null; }
        $all[$slug] = $a;
    }
    uasort($all, static fn (array $x, array $y): int => strcmp($y['date'], $x['date']) ?: strcmp($x['slug'], $y['slug']));
    return $cache = $all;
}

/** Titre de la page : le titre de l'article, avec la marque ajoutée seulement s'il reste de la place. */
function blog_page_title(array $a): string
{
    $t = (string) $a['title'];
    if (stripos($t, 'Incognito') === false && mb_strlen($t) + 12 <= 62) { $t .= ' | Incognito'; }
    return $t;
}

function blog_card(string $slug, array $a): string
{
    return '<div class="card"><p class="post-meta">' . h(blog_date_fr($a['date'])) . ' · ' . (int) $a['minutes'] . ' min de lecture</p>'
        . '<h3><a href="/blog/' . h($slug) . '">' . h($a['h1']) . '</a></h3>'
        . '<p>' . h($a['excerpt']) . '</p>'
        . '<p><a href="/blog/' . h($slug) . '">Lire l’article</a></p></div>';
}

function page_blog(): never
{
    $cards = '';
    $items = [];
    $i = 0;
    foreach (blog_articles() as $slug => $a) {
        $cards .= blog_card($slug, $a);
        $items[] = ['@type' => 'ListItem', 'position' => ++$i, 'url' => abs_url('/blog/' . $slug), 'name' => $a['h1']];
    }
    render_page([
        'title' => 'Blog Undercover : conseils, mots et règles | Incognito',
        'desc' => 'Le blog d’Incognito : conseils pour gagner à Undercover, idées de mots, variantes et façons de jouer en ligne, en vocal ou sur un seul téléphone.',
        'path' => '/blog', 'h1' => 'Le blog Undercover', 'crumb' => 'Blog',
        'body' => '<p class="lead">Conseils, stratégies et idées pour devenir le meilleur joueur d’Undercover de votre bande.</p><div class="grid">' . $cards . '</div>'
            . '<p><a class="btn" href="/jouer">Jouer maintenant</a> <a class="btn alt" href="/comment-jouer-undercover">Comment jouer</a></p>',
        'jsonld' => [['@context' => 'https://schema.org', '@type' => 'Blog', 'name' => 'Blog Incognito', 'url' => abs_url('/blog'), 'inLanguage' => 'fr-FR', 'blogPost' => array_map(
            static fn (array $it): array => ['@type' => 'BlogPosting', 'headline' => $it['name'], 'url' => $it['url']],
            $items
        )]],
    ]);
}

/** Affiche l'article ; retourne sans rien afficher si l'adresse est inconnue (la page 404 prend alors le relais). */
function page_blog_article(string $slug): void
{
    $all = blog_articles();
    if (!isset($all[$slug])) { return; }
    $a = $all[$slug];
    $faq = $a['faq'] ?? [];

    $keys = array_keys($all);
    $pos = (int) array_search($slug, $keys, true);
    $related = '';
    foreach ([1, 2] as $step) {
        $k = $keys[($pos + $step) % count($keys)];
        $related .= blog_card($k, $all[$k]);
    }

    $url = abs_url('/blog/' . $slug);
    $post = [
        '@context' => 'https://schema.org', '@type' => 'BlogPosting',
        'headline' => $a['h1'], 'description' => $a['desc'], 'inLanguage' => 'fr-FR',
        'datePublished' => $a['date'], 'dateModified' => $a['updated'] ?? $a['date'],
        'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $url],
        'image' => abs_url('/og.png'),
        'author' => ['@type' => 'Organization', 'name' => site_name(), 'url' => abs_url('/')],
        'publisher' => ['@type' => 'Organization', 'name' => site_name(), 'logo' => ['@type' => 'ImageObject', 'url' => abs_url('/icon.png')]],
    ];
    $body = '<p class="post-meta">Publié le ' . h(blog_date_fr($a['date'])) . ($a['updated'] ? ' · mis à jour le ' . h(blog_date_fr($a['updated'])) : '') . ' · ' . (int) $a['minutes'] . ' min de lecture</p>'
        . $a['body']
        . ($faq ? faq_html($faq) : '')
        . '<h2>À lire aussi</h2><div class="grid">' . $related . '</div>'
        . '<p><a href="/blog">← Tous les articles du blog</a></p>';

    render_page([
        'title' => blog_page_title($a), 'desc' => $a['desc'], 'path' => '/blog/' . $slug,
        'h1' => $a['h1'], 'crumb' => $a['crumb'], 'og_type' => 'article',
        'published' => $a['date'], 'modified' => $a['updated'] ?? $a['date'],
        'crumbs' => [['Blog', '/blog'], [$a['crumb'], '/blog/' . $slug]],
        'body' => $body,
        'jsonld' => array_merge([$post], $faq ? [faq_ld($faq)] : []),
    ]);
}

/** Flux RSS du blog (/blog/feed.xml) : les 20 derniers articles. */
function page_blog_feed(): never
{
    security_headers();
    header('Content-Type: application/rss+xml; charset=utf-8');
    header('Cache-Control: public, max-age=3600');
    $all = array_slice(blog_articles(), 0, 20, true);
    $first = $all ? reset($all) : null;
    $last = $first ? gmdate(DATE_RSS, strtotime(($first['updated'] ?? $first['date']) . ' 08:00:00 UTC')) : gmdate(DATE_RSS);
    echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>';
    echo '<title>Blog Incognito</title><link>' . h(abs_url('/blog')) . '</link><description>Conseils, stratégies et idées pour jouer à Undercover.</description><language>fr-FR</language>';
    echo '<atom:link href="' . h(abs_url('/blog/feed.xml')) . '" rel="self" type="application/rss+xml"/><lastBuildDate>' . $last . '</lastBuildDate>';
    foreach ($all as $slug => $a) {
        $u = abs_url('/blog/' . $slug);
        echo '<item><title>' . h($a['h1']) . '</title><link>' . h($u) . '</link><guid isPermaLink="true">' . h($u) . '</guid><pubDate>' . gmdate(DATE_RSS, strtotime($a['date'] . ' 08:00:00 UTC')) . '</pubDate><description>' . h($a['desc']) . '</description></item>';
    }
    echo '</channel></rss>';
    exit;
}
