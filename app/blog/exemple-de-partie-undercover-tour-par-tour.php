<?php

/* Article de blog : app/blog/exemple-de-partie-undercover-tour-par-tour.php (l'adresse est /blog/exemple-de-partie-undercover-tour-par-tour). Voir seo/plan.md pour le format. */
return [
    'slug' => 'exemple-de-partie-undercover-tour-par-tour',
    'title' => 'Exemple de partie d’Undercover, tour par tour | Incognito',
    'h1' => 'Exemple de partie d’Undercover, tour par tour',
    'crumb' => 'Exemple de partie, tour par tour',
    'desc' => 'Une partie d’Undercover à 5 joueurs racontée tour par tour : mots, indices, votes, élimination et dernière chance de Mr White. Pour comprendre en 5 minutes.',
    'excerpt' => 'Une partie à 5 joueurs avec un Mr White, racontée indice par indice, vote par vote, avec ce que chacun pense à chaque étape.',
    'date' => '2026-12-18',
    'read' => 6,
    'faq' => [
        ['Combien de temps dure une partie d’Undercover ?', 'Une partie de 5 joueurs dure en général entre 10 et 15 minutes : deux à trois tours d’indices et de votes. Avec davantage de joueurs ou beaucoup de discussion, comptez un peu plus.'],
        ['Que se passe-t-il en cas d’égalité au vote ?', 'Personne n’est éliminé et le groupe refait un tour d’indices avant de revoter.'],
        ['Les indices doivent-ils être un seul mot ?', 'Dans un salon Incognito, oui : chaque joueur écrit un seul mot à son tour. À l’oral, sur un seul téléphone, la règle est la même par convention, mais vous pouvez en décider autrement.'],
    ],
    'body' => <<<'HTML'
<p class="lead">Lire les règles, c’est une chose. Voir une partie se dérouler en est une autre. Voici une partie d’Undercover à 5 joueurs racontée tour par tour, avec un Mr White, pour comprendre comment chaque règle se joue en vrai.</p>
<p><em>Cet exemple est inventé pour illustrer le jeu ; il suit les règles d’un salon en ligne Incognito.</em> Pour la liste complète des règles, voir la page <a href="/regles-undercover">règles d’Undercover</a>.</p>
<h2>La mise en place</h2>
<p>Cinq joueurs : Léa, Max, Zoé, Sam et Noa. Avec 4 joueurs ou plus, un Mr White entre en jeu. Le jeu distribue les rôles en secret :</p>
<table><thead><tr><th>Joueur</th><th>Rôle</th><th>Mot reçu</th></tr></thead><tbody>
<tr><td>Léa, Max, Zoé</td><td>Civils</td><td>Café</td></tr>
<tr><td>Sam</td><td>Undercover</td><td>Thé</td></tr>
<tr><td>Noa</td><td>Mr White</td><td>rien</td></tr>
</tbody></table>
<p>Sam ne sait pas qu’il a un mot différent : il croit être un civil comme les autres. Noa, lui, sait qu’il n’a rien et doit déduire le mot des autres.</p>
<h2>Tour 1 : les indices</h2>
<p>Un joueur est tiré au sort pour commencer, et ce n’est jamais Mr White. Ici, c’est Max. L’ordre de parole est donc : Max, Zoé, Noa, Sam, Léa.</p>
<table><thead><tr><th>Ordre</th><th>Joueur</th><th>Indice</th><th>Ce qu’il pense</th></tr></thead><tbody>
<tr><td>1</td><td>Max (civil)</td><td>Matin</td><td>« Pas trop précis, mais mes alliés comprendront. »</td></tr>
<tr><td>2</td><td>Zoé (civil)</td><td>Serré</td><td>« Un indice sur le café, pas sur le thé. »</td></tr>
<tr><td>3</td><td>Noa (Mr White)</td><td>Tasse</td><td>« Matin, serré : une boisson. Restons dans le général. »</td></tr>
<tr><td>4</td><td>Sam (undercover)</td><td>Chaud</td><td>« Vrai pour mon mot, et pour presque tout le monde. »</td></tr>
<tr><td>5</td><td>Léa (civil)</td><td>Grain</td><td>« Je donne un indice que le thé n’a pas. »</td></tr>
</tbody></table>
<p>On remarque déjà deux choses. L’indice de Noa (« Tasse ») est exact mais très vague : c’est le réflexe typique de Mr White. L’indice de Sam (« Chaud ») est vrai pour les deux mots, c’est la même prudence, côté undercover.</p>
<h2>Tour 1 : la discussion et le vote</h2>
<p>Max trouve « Tasse » et « Chaud » trop flous. Zoé soupçonne Sam, qui ne s’est pas aligné sur « Matin » ni sur « Serré ». Noa, qui veut se faire oublier, appuie Zoé. Chacun vote :</p>
<ul>
<li>Max vote Noa.</li>
<li>Zoé vote Sam.</li>
<li>Noa vote Sam (il suit le mouvement pour rester discret).</li>
<li>Sam vote Noa.</li>
<li>Léa vote Sam.</li>
</ul>
<p>Résultat : Sam a 3 voix, Noa 2. <strong>Sam est éliminé</strong> et son rôle est révélé : undercover. Il reste 3 civils et 1 infiltré (Mr White). Les infiltrés ne sont pas encore aussi nombreux que les civils : la partie continue.</p>
<h2>Tour 2 : le piège pour Noa</h2>
<p>Noa est maintenant seul infiltré, et il a entendu tout ce qui s’est dit. Nouveau tour d’indices, à quatre : Léa commence.</p>
<table><thead><tr><th>Ordre</th><th>Joueur</th><th>Indice</th></tr></thead><tbody>
<tr><td>1</td><td>Léa (civil)</td><td>Caféine</td></tr>
<tr><td>2</td><td>Max (civil)</td><td>Moka</td></tr>
<tr><td>3</td><td>Zoé (civil)</td><td>Réveil</td></tr>
<tr><td>4</td><td>Noa (Mr White)</td><td>Noir</td></tr>
</tbody></table>
<p>Les civils savent que l’undercover est éliminé : il ne reste plus que Mr White à trouver. Les trois civils comparent. « Noir » est le seul indice qui ne colle pas avec « Matin », « Serré », « Grain », « Caféine », « Moka » et « Réveil ». Les trois votent Noa. Noa vote Zoé, sans effet. <strong>Noa est éliminé</strong> avec 3 voix.</p>
<h2>La dernière chance de Mr White</h2>
<p>Noa est démasqué, mais la partie n’est pas finie : il peut écrire le mot qu’il pense être celui des civils. Il a entendu « Matin », « Serré », « Tasse », « Chaud », « Grain », « Caféine », « Moka » et « Réveil ». Il en déduit une boisson du matin, serrée, à base de grain, avec de la caféine et du moka : il écrit <strong>« Café »</strong>.</p>
<p>C’est exact. <strong>Noa gagne seul</strong>, alors que les trois civils pensaient avoir gagné. Si Noa s’était trompé, la partie se serait terminée sur la victoire des civils : plus aucun infiltré en jeu.</p>
<h2>Ce qu’on retient de cet exemple</h2>
<ul>
<li><strong>Les civils ont donné des indices trop évidents.</strong> « Caféine » et « Moka » ont donné la réponse à Mr White. Quand on soupçonne un Mr White, mieux vaut des indices plus discrets.</li>
<li><strong>Éliminer l’undercover d’abord n’a pas suffi.</strong> Avec un Mr White encore en jeu, la partie n’est pas gagnée tant qu’il n’a pas échoué à deviner.</li>
<li><strong>Le vague protège… un temps.</strong> « Tasse » et « Chaud » ont sauvé Noa au tour 1, mais ils ont aussi attiré les soupçons.</li>
<li><strong>Parler tard est un avantage.</strong> Au tour 2, Noa a parlé en dernier : il a pu s’appuyer sur tous les indices avant de donner le sien.</li>
</ul>
<p>Pour apprendre à repérer ces signaux de l’autre côté de la table, lisez <a href="/blog/demasquer-undercover-conseils">comment démasquer l’infiltré</a>. Pour jouer Mr White à votre tour, voir <a href="/blog/mr-white-deviner-le-mot-des-civils">la méthode pour deviner le mot des civils</a>.</p>
<p><a class="btn" href="/jouer">Jouer une partie maintenant</a> <a class="btn alt" href="/comment-jouer-undercover">Comment jouer, en bref</a></p>
HTML,
];
