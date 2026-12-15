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

function blog_articles(): array
{
    return [
        'mots-undercover-idees-paires' => [
            'title' => 'Mots pour Undercover : 40 paires d’idées pour vos parties',
            'desc' => '40 paires de mots prêtes à jouer pour Undercover, classées par thème, et la méthode pour choisir des mots ni trop proches, ni trop éloignés.',
            'h1' => 'Mots pour Undercover : 40 paires d’idées',
            'date' => '2026-12-15',
            'minutes' => 5,
            'excerpt' => '40 paires de mots classées par thème, et la méthode pour en inventer d’autres qui rendent la partie vraiment intéressante.',
            'faq' => [
                ['Comment choisir une bonne paire de mots pour Undercover ?', 'Les deux mots doivent appartenir à la même catégorie, être connus de tout le monde et permettre au moins deux indices honnêtes valables pour les deux. Trop proches, l’infiltré est introuvable ; trop éloignés, il est démasqué dès le premier tour.'],
                ['Peut-on jouer à Undercover sans choisir les mots soi-même ?', 'Oui. Sur Incognito, le jeu distribue les mots tout seul. Ces paires servent surtout pour jouer avec des cartes ou du papier, ou pour s’inspirer.'],
            ],
            'body' => <<<'HTML'
<p class="lead">Les mots font ou défont une partie d’Undercover. Une bonne paire crée des indices ambigus, des soupçons croisés et un vrai suspense. Une mauvaise paire se règle en un tour. Voici 40 paires prêtes à jouer, et la méthode pour en inventer.</p>
<h2>Ce qui fait une bonne paire de mots</h2>
<p>Trois critères suffisent pour juger une paire en quelques secondes :</p>
<ol>
<li><strong>Même famille.</strong> « Pizza » et « Burger » sont deux plats. « Pizza » et « Marteau » n’ont rien à voir : l’infiltré serait repéré dès son premier indice.</li>
<li><strong>Connus de tous.</strong> Si la moitié de la table ne connaît pas un mot, elle ne peut pas donner d’indice crédible, et la partie devient frustrante.</li>
<li><strong>Au moins deux indices vrais pour les deux mots.</strong> Pour « Chat » et « Chien », « poils » ou « animal de compagnie » conviennent aux deux. C’est ce qui permet à l’infiltré de se cacher.</li>
</ol>
<p>À l’inverse, évitez les paires quasi identiques (« Chat » et « Chaton ») : personne ne peut départager les joueurs, et le vote se joue au hasard.</p>
<h2>Cuisine et boissons</h2>
<table><thead><tr><th>Mot des civils</th><th>Mot de l’undercover</th></tr></thead><tbody>
<tr><td>Croissant</td><td>Pain au chocolat</td></tr><tr><td>Pizza</td><td>Burger</td></tr><tr><td>Café</td><td>Thé</td></tr><tr><td>Fraise</td><td>Framboise</td></tr>
<tr><td>Crêpe</td><td>Gaufre</td></tr><tr><td>Miel</td><td>Confiture</td></tr><tr><td>Glace</td><td>Sorbet</td></tr><tr><td>Pomme</td><td>Poire</td></tr>
</tbody></table>
<h2>Animaux</h2>
<table><thead><tr><th>Mot des civils</th><th>Mot de l’undercover</th></tr></thead><tbody>
<tr><td>Chat</td><td>Chien</td></tr><tr><td>Loup</td><td>Renard</td></tr><tr><td>Cheval</td><td>Âne</td></tr><tr><td>Dauphin</td><td>Requin</td></tr>
<tr><td>Lapin</td><td>Lièvre</td></tr><tr><td>Abeille</td><td>Guêpe</td></tr><tr><td>Corbeau</td><td>Pigeon</td></tr><tr><td>Tortue</td><td>Escargot</td></tr>
</tbody></table>
<h2>Lieux et voyages</h2>
<table><thead><tr><th>Mot des civils</th><th>Mot de l’undercover</th></tr></thead><tbody>
<tr><td>Plage</td><td>Piscine</td></tr><tr><td>Montagne</td><td>Colline</td></tr><tr><td>Hôtel</td><td>Camping</td></tr><tr><td>Train</td><td>Avion</td></tr>
<tr><td>Château</td><td>Palais</td></tr><tr><td>Musée</td><td>Galerie d’art</td></tr><tr><td>Métro</td><td>Tramway</td></tr><tr><td>Forêt</td><td>Jungle</td></tr>
</tbody></table>
<h2>Sports, culture et loisirs</h2>
<table><thead><tr><th>Mot des civils</th><th>Mot de l’undercover</th></tr></thead><tbody>
<tr><td>Football</td><td>Rugby</td></tr><tr><td>Guitare</td><td>Piano</td></tr><tr><td>Cinéma</td><td>Théâtre</td></tr><tr><td>Vélo</td><td>Trottinette</td></tr>
<tr><td>Tennis</td><td>Ping-pong</td></tr><tr><td>Roman</td><td>Bande dessinée</td></tr><tr><td>Karaoké</td><td>Concert</td></tr><tr><td>Échecs</td><td>Dames</td></tr>
</tbody></table>
<h2>Objets du quotidien</h2>
<table><thead><tr><th>Mot des civils</th><th>Mot de l’undercover</th></tr></thead><tbody>
<tr><td>Stylo</td><td>Crayon</td></tr><tr><td>Canapé</td><td>Fauteuil</td></tr><tr><td>Savon</td><td>Shampoing</td></tr><tr><td>Lunettes</td><td>Lentilles</td></tr>
<tr><td>Sac à dos</td><td>Valise</td></tr><tr><td>Frigo</td><td>Congélateur</td></tr><tr><td>Couette</td><td>Couverture</td></tr><tr><td>Bougie</td><td>Lampe</td></tr>
</tbody></table>
<h2>Utiliser ces paires</h2>
<p>L’ordre n’a aucune importance : le mot « civil » d’une manche peut devenir le mot « undercover » de la suivante. Variez les thèmes d’une manche à l’autre pour que personne ne puisse deviner à l’avance le type de mots.</p>
<p>Sur Incognito, vous n’avez rien à préparer : le jeu choisit et distribue les mots en secret. Ces paires sont surtout utiles pour jouer avec des cartes, des papiers pliés ou un meneur de jeu. Pour la mécanique complète d’une manche, relisez <a href="/comment-jouer-undercover">comment jouer à Undercover</a>.</p>
<p><a class="btn" href="/jouer">Lancer une partie</a> <a class="btn alt" href="/blog/demasquer-undercover-conseils">Apprendre à démasquer l’infiltré</a></p>
HTML,
        ],

        'demasquer-undercover-conseils' => [
            'title' => 'Comment démasquer l’undercover : 7 réflexes de civil',
            'desc' => 'Sept réflexes concrets pour repérer l’undercover et Mr. White à Undercover : indices décalés, questions de précision, votes et erreurs à éviter.',
            'h1' => 'Démasquer l’undercover : 7 réflexes de civil',
            'date' => '2026-12-15',
            'minutes' => 5,
            'excerpt' => 'Indices décalés, questions de précision, pièges du vote : sept réflexes pour trouver l’infiltré avant qu’il ne vous trouve.',
            'faq' => [
                ['Que faire quand tout le monde donne des indices très proches ?', 'Cherchez le joueur dont l’indice est un peu plus vague ou légèrement à côté des autres : c’est souvent l’infiltré qui a deviné qu’il n’avait pas le même mot.'],
                ['Faut-il voter dès le premier tour ?', 'Pas forcément. Si personne ne ressort clairement, un tour d’indices supplémentaire coûte moins cher qu’un civil éliminé par erreur.'],
            ],
            'body' => <<<'HTML'
<p class="lead">En tant que civil, votre mission est simple à énoncer et difficile à réussir : trouver l’infiltré sans lui révéler votre mot. Voici sept réflexes qui font gagner des parties.</p>
<ol>
<li><strong>Écoutez les indices « à côté ».</strong> L’undercover ne dit presque jamais de faux. Il dit quelque chose de légèrement décalé, parce que son mot n’est pas tout à fait le vôtre. Un indice qui ne colle pas avec les autres, sans être absurde, mérite votre attention.</li>
<li><strong>Cherchez la cohérence du groupe.</strong> Après deux ou trois indices, une « ligne commune » se dessine. Demandez-vous qui s’en écarte, et dans quel sens : trop précis, trop vague, ou sur un autre aspect du mot ?</li>
<li><strong>Méfiez-vous des indices très vagues.</strong> « C’est bien », « on en trouve partout » : un indice qui pourrait convenir à n’importe quel mot est le style typique de Mr. White, qui n’a aucun mot et cherche à ne rien révéler. Relisez aussi <a href="/mr-white">le rôle de Mr. White</a>.</li>
<li><strong>Calibrez vos propres indices.</strong> Trop précis, vous aidez l’infiltré à comprendre son mot, et Mr. White à le deviner. Trop flou, vous devenez suspect. Visez le juste milieu : un détail que seuls ceux qui ont votre mot trouveront évident.</li>
<li><strong>Posez des questions de précision.</strong> « Tu parles de quel aspect exactement ? », « Tu l’as déjà fait ? ». Un civil répond sans effort. Un infiltré réfléchit, généralise ou reprend ce qu’il a entendu.</li>
<li><strong>Repérez les ralliements.</strong> Un joueur qui change d’avis exactement comme la majorité, ou qui reprend les mots des autres, cherche peut-être à se fondre dans la masse. Notez qui suit et qui propose.</li>
<li><strong>Comptez avant de voter.</strong> Éliminer un civil rapproche les infiltrés de la victoire : ils gagnent dès qu’ils sont au moins aussi nombreux que les civils restants (voir <a href="/regles-undercover">les règles</a>). Quand vous hésitez entre deux suspects, un nouveau tour d’indices est souvent plus sûr qu’un vote au hasard.</li>
</ol>
<h2>Les erreurs classiques</h2>
<ul>
<li>Voter pour celui qui parle le moins : un joueur discret n’est pas forcément un infiltré.</li>
<li>Donner un indice si précis que l’undercover reconnaît le mot des civils et s’y adapte.</li>
<li>Accuser sans argument : « Il est suspect » ne convainc personne, « son indice ne colle pas avec les trois autres » si.</li>
<li>Se faire influencer par le premier qui accuse. Écoutez ses raisons avant de le suivre.</li>
</ul>
<h2>Un exemple concret</h2>
<p>Les mots sont « Croissant » (civils) et « Pain au chocolat » (undercover). Les indices : « Le matin », « Beurre », « Boulangerie », « Chocolat ». Les trois premiers conviennent aux deux mots, mais « Chocolat » ne colle qu’au pain au chocolat. Ce joueur est le suspect numéro un, même si un civil maladroit aurait pu dire la même chose : posez-lui une question de précision avant de voter.</p>
<p>À l’inverse, si vous êtes l’infiltré, lisez <a href="/blog/gagner-undercover-infiltre-mr-white">nos tactiques pour jouer Undercover et Mr. White</a>.</p>
<p><a class="btn" href="/jouer">Tester ces réflexes</a> <a class="btn alt" href="/blog/mots-undercover-idees-paires">Idées de mots</a></p>
HTML,
        ],

        'gagner-undercover-infiltre-mr-white' => [
            'title' => 'Gagner en infiltré : tactiques d’Undercover et de Mr. White',
            'desc' => 'Comment se fondre dans la masse quand on est undercover, et comment bluffer quand on est Mr. White sans mot. Tactiques, pièges et exemples.',
            'h1' => 'Gagner en infiltré : Undercover et Mr. White',
            'date' => '2026-12-15',
            'minutes' => 6,
            'excerpt' => 'Comprendre que vous êtes différent, rester dans la moyenne, bluffer sans mot : les tactiques des infiltrés.',
            'faq' => [
                ['Comment savoir qu’on est l’undercover ?', 'On ne vous le dit pas. Vous le comprenez en écoutant les premiers indices : s’ils ne collent pas tout à fait avec votre mot, vous êtes probablement l’infiltré. Dès ce moment, restez dans la moyenne.'],
                ['Mr. White peut-il vraiment gagner ?', 'Oui, de deux façons : en restant en jeu jusqu’à la victoire des infiltrés, ou en devinant le mot des civils après son élimination.'],
            ],
            'body' => <<<'HTML'
<p class="lead">Jouer l’infiltré, c’est l’inverse du civil : ne pas se faire remarquer. Mais undercover et Mr. White n’ont pas du tout le même problème. L’un doit comprendre qu’il est différent, l’autre doit tout deviner sans rien savoir.</p>
<h2>Jouer l’undercover</h2>
<p>Votre difficulté : vous ne savez pas que vous êtes l’infiltré. Vous le découvrez à l’écoute.</p>
<ol>
<li><strong>Écoutez avant de parler.</strong> Si vous parlez en premier, donnez un indice vrai pour votre mot et pour d’autres mots proches. Si vous parlez plus tard, comparez : l’indice des autres colle-t-il avec votre mot ?</li>
<li><strong>Comprenez vite que vous êtes seul.</strong> Deux ou trois indices qui sonnent à côté de votre mot ? Vous êtes très probablement l’infiltré. Visez alors le mot des civils : déduisez-le de ce qu’ils disent.</li>
<li><strong>Restez dans la moyenne.</strong> Ni plus précis, ni plus vague que le groupe. L’infiltré qui se démarque est éliminé. Reprenez l’idée générale des indices déjà donnés, sans les copier mot pour mot.</li>
<li><strong>Votez avec la majorité, sans excès.</strong> Rejoindre un vote contre un civil est un bon moyen de se cacher, mais ne soyez pas le premier à accuser sans raison : cela attire l’attention.</li>
<li><strong>Entre deux infiltrés, ne vous protégez pas ouvertement.</strong> Si vous êtes plusieurs, ne défendez jamais l’autre avec trop d’insistance. Mieux vaut paraître en désaccord sur des détails.</li>
</ol>
<h2>Jouer Mr. White</h2>
<p>Vous n’avez aucun mot : c’est le rôle le plus difficile, et le plus gratifiant. <a href="/mr-white">Notre page dédiée à Mr. White</a> détaille le rôle ; voici l’essentiel.</p>
<ul>
<li><strong>Parlez en dernier si possible.</strong> Vous aurez entendu un maximum d’indices pour construire le vôtre.</li>
<li><strong>Visez les indices larges</strong> qui conviennent à plusieurs mots : une catégorie, un contexte, une sensation.</li>
<li><strong>Reprenez sans recopier.</strong> Reformulez ce qui a déjà été dit : « le côté pratique », « ça dépend des moments ».</li>
<li><strong>Préparez votre dernière chance.</strong> Si vous êtes éliminé, vous pouvez encore gagner en devinant le mot des civils. Gardez en tête les indices entendus et choisissez le mot qui les réunit tous.</li>
</ul>
<h2>Situation et réflexe</h2>
<table><thead><tr><th>Situation</th><th>Réflexe</th></tr></thead><tbody>
<tr><td>Vous parlez en premier (undercover)</td><td>Un indice vrai pour votre mot et pour ses voisins</td></tr>
<tr><td>Les indices des autres sonnent « à côté »</td><td>Vous êtes sans doute l’infiltré : déduisez le mot des civils</td></tr>
<tr><td>On vous interroge directement</td><td>Répondez court, sur un aspect déjà évoqué</td></tr>
<tr><td>Vous êtes Mr. White et on vous soupçonne</td><td>Reformulez un indice précis déjà donné par quelqu’un d’autre</td></tr>
<tr><td>Vous êtes éliminé (Mr. White)</td><td>Devinez le mot qui réunit tous les indices entendus</td></tr>
</tbody></table>
<p>Pour tout ce qui concerne les conditions de victoire, consultez <a href="/regles-undercover">les règles d’Undercover</a>. Et côté civils, voici <a href="/blog/demasquer-undercover-conseils">comment démasquer l’infiltré</a>.</p>
<p><a class="btn" href="/jouer">Jouer l’infiltré</a></p>
HTML,
        ],

        'jouer-undercover-en-ligne-vocal-ou-un-telephone' => [
            'title' => 'Jouer à Undercover : en ligne, en vocal ou sur un seul téléphone ?',
            'desc' => 'Comparatif des façons de jouer à Undercover : un seul téléphone, salon en ligne avec vocal, ou cartes maison. Matériel, avantages et conseils.',
            'h1' => 'Undercover : en ligne, en vocal ou sur un téléphone ?',
            'date' => '2026-12-15',
            'minutes' => 4,
            'excerpt' => 'Un seul téléphone, un salon en ligne avec vocal ou des cartes maison : quel mode choisir selon votre soirée ?',
            'faq' => [
                ['Faut-il un compte pour jouer à Undercover sur Incognito ?', 'Non pour jouer sur un seul téléphone. Un compte gratuit est demandé pour jouer en ligne : il protège les salons et conserve votre niveau.'],
                ['Le vocal est-il obligatoire en ligne ?', 'Non. Le micro est facultatif et peut être coupé à tout moment. Il fonctionne directement dans le navigateur, sans application.'],
            ],
            'body' => <<<'HTML'
<p class="lead">Undercover se joue autour d’une table, mais aussi à distance. Tout dépend de qui est là, de ce que vous avez sous la main et de l’ambiance voulue. Voici comment choisir.</p>
<h2>Trois façons de jouer</h2>
<table><thead><tr><th>Mode</th><th>Idéal pour</th><th>Il vous faut</th></tr></thead><tbody>
<tr><td>Un seul téléphone</td><td>Soirée entre amis, voiture, pause déjeuner</td><td>Un téléphone, aucun compte</td></tr>
<tr><td>Salon en ligne avec vocal</td><td>Amis éloignés, ou rencontrer de nouveaux joueurs</td><td>Un navigateur par joueur, un compte gratuit</td></tr>
<tr><td>Cartes ou papiers maison</td><td>Jouer sans écran</td><td>Papier, stylos, un meneur de jeu</td></tr>
</tbody></table>
<h2>Sur un seul téléphone</h2>
<p>Le plus rapide à lancer : saisissez les prénoms, réglez le nombre d’undercover et de Mr. White, puis passez le téléphone. Chacun découvre son mot en secret et le cache. On se parle ensuite à voix haute, sans rien taper, et on vote ensemble. Si quelqu’un oublie son mot, un bouton permet de le revoir.</p>
<p>Tous les détails sont sur la page <a href="/undercover-un-seul-telephone">Undercover sur un seul téléphone</a>.</p>
<h2>En ligne avec le vocal</h2>
<p>Le salon en ligne est fait pour jouer ensemble sans être au même endroit. L’un crée un salon et partage le code à quatre lettres. Les autres le rejoignent. Les salons publics permettent aussi de jouer avec de nouveaux joueurs. Le vocal passe directement dans le navigateur, sans application, et le micro est facultatif.</p>
<ul>
<li><strong>Utilisez un casque</strong> pour éviter l’écho quand plusieurs joueurs sont dans la même pièce.</li>
<li><strong>Parlez chacun votre tour</strong> : la manche suit l’ordre des indices, comme autour d’une table.</li>
<li><strong>Coupez votre micro</strong> quand vous ne parlez pas, surtout si l’environnement est bruyant.</li>
</ul>
<p>Plus d’informations sur <a href="/undercover-en-ligne-vocal">Undercover en ligne avec vocal</a>.</p>
<h2>Sans écran : cartes ou papiers</h2>
<p>Un joueur fait office de meneur : il écrit les mots sur des papiers, les distribue et ne joue pas. Les <a href="/blog/mots-undercover-idees-paires">paires de mots</a> de notre blog sont faites pour cela. Contrepartie : le meneur ne joue pas et il faut gérer à la main le nombre d’infiltrés.</p>
<h2>Comment choisir</h2>
<ul>
<li>Vous êtes ensemble, sans envie de créer un compte : <strong>un seul téléphone</strong>.</li>
<li>Vous êtes séparés, ou vous voulez de nouveaux adversaires : <strong>salon en ligne</strong>.</li>
<li>Vous voulez déconnecter : <strong>papiers et meneur</strong>.</li>
</ul>
<p><a class="btn" href="/jouer">Lancer une partie</a> <a class="btn alt" href="/comment-jouer-undercover">Voir les règles en 2 minutes</a></p>
HTML,
        ],

        'variantes-undercover-regles-maison' => [
            'title' => 'Variantes d’Undercover : 6 règles maison pour varier les parties',
            'desc' => 'Six variantes d’Undercover pour renouveler vos parties : indice en un mot, chrono, thème imposé, vote simultané… avec les conseils pour les équilibrer.',
            'h1' => 'Variantes d’Undercover : 6 règles maison',
            'date' => '2026-12-15',
            'minutes' => 4,
            'excerpt' => 'Indice en un mot, chrono, thème imposé, vote au compte à trois : six idées pour relancer des parties qui se ressemblent trop.',
            'faq' => [
                ['Peut-on changer le nombre d’undercover et de Mr. White ?', 'Oui. Sur Incognito, vous choisissez librement le nombre d’infiltrés, avec des conseils selon le nombre de joueurs.'],
                ['Les variantes changent-elles les conditions de victoire ?', 'Pas nécessairement. Ce sont des règles de table, à annoncer avant la manche. Les conditions de victoire restent celles décrites dans les règles d’Undercover.'],
            ],
            'body' => <<<'HTML'
<p class="lead">Quand un groupe joue souvent, les parties finissent par se ressembler. Quelques règles maison, annoncées avant la manche, suffisent à relancer le plaisir. Voici six idées, avec leur effet probable sur le jeu.</p>
<ol>
<li><strong>Un seul mot par indice.</strong> Pas de phrase, pas d’explication : un mot, pas plus. Les indices deviennent plus risqués, et les infiltrés ont plus de mal à broder.</li>
<li><strong>Un chrono de dix secondes.</strong> Fini la réflexion. Les civils connaissent leur mot et répondent vite ; les infiltrés trahissent plus facilement leur hésitation. À réserver aux groupes qui connaissent bien le jeu.</li>
<li><strong>Un thème imposé.</strong> Toutes les paires de la soirée viennent de la même famille : cuisine, animaux, voyages. Cela resserre les indices et rend la partie plus subtile. Voir nos <a href="/blog/mots-undercover-idees-paires">paires de mots par thème</a>.</li>
<li><strong>Deux tours d’indices avant chaque vote.</strong> Plus d’informations, donc plus de déductions. Les civils ont un avantage, mais Mr. White a aussi plus à entendre pour bluffer.</li>
<li><strong>Le vote au compte à trois.</strong> Chacun désigne un joueur du doigt en même temps. Plus d’effet de groupe : personne ne peut se ranger derrière le premier accusateur.</li>
<li><strong>Des infiltrés en plus.</strong> À partir de huit joueurs, ajoutez un deuxième undercover ou un Mr. White. Incognito vous laisse régler librement ces nombres ; les conseils par nombre de joueurs sont dans <a href="/regles-undercover">les règles</a>.</li>
</ol>
<h2>Comment équilibrer</h2>
<ul>
<li>Annoncez la variante <strong>avant</strong> de distribuer les mots, jamais en cours de manche.</li>
<li>Une seule variante à la fois pour comprendre ce qu’elle change.</li>
<li>Si les civils gagnent trop souvent, ajoutez un infiltré. Si les infiltrés gagnent trop, ajoutez un tour d’indices.</li>
</ul>
<p>Le plus important : que tout le monde s’amuse. Les règles de base restent celles de <a href="/comment-jouer-undercover">Comment jouer à Undercover</a>.</p>
<p><a class="btn" href="/jouer">Essayer une variante</a> <a class="btn alt" href="/blog/jouer-undercover-en-ligne-vocal-ou-un-telephone">Choisir son mode de jeu</a></p>
HTML,
        ],
    ];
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
        'title' => 'Blog Undercover : règles, stratégies et idées de mots | Incognito',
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
        'datePublished' => $a['date'], 'dateModified' => $a['date'],
        'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $url],
        'image' => abs_url('/og.png'),
        'author' => ['@type' => 'Organization', 'name' => site_name(), 'url' => abs_url('/')],
        'publisher' => ['@type' => 'Organization', 'name' => site_name(), 'logo' => ['@type' => 'ImageObject', 'url' => abs_url('/icon.png')]],
    ];
    $body = '<p class="post-meta">Publié le ' . h(blog_date_fr($a['date'])) . ' · ' . (int) $a['minutes'] . ' min de lecture</p>'
        . $a['body']
        . ($faq ? faq_html($faq) : '')
        . '<h2>À lire aussi</h2><div class="grid">' . $related . '</div>'
        . '<p><a href="/blog">← Tous les articles du blog</a></p>';

    render_page([
        'title' => $a['title'] . ' | Incognito', 'desc' => $a['desc'], 'path' => '/blog/' . $slug,
        'h1' => $a['h1'], 'crumb' => $a['h1'], 'og_type' => 'article',
        'crumbs' => [['Blog', '/blog'], [$a['h1'], '/blog/' . $slug]],
        'body' => $body,
        'jsonld' => array_merge([$post], $faq ? [faq_ld($faq)] : []),
    ]);
}
