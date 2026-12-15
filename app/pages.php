<?php
declare(strict_types=1);

require_once __DIR__ . '/home.php';
require_once __DIR__ . '/blog.php';

/* Pages HTML rendues côté serveur (SEO). Le contenu éditorial est écrit ici, les données viennent de la base. */

function faq_ld(array $faq): array
{
    $e = [];
    foreach ($faq as [$q, $a]) { $e[] = ['@type' => 'Question', 'name' => $q, 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $a]]; }
    return ['@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => $e];
}

function faq_html(array $faq): string
{
    $o = '<h2>Questions fréquentes</h2>';
    foreach ($faq as [$q, $a]) { $o .= '<details><summary>' . h($q) . '</summary><p>' . h($a) . '</p></details>'; }
    return $o;
}

function content_pages(): array
{
    $faq_rules = [
        ['Combien de joueurs faut-il pour jouer à Undercover ?', 'Il faut au minimum 3 joueurs. Le jeu fonctionne très bien de 4 à 12 joueurs, avec 1 à 3 undercover et éventuellement un Mr. White.'],
        ['Peut-on jouer avec un seul téléphone ?', 'Oui. Le mode « Un seul téléphone » se joue en tournant autour de la table : chacun découvre son mot en secret, puis on se parle à voix haute et on vote ensemble.'],
        ['Faut-il payer pour avoir tous les rôles ?', 'Non. Civil, Undercover et Mr. White sont gratuits. Incognito+ ne vend que du confort et de l’identité (profil, badges, avatars).'],
        ['Peut-on jouer en vocal ?', 'Oui, le salon en ligne propose un vocal directement dans le navigateur, sans application à installer.'],
    ];
    return [
        '/comment-jouer-undercover' => [
            'title' => 'Comment jouer à Undercover : règles simples et mode vocal | Incognito',
            'desc' => 'Apprenez à jouer à Undercover en 2 minutes : rôles, déroulement d’une manche, votes et conseils pour gagner. Jouez gratuitement en ligne avec vocal.',
            'h1' => 'Comment jouer à Undercover',
            'crumb' => 'Comment jouer',
            'faq' => $faq_rules,
            'body' => '<p class="lead">Undercover est un jeu de déduction entre amis : tout le monde reçoit un mot, mais pas le même. Il faut démasquer les infiltrés sans se faire repérer.</p>
<h2>Le principe</h2>
<p>Chaque joueur reçoit un mot secret. Les civils ont tous le même mot. Les undercover ont un mot proche (par exemple « Croissant » contre « Pain au chocolat »). Mr. White, lui, ne reçoit aucun mot et doit improviser.</p>
<h2>Déroulement d’une manche</h2>
<ol><li><strong>Découverte des rôles.</strong> Chacun regarde son mot en secret, sans le montrer.</li>
<li><strong>Les indices.</strong> À tour de rôle, chaque joueur dit un indice qui décrit son mot sans le nommer.</li>
<li><strong>Le vote.</strong> Tout le monde vote pour le joueur qu’il soupçonne. Le plus voté est éliminé et son rôle est révélé.</li>
<li><strong>On continue.</strong> La partie se poursuit tant que les civils n’ont pas démasqué tous les infiltrés, ou que les infiltrés ne sont pas aussi nombreux que les civils.</li></ol>
<h2>Les trois rôles</h2>
<div class="grid"><div class="card"><h3>Civil</h3><p>Il connaît le mot commun. Il doit trouver les infiltrés sans trahir son mot.</p></div>
<div class="card"><h3>Undercover</h3><p>Il a un mot voisin. Il doit comprendre qu’il est différent et se fondre dans la masse.</p></div>
<div class="card"><h3>Mr. White</h3><p>Il n’a pas de mot. S’il est éliminé, il peut encore gagner en devinant le mot des civils.</p></div></div>
<h2>Conseils pour gagner</h2>
<ul><li>Donnez des indices ni trop précis, ni trop vagues.</li><li>Écoutez les indices qui paraissent « à côté » : c’est souvent un infiltré.</li><li>Mr. White : reprenez des mots déjà entendus pour rester discret.</li></ul>
<p><a class="btn" href="/jouer">Lancer une partie</a> <a class="btn alt" href="/undercover-un-seul-telephone">Jouer sur un seul téléphone</a></p>'
        ],
        '/regles-undercover' => [
            'title' => 'Règles d’Undercover : nombre de joueurs, rôles et conditions de victoire | Incognito',
            'desc' => 'Toutes les règles d’Undercover : nombre d’infiltrés conseillé selon le nombre de joueurs, ordre de parole, vote, égalité et conditions de victoire.',
            'h1' => 'Règles d’Undercover',
            'crumb' => 'Règles',
            'faq' => $faq_rules,
            'body' => '<h2>Nombre d’infiltrés conseillé</h2>
<table><thead><tr><th>Joueurs</th><th>Undercover</th><th>Mr. White</th></tr></thead><tbody>
<tr><td>3 à 5</td><td>1</td><td>0</td></tr><tr><td>6 à 7</td><td>1</td><td>1</td></tr>
<tr><td>8 à 9</td><td>2</td><td>1</td></tr><tr><td>10 à 12</td><td>3</td><td>1</td></tr></tbody></table>
<p>Ce sont des conseils : dans Incognito, vous choisissez librement le nombre d’infiltrés.</p>
<h2>Conditions de victoire</h2>
<ul><li><strong>Les civils gagnent</strong> quand tous les infiltrés (undercover et Mr. White) sont éliminés.</li>
<li><strong>Les infiltrés gagnent</strong> quand ils sont au moins aussi nombreux que les civils restants.</li>
<li><strong>Mr. White gagne seul</strong> s’il devine le mot des civils après son élimination.</li></ul>
<h2>Égalité au vote</h2><p>En cas d’égalité, un nouveau tour d’indices a lieu avant de revoter. Après tous les indices, le groupe peut aussi choisir de refaire un tour plutôt que de voter.</p>
<h2>Un civil éliminé</h2><p>La partie continue : un civil éliminé par erreur ne termine pas la manche tant que les infiltrés n’ont pas atteint la majorité.</p>
<p><a class="btn" href="/jouer">Jouer maintenant</a></p>'
        ],
        '/mr-white' => [
            'title' => 'Mr. White dans Undercover : comment le jouer et le démasquer | Incognito',
            'desc' => 'Mr. White n’a pas de mot : stratégie pour bluffer, deviner le mot des civils et gagner quand on est éliminé. Conseils pour le démasquer.',
            'h1' => 'Mr. White : le rôle sans mot',
            'crumb' => 'Mr. White',
            'faq' => [['Que fait Mr. White quand il est éliminé ?', 'Il a une dernière chance : deviner le mot des civils. S’il y arrive, il gagne seul.'], ['Peut-on jouer sans Mr. White ?', 'Oui, il est facultatif. Dans Incognito, vous réglez le nombre de Mr. White comme vous voulez.']],
            'body' => '<p class="lead">Mr. White ne connaît aucun mot. Son seul outil : écouter les autres et bluffer avec aplomb.</p>
<h2>Jouer Mr. White</h2><ul><li>Parlez en dernier si possible : vous aurez entendu plus d’indices.</li><li>Choisissez des indices larges qui s’adaptent à plusieurs mots.</li><li>Si vous êtes éliminé, devinez le mot en vous appuyant sur les indices entendus.</li></ul>
<h2>Démasquer Mr. White</h2><ul><li>Méfiez-vous des indices très vagues ou qui répètent ceux des autres.</li><li>Posez des questions de précision, il aura du mal à répondre.</li></ul>
<p><a class="btn" href="/jouer">Essayer le rôle</a></p>'
        ],
        '/undercover-un-seul-telephone' => [
            'title' => 'Undercover sur un seul téléphone : jouer à plusieurs sans application | Incognito',
            'desc' => 'Jouez à Undercover avec un seul téléphone : chacun découvre son mot à tour de rôle, on parle à voix haute, puis on vote ensemble. Gratuit, sans installation.',
            'h1' => 'Undercover avec un seul téléphone',
            'crumb' => 'Un seul téléphone',
            'faq' => [['Faut-il que chacun ait son téléphone ?', 'Non. Un seul appareil suffit, que l’on se passe de main en main.'], ['Comment ajouter sa photo ?', 'Sur mobile, un bouton appareil photo permet de se prendre en photo avant la partie.'], ['Et si quelqu’un oublie son mot ?', 'Un bouton « J’ai oublié mon mot » permet de le revoir.']],
            'body' => '<p class="lead">Idéal en soirée ou en voiture : un seul téléphone, aucun compte, aucune installation.</p>
<ol><li>Saisissez les prénoms et choisissez le nombre d’undercover et de Mr. White (des conseils sont proposés).</li><li>Chacun découvre son mot en secret, puis passe le téléphone.</li><li>On se parle à voix haute, sans rien taper.</li><li>Quand le groupe est prêt, on vote et on révèle le rôle de l’éliminé.</li></ol>
<p><a class="btn" href="/jouer">Lancer une partie</a></p>'
        ],
        '/undercover-en-ligne-vocal' => [
            'title' => 'Undercover en ligne avec vocal : jouer avec vos amis ou des inconnus | Incognito',
            'desc' => 'Créez un salon Undercover en ligne avec chat vocal intégré. Rejoignez un salon public ou invitez vos amis avec un code. Gratuit.',
            'h1' => 'Undercover en ligne avec vocal',
            'crumb' => 'En ligne avec vocal',
            'faq' => [['Le vocal est-il obligatoire ?', 'Non, le micro est facultatif et vous pouvez le couper à tout moment.'], ['Comment inviter mes amis ?', 'Créez un salon et partagez le code à 4 lettres.']],
            'body' => '<p class="lead">Créez un salon, partagez le code, parlez directement dans le navigateur.</p>
<ul><li>Le vocal fonctionne entre navigateurs, sans application.</li><li>Les salons publics permettent de rencontrer de nouveaux joueurs.</li><li>Le micro n’est utilisé que pendant la partie.</li></ul>
<p><a class="btn" href="/jouer">Créer un salon</a> <a class="btn alt" href="/classement">Voir le classement</a></p>'
        ],
    ];
}

function legal_pages(): array
{
    $ed = (string) config('legal_publisher', 'Danns Studio');
    $mail = (string) config('legal_email', 'contact@ledanns.fr');
    $addr = (string) config('legal_address', '28 rue Jules Michelet, 83120 Sainte-Maxime');
    $host = (string) config('legal_host', 'À compléter avec le nom et l’adresse de votre hébergeur');
    return [
        '/mentions-legales' => ['title' => 'Mentions légales | Incognito', 'desc' => 'Mentions légales du site Incognito.', 'h1' => 'Mentions légales', 'crumb' => 'Mentions légales', 'body' =>
            '<h2>Éditeur</h2><p>' . h($ed) . ', entrepreneur individuel (micro-entreprise), ' . h($addr) . '. Contact : ' . h($mail) . '.</p><p>TVA non applicable, article 293 B du CGI.</p>
<h2>Hébergement</h2><p>' . h($host) . '</p><h2>Propriété</h2><p>Le nom, le logo et les contenus d’Incognito sont protégés. Les photos et liens publiés par les joueurs restent sous leur responsabilité.</p>'],
        '/confidentialite' => ['title' => 'Politique de confidentialité | Incognito', 'desc' => 'Quelles données Incognito collecte, pourquoi, combien de temps et comment les supprimer.', 'h1' => 'Politique de confidentialité', 'crumb' => 'Confidentialité', 'body' =>
            '<p>Responsable du traitement : ' . h($ed) . ' (' . h($mail) . ').</p>
<h2>Données collectées</h2><ul><li><strong>Sans compte :</strong> aucune donnée personnelle n’est envoyée à nos serveurs pour jouer. Vos préférences restent dans votre navigateur.</li>
<li><strong>Avec un compte :</strong> pseudo, mot de passe (stocké chiffré, jamais en clair), e-mail facultatif, avatar, phrase de présentation, liens de réseaux sociaux, points et résultats de parties.</li>
<li><strong>Paiement :</strong> géré par Stripe. Nous ne voyons jamais votre numéro de carte.</li>
<li><strong>Cookie :</strong> un seul cookie de session strictement nécessaire à la connexion.</li></ul>
<h2>Vocal et caméra</h2><p>Le micro et la caméra ne sont activés qu’avec votre accord. Le vocal passe directement entre joueurs (pair-à-pair) et n’est pas enregistré. Les photos prises en mode « un seul téléphone » restent sur l’appareil.</p>
<h2>Vos droits</h2><p>Vous pouvez supprimer votre compte à tout moment depuis la page Compte, ou demander l’accès et la rectification de vos données à ' . h($mail) . '.</p>
<h2>Conservation</h2><p>Les données du compte sont conservées jusqu’à sa suppression.</p>'],
        '/cgu' => ['title' => 'Conditions d’utilisation | Incognito', 'desc' => 'Conditions générales d’utilisation et règles de bonne conduite d’Incognito.', 'h1' => 'Conditions d’utilisation', 'crumb' => 'Conditions', 'body' =>
            '<ul><li>Le jeu est gratuit. Incognito+ est un abonnement facultatif (confort et identité), sans avantage de victoire.</li>
<li>Pseudos, bios, photos et liens doivent rester respectueux : pas d’insultes, de contenus illégaux, de harcèlement ni de publicité mensongère. Nous pouvons masquer un contenu ou suspendre un compte.</li>
<li>Les résultats de parties jouées entre joueurs ne sont pas vérifiables : les points sont plafonnés et peuvent être corrigés en cas d’abus.</li>
<li>Le service est fourni « en l’état », sans garantie de disponibilité continue.</li>
<li>Résiliation de l’abonnement possible à tout moment ; droit de rétractation applicable selon la loi pour un service numérique.</li></ul>'],
    ];
}

function page_classement(): never
{
    $month = leaderboard_rows('month', 50);
    $all = leaderboard_rows('all', 50);
    $tbl = function (array $rows): string {
        if (!$rows) { return '<div class="empty"><span aria-hidden="true">🕵️</span><p>Personne n’est encore classé.<br><strong>Sois le premier !</strong></p></div>'; }
        $o = '';
        $top = array_slice($rows, 0, 3);
        if (count($top) >= 1) {
            $order = [1, 0, 2]; // 2e, 1er, 3e
            $o .= '<div class="podium">';
            foreach ($order as $i) {
                if (!isset($top[$i])) { continue; }
                $r = $top[$i];
                $o .= '<div class="pod pod' . ($i + 1) . '"><img class="av" src="/av/a' . ($r['avatar'] % 16) . '.webp" alt="" width="72" height="72" loading="lazy"><span class="medal">' . ($i + 1) . '</span><strong>' . h($r['pseudo']) . '</strong><span class="pts">' . $r['points'] . ' pts</span></div>';
            }
            $o .= '</div>';
        }
        $rest = array_slice($rows, 3);
        if ($rest) {
            $o .= '<ol class="board">';
            foreach ($rest as $r) {
                $o .= '<li><span class="rk">' . $r['rank'] . '</span><img class="av sm" src="/av/a' . ($r['avatar'] % 16) . '.webp" alt="" width="40" height="40" loading="lazy"><span class="nm">' . h($r['pseudo']) . ($r['plus'] ? ' <span class="pill plus">+</span>' : '') . '</span><span class="lv">Niv. ' . $r['level'] . '</span><span class="pts">' . $r['points'] . ' pts</span></li>';
            }
            $o .= '</ol>';
        }
        return $o;
    };
    $mois = ['01' => 'janvier', '02' => 'février', '03' => 'mars', '04' => 'avril', '05' => 'mai', '06' => 'juin', '07' => 'juillet', '08' => 'août', '09' => 'septembre', '10' => 'octobre', '11' => 'novembre', '12' => 'décembre'][gmdate('m')];
    render_page([
        'title' => 'Classement Undercover : meilleurs joueurs du mois | Incognito',
        'desc' => 'Le classement Incognito : les meilleurs joueurs d’Undercover du mois et de tous les temps. Gagnez des parties pour devenir joueur du mois.',
        'path' => '/classement', 'h1' => 'Classement Undercover', 'crumb' => 'Classement',
        'body' => '<p class="lead">Le meilleur joueur du mois est mis en avant sur la page d’accueil, avec sa photo et ses liens.</p><h2>Meilleurs joueurs de ' . h($mois) . ' ' . gmdate('Y') . '</h2>' . $tbl($month) . '<h2>Classement général</h2>' . $tbl($all) . '<p><a class="btn" href="/joueur-du-mois">Voir le joueur du mois</a></p>',
        'jsonld' => [['@context' => 'https://schema.org', '@type' => 'CollectionPage', 'name' => 'Classement Incognito', 'url' => abs_url('/classement')]],
    ]);
}

function page_potm(): never
{
    $d = potm_data();
    $w = $d['winner'] ?? $d['leader'];
    $body = '';
    if (!$w) {
        $body = '<p class="lead">Le titre de joueur du mois est à prendre. Le meilleur du mois gagne une page de présentation avec sa photo, une phrase et tous ses liens.</p><p><a class="btn" href="/jouer">Jouer pour gagner des points</a></p>';
    } else {
        $labels = ['instagram' => 'Instagram', 'tiktok' => 'TikTok', 'snapchat' => 'Snapchat', 'youtube' => 'YouTube', 'twitch' => 'Twitch', 'discord' => 'Discord', 'telegram' => 'Telegram', 'x' => 'X', 'github' => 'GitHub', 'website' => 'Site web'];
        $links = '';
        foreach ($w['links'] as $net => $url) {
            $links .= '<a class="btn alt" rel="nofollow ugc noopener noreferrer" target="_blank" href="' . h($url) . '">' . h($labels[$net] ?? $net) . '</a> ';
        }
        $body = '<div class="card potm"><p class="muted">' . ($d['winner'] ? 'Joueur du mois de ' . h($w['month']) : 'En tête ce mois-ci') . '</p><h2 class="m4"><img class="av lg" src="/av/a' . ((int) $w['avatar'] % 16) . '.webp" alt="" width="96" height="96">' . h($w['pseudo']) . ($w['plus'] ? ' <span class="pill plus">+</span>' : '') . '</h2>'
            . ($w['bio'] !== '' ? '<p class="lead">« ' . h($w['bio']) . ' »</p>' : '')
            . '<p>Niveau ' . $w['level'] . ' · ' . $w['points'] . ' points · ' . $w['wins'] . ' victoires sur ' . $w['games'] . ' parties</p>'
            . ($links !== '' ? '<div class="links">' . $links . '</div>' : '') . '</div>'
            . '<p>Devenez joueur du mois : gagnez des parties, grimpez au classement et faites connaître vos réseaux.</p><p><a class="btn" href="/classement">Voir le classement</a></p>';
    }
    render_page([
        'title' => 'Joueur du mois Undercover | Incognito',
        'desc' => 'Le joueur du mois d’Incognito : photo, présentation et liens de réseaux sociaux du meilleur joueur d’Undercover. Gagnez pour prendre sa place.',
        'path' => '/joueur-du-mois', 'h1' => 'Joueur du mois', 'crumb' => 'Joueur du mois', 'body' => $body,
    ]);
}

function page_plus(): never
{
    render_page([
        'title' => 'Incognito+ : l’abonnement confort et identité | Incognito',
        'desc' => 'Incognito+ ne vend aucun avantage de victoire : tous les rôles restent gratuits. Profil, badges, avatars et confort en plus.',
        'path' => '/incognito-plus', 'h1' => 'Incognito+', 'crumb' => 'Incognito+', 'no_cache' => true,
        'body' => '<p class="lead">Tous les rôles et tous les modes de jeu restent gratuits. Incognito+ ajoute du confort et de l’identité.</p>
<div class="grid"><div class="card"><h3>Identité</h3><p>Badge +, avatars exclusifs, cadre de profil.</p></div><div class="card"><h3>Confort</h3><p>Salons privés, thèmes, historique de parties.</p></div><div class="card"><h3>Progression</h3><p>+20 % de points sur chaque partie.</p></div></div>
<p id="plus-msg" class="msg" hidden></p><p><button class="btn" id="plus-buy" type="button">Passer à Incognito+</button></p>
<p class="muted">Paiement sécurisé par Stripe. Résiliable à tout moment.</p>',
        'extra_js' => ['/assets/account.js?v=1'],
    ]);
}

function page_account(): never
{
    render_page([
        'title' => 'Mon compte | Incognito', 'desc' => 'Gérez votre profil Incognito.', 'path' => '/compte', 'h1' => 'Mon compte',
        'noindex' => true, 'no_cache' => true, 'google' => true,
        'body' => '<div id="acc-guest" hidden class="acc-wrap">
<div class="card acc-card">
<div id="acc-google" hidden><div id="acc-gbtn"></div><div class="acc-or"><span>ou</span></div></div>
<div class="acc-tabs" role="tablist"><button type="button" class="on" data-tab="login" role="tab">Connexion</button><button type="button" data-tab="register" role="tab">Inscription</button></div>
<form class="acc-form" id="f-login" autocomplete="on">
<label class="fld"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg><input name="pseudo" placeholder="Pseudo" aria-label="Pseudo" autocomplete="username" required maxlength="16"></label>
<label class="fld"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><input name="password" type="password" placeholder="Mot de passe" aria-label="Mot de passe" autocomplete="current-password" required minlength="8" maxlength="72"></label>
<button class="btn" type="submit">Se connecter</button></form>
<form class="acc-form" id="f-register" autocomplete="on" hidden>
<label class="fld"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg><input name="pseudo" placeholder="Pseudo" aria-label="Pseudo" autocomplete="username" required minlength="3" maxlength="16"></label>
<label class="fld"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><input name="password" type="password" placeholder="Mot de passe, 8 caractères min." aria-label="Mot de passe" autocomplete="new-password" required minlength="8" maxlength="72"></label>
<label class="fld"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg><input name="email" type="email" placeholder="E-mail, facultatif" aria-label="E-mail" autocomplete="email" maxlength="190"></label>
<button class="btn" type="submit">Créer mon compte</button></form>
</div></div>
<div id="acc-user" hidden class="acc-wrap">
<div class="card acc-head"><img id="acc-av" alt="" width="72" height="72"><div><h2 class="m0" id="acc-name"></h2><div class="acc-chips" id="acc-chips"></div></div></div>
<form class="card acc-card" id="f-profile">
<label class="fld area"><svg viewBox="0 0 24 24"><path d="M5 5h14v10H9l-4 4z"/></svg><textarea name="bio" maxlength="140" placeholder="Ta phrase de présentation" aria-label="Phrase de présentation"></textarea></label>
<div id="acc-links" class="acc-links"></div>
<button class="btn" type="submit">Enregistrer</button></form>
<p id="acc-admin" hidden><a class="btn alt" href="/admin">Panel admin</a></p>
<div class="acc-foot"><button class="lnk" id="acc-logout" type="button">Se déconnecter</button><button class="lnk dng" id="acc-delete" type="button">Supprimer mon compte</button></div></div>
<p id="acc-msg" class="msg" hidden></p>',
        'extra_js' => ['/assets/account.js?v=4'],
    ]);
}

function page_admin(): void
{
    if (!is_admin()) { return; }
    render_page([
        'title' => 'Administration | Incognito', 'desc' => 'Administration du site.', 'path' => '/admin', 'h1' => 'Administration',
        'noindex' => true, 'no_cache' => true,
        'body' => '<div id="adm-stats" class="adm-stats" aria-live="polite"></div>
<form id="adm-search" class="adm-search" role="search"><label class="fld"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input name="q" type="search" maxlength="60" placeholder="Rechercher" aria-label="Rechercher un joueur"></label><button class="btn" type="submit">OK</button></form>
<p id="adm-msg" class="msg" hidden></p>
<div class="adm-wrap"><table id="adm-table"><thead><tr><th>Joueur</th><th>Niveau</th><th>Vu</th><th>Statut</th><th>Actions</th></tr></thead><tbody></tbody></table></div>
<p class="adm-pager"><button class="btn alt" id="adm-prev" type="button">←</button> <span id="adm-page" class="muted"></span> <button class="btn alt" id="adm-next" type="button">→</button></p>',
        'extra_js' => ['/assets/admin.js?v=3'],
    ]);
}

function route_page(string $path): never
{
    $path = rtrim($path, '/') ?: '/';
    $pages = content_pages();
    $legal = legal_pages();
    if (isset($pages[$path])) {
        $p = $pages[$path];
        $faq = $p['faq'] ?? [];
        render_page([
            'title' => $p['title'], 'desc' => $p['desc'], 'path' => $path, 'h1' => $p['h1'], 'crumb' => $p['crumb'] ?? $p['h1'],
            'body' => $p['body'] . ($faq ? faq_html($faq) : ''),
            'jsonld' => $faq ? [faq_ld($faq)] : [],
        ]);
    }
    if (isset($legal[$path])) { $p = $legal[$path]; render_page($p + ['path' => $path]); }
    if ($path === '/blog') { page_blog(); }
    if ($path === '/blog/feed.xml') { page_blog_feed(); }
    if ($path === '/llms.txt') { page_llms(); }
    if (preg_match('#^/blog/([a-z0-9-]+)$#', $path, $m)) { page_blog_article($m[1]); } // inconnu : on retombe sur la 404
    switch ($path) {
        case '/': page_home();
        case '/jouer': header('Location: /jouer', true, 302); exit;
        case '/classement': page_classement();
        case '/joueur-du-mois': page_potm();
        case '/incognito-plus': page_plus();
        case '/compte': page_account();
        case '/admin': page_admin(); break; // sans droits admin, page_admin() rend la main : la 404 ci-dessous prend le relais
        case '/sitemap.xml': sitemap();
    }
    render_page(['title' => 'Page introuvable | Incognito', 'desc' => 'Cette page n’existe pas.', 'path' => $path, 'h1' => 'Page introuvable', 'noindex' => true, 'status' => 404, 'no_cache' => true,
        'body' => '<p>Cette page n’existe pas ou a été déplacée.</p><p><a class="btn" href="/jouer">Retour au jeu</a></p>']);
}

function sitemap(): never
{
    security_headers();
    header('Content-Type: application/xml; charset=utf-8');
    header('Cache-Control: public, max-age=3600');
    $today = gmdate('Y-m-d');
    // lastmod seulement quand il est vrai : pages dynamiques = aujourd'hui, articles = leur date, le reste sans date.
    $posts = blog_articles();
    $latest = $posts ? reset($posts) : null;
    $urls = [['/', '1.0', 'weekly', $today], ['/jouer', '0.9', 'weekly'], ['/classement', '0.8', 'daily', $today], ['/joueur-du-mois', '0.8', 'daily', $today], ['/incognito-plus', '0.5', 'monthly']];
    $urls[] = ['/blog', '0.8', 'weekly'] + ($latest ? [3 => $latest['updated'] ?? $latest['date']] : []);
    foreach ($posts as $slug => $a) { $urls[] = ['/blog/' . $slug, '0.7', 'monthly', $a['updated'] ?? $a['date']]; }
    foreach (array_keys(content_pages()) as $p) { $urls[] = [$p, '0.9', 'monthly']; }
    foreach (array_keys(legal_pages()) as $p) { $urls[] = [$p, '0.2', 'yearly']; }
    echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
    foreach ($urls as $u) {
        [$p, $prio, $freq] = $u;
        echo '<url><loc>' . h(abs_url($p)) . '</loc>' . (isset($u[3]) ? '<lastmod>' . $u[3] . '</lastmod>' : '') . '<changefreq>' . $freq . '</changefreq><priority>' . $prio . "</priority></url>\n";
    }
    echo '</urlset>';
    exit;
}

/** /llms.txt : résumé du site en texte simple pour les assistants IA (convention llms.txt). Généré : suit les articles ajoutés. */
function page_llms(): never
{
    security_headers();
    header('Content-Type: text/plain; charset=utf-8');
    header('Cache-Control: public, max-age=3600');
    $o = "# Incognito\n\n> Incognito est un jeu Undercover en ligne gratuit (rôles Civil, Undercover et Mr. White), jouable en vocal dans le navigateur ou sur un seul téléphone, de 3 à 12 joueurs, sans installation.\n\n";
    $o .= "## Jouer\n\n- [Jouer à Undercover](" . abs_url('/jouer') . ") : le jeu, en ligne ou sur un seul téléphone\n- [Classement](" . abs_url('/classement') . ") : meilleurs joueurs du mois et de tous les temps\n\n";
    $o .= "## Règles et guides\n\n";
    foreach (content_pages() as $path => $p) { $o .= '- [' . $p['h1'] . '](' . abs_url($path) . ') : ' . $p['desc'] . "\n"; }
    $o .= "\n## Blog\n\n";
    foreach (blog_articles() as $slug => $a) { $o .= '- [' . $a['h1'] . '](' . abs_url('/blog/' . $slug) . ') : ' . $a['desc'] . "\n"; }
    $o .= "\n## Autres\n\n- [Plan du site](" . abs_url('/sitemap.xml') . ")\n- [Flux RSS du blog](" . abs_url('/blog/feed.xml') . ")\n";
    echo $o;
    exit;
}
