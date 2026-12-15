<?php
declare(strict_types=1);

/* Page d'accueil « vitrine » : présente le jeu, puis envoie vers /jouer. */

function home_icon(string $name): string
{
    $p = [
        'mic' => '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
        'phone' => '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
        'bot' => '<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 3v4M9 13h.01M15 13h.01M9.5 16.5h5"/>',
        'shield' => '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    ];
    return '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . ($p[$name] ?? '') . '</svg>';
}

function page_home(): never
{
    $faq = [
        ['Combien de joueurs faut-il pour jouer à Undercover ?', 'Il faut au minimum 3 joueurs. Le jeu fonctionne très bien de 4 à 12 joueurs, avec 1 à 3 undercover et éventuellement un Mr. White.'],
        ['Incognito est-il vraiment gratuit ?', 'Oui. Les trois rôles (Civil, Undercover et Mr. White), le vocal et tous les modes de jeu sont gratuits. Incognito+ est facultatif et ne vend que du confort et de l’identité.'],
        ['Faut-il créer un compte pour jouer ?', 'Non pour jouer en solo ou sur un seul téléphone. Un compte gratuit est demandé pour jouer en ligne : il protège les salons et garde ton niveau.'],
        ['Peut-on jouer en vocal ?', 'Oui. Le salon en ligne propose un vocal intégré directement dans le navigateur, sans application à installer.'],
        ['Comment jouer à plusieurs avec un seul téléphone ?', 'Chacun découvre son mot en secret à tour de rôle, puis on se parle à voix haute et on vote ensemble sur le même écran.'],
    ];
    $rows = leaderboard_rows('month', 3);
    $pods = '';
    foreach ($rows as $r) {
        $pods .= '<li class="h-pod"><img class="av" src="/av/a' . ((int) $r['avatar'] % 16) . '.webp" alt="" width="48" height="48" loading="lazy"><span class="n">' . h($r['pseudo']) . '</span><span class="p">' . (int) $r['points'] . ' pts</span></li>';
    }
    $rank = $pods !== ''
        ? '<ol class="h-podium">' . $pods . '</ol>'
        : '<div class="h-empty"><strong>Le trône est vide.</strong><span>Gagne des parties en ligne pour devenir le premier joueur du mois.</span></div>';

    $pairs = [['Croissant', 'Pain au chocolat'], ['Plage', 'Piscine'], ['Chat', 'Chien'], ['Pizza', 'Burger'], ['Guitare', 'Piano'], ['Vélo', 'Trottinette'], ['Café', 'Thé'], ['Cinéma', 'Théâtre'], ['Loup', 'Renard'], ['Football', 'Rugby']];
    $chips = '';
    foreach ($pairs as [$a, $b]) { $chips .= '<span class="h-chip"><b>' . h($a) . '</b><i>vs</i><em>' . h($b) . '</em></span>'; }

    $posts = '';
    foreach (array_slice(blog_articles(), 0, 3, true) as $slug => $a) { $posts .= blog_card($slug, $a); }

    ob_start(); ?>
<section class="h-hero" id="top">
  <div class="h-hero-t">
    <span class="kicker h-in d0">Gratuit · Sans installation</span>
    <h1 class="h-h1"><span class="h-ln h-in d1">Undercover en ligne&nbsp;:</span><span class="h-ln h-in d2 lime">démasque l’infiltré.</span></h1>
    <p class="h-sub h-in d3">Même mot pour tous. <strong>Sauf un.</strong> Joue avec tes amis en vocal ou sur un seul téléphone, avec les rôles Civil, Undercover et Mr. White.</p>
    <div class="h-cta h-in d4">
      <a class="btn h-play" href="/jouer"><span>Jouer maintenant</span></a>
      <a class="btn alt" href="/undercover-un-seul-telephone">Un seul téléphone</a>
    </div>
    <button type="button" class="h-install h-in d5" data-install><?= home_icon('phone') ?>Ajouter à l’écran d’accueil</button>
    <ul class="h-trust h-in d5" aria-label="Points forts">
      <li><?= home_icon('mic') ?>Vocal intégré</li>
      <li><?= home_icon('shield') ?>100 % gratuit</li>
      <li><?= home_icon('phone') ?>3 à 12 joueurs</li>
    </ul>
  </div>
  <div class="h-stage" aria-hidden="true">
    <div class="h-glow"></div>
    <div class="h-faces"><?= faces_svg() ?></div>
    <div class="h-card h-card-a"><small>Civil</small><b>Croissant</b></div>
    <div class="h-card h-card-b"><small>Undercover</small><b>Pain au chocolat</b></div>
    <div class="h-bub h-b1">C’est jaune</div>
    <div class="h-bub h-b2">On en mange le matin</div>
    <div class="h-bub h-b3">Ça se partage…</div>
    <img class="h-orb h-o1" src="/av/a3.webp" alt="" width="56" height="56">
    <img class="h-orb h-o2" src="/av/a7.webp" alt="" width="56" height="56">
    <img class="h-orb h-o3" src="/av/a12.webp" alt="" width="56" height="56">
  </div>
</section>

<div class="h-marquee" aria-hidden="true"><div class="h-track"><?= $chips . $chips ?></div></div>

<section class="h-sec" id="comment">
  <h2 class="h-h2 rv">Une partie en 4 temps</h2>
  <ol class="h-steps">
    <li class="rv"><b>Ton mot secret</b><span>Chacun découvre son mot en cachette. Les civils ont le même, l’undercover un voisin, Mr. White rien du tout.</span></li>
    <li class="rv"><b>Les indices</b><span>À tour de rôle, un indice qui décrit ton mot sans le dire. Trop précis, on te repère. Trop vague aussi.</span></li>
    <li class="rv"><b>Le vote</b><span>On débat, on s’accuse, on vote. Le plus soupçonné est éliminé et son rôle est révélé.</span></li>
    <li class="rv"><b>Le verdict</b><span>Les civils démasquent tout le monde, ou les infiltrés prennent le contrôle. Mr. White peut encore tout renverser.</span></li>
  </ol>
</section>

<section class="h-sec" id="roles">
  <h2 class="h-h2 rv">Trois rôles, tous gratuits</h2>
  <div class="h-roles">
    <article class="h-role civ rv"><span class="h-face">:)</span><h3>Civil</h3><p>Il connaît le mot commun. Il doit trouver les infiltrés sans trahir son mot.</p></article>
    <article class="h-role und rv"><span class="h-face">;)</span><h3>Undercover</h3><p>Il a un mot voisin. À lui de comprendre qu’il est différent et de se fondre dans la masse.</p></article>
    <article class="h-role whi rv"><span class="h-face">?</span><h3>Mr. White</h3><p>Aucun mot. Il bluffe, écoute et, s’il est éliminé, tente de deviner le mot des civils.</p></article>
  </div>
</section>

<section class="h-sec" id="modes">
  <h2 class="h-h2 rv">Joue comme tu veux</h2>
  <div class="h-modes">
    <a class="h-mode rv" href="/undercover-en-ligne-vocal"><span class="ic"><?= home_icon('mic') ?></span><h3>En ligne, en vocal</h3><p>Crée un salon, partage le code à 4 lettres et parle directement dans le navigateur.</p><span class="more">En savoir plus →</span></a>
    <a class="h-mode rv" href="/undercover-un-seul-telephone"><span class="ic"><?= home_icon('phone') ?></span><h3>Un seul téléphone</h3><p>Pas de compte, rien à installer : le téléphone passe de main en main, on se parle à voix haute.</p><span class="more">En savoir plus →</span></a>
    <a class="h-mode rv" href="/jouer"><span class="ic"><?= home_icon('bot') ?></span><h3>Entraînement solo</h3><p>Teste le jeu seul avec 3 bots avant de lancer ta première vraie partie.</p><span class="more">Essayer →</span></a>
  </div>
</section>

<section class="h-stats rv" aria-label="Incognito en chiffres">
  <div><b data-count="3">3</b><span>rôles gratuits</span></div>
  <div><b data-count="12">12</b><span>joueurs max</span></div>
  <div><b data-count="60" data-plus="1">60+</b><span>paires de mots</span></div>
  <div><b data-count="0">0</b><span>installation</span></div>
</section>

<section class="h-sec" id="classement">
  <h2 class="h-h2 rv">Deviens joueur du mois</h2>
  <p class="h-p rv">Chaque mois, le meilleur joueur gagne sa page : photo, phrase et liens de ses réseaux, mis en avant sur le site.</p>
  <div class="h-rank rv"><?= $rank ?></div>
  <p class="rv"><a class="btn alt" href="/classement">Voir le classement</a> <a class="btn alt" href="/joueur-du-mois">Joueur du mois</a></p>
</section>

<?php if ($posts): ?>
<section class="h-sec" id="blog">
  <h2 class="h-h2 rv">Conseils pour mieux jouer</h2>
  <div class="grid rv"><?= $posts ?></div>
  <p class="rv"><a class="btn alt" href="/blog">Tous les articles</a></p>
</section>
<?php endif; ?>

<section class="h-sec" id="faq">
  <h2 class="h-h2 rv">Questions fréquentes</h2>
  <div class="rv"><?php foreach ($faq as [$q, $a]): ?><details><summary><?= h($q) ?></summary><p><?= h($a) ?></p></details><?php endforeach; ?></div>
</section>
<?php
    $body = (string) ob_get_clean();

    render_page([
        'title' => 'Undercover en ligne gratuit avec vocal | Incognito',
        'desc' => 'Joue à Undercover en ligne gratuitement : salons vocaux, mode un seul téléphone, rôles Civil, Undercover et Mr. White. Sans installation, entre amis.',
        'path' => '/', 'custom_hero' => true, 'body_class' => 'home',
        'extra_css' => ['/assets/home.css?v=1'], 'head_js' => ['/assets/home-head.js'], 'extra_js' => ['/assets/home.js'],
        'body' => $body,
        'jsonld' => [
            faq_ld($faq),
            ['@context' => 'https://schema.org', '@type' => 'WebSite', 'name' => 'Incognito', 'url' => abs_url('/'), 'inLanguage' => 'fr'],
            ['@context' => 'https://schema.org', '@type' => 'WebApplication', 'name' => 'Incognito', 'url' => abs_url('/jouer'), 'applicationCategory' => 'GameApplication', 'operatingSystem' => 'Tous (navigateur web)', 'inLanguage' => 'fr',
                'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'EUR'], 'description' => 'Jeu de déduction Undercover en ligne avec vocal, Mr. White et mode un seul téléphone.'],
        ],
    ]);
}
