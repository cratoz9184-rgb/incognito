<?php

/* Article de blog : app/blog/undercover-game-rules-mr-white-english.php (l'adresse est /blog/undercover-game-rules-mr-white-english). Voir seo/plan.md pour le format. */
return [
    'slug' => 'undercover-game-rules-mr-white-english',
    'title' => 'Undercover game rules (Mr. White) in English | Incognito',
    'h1' => 'Undercover game rules: roles, voting and how to win',
    'crumb' => 'Undercover game rules (English)',
    'desc' => 'Undercover word game rules in English: roles (civilian, undercover, Mr. White), how a round works, voting, winning, and how to play it free online.',
    'excerpt' => 'English guide to the Undercover word game: the three roles, how a round works, who wins, and how to play it free online.',
    'date' => '2026-12-18',
    'read' => 5,
    'faq' => [
        ['How many players do you need for Undercover?', 'At least 3 players. Mr. White needs a bigger group: in an Incognito online room he appears from 4 players, and the host can switch him off before the game starts.'],
        ['What happens when Mr. White is voted out?', 'He gets one last chance: he writes the word he thinks the civilians had. If he is right, he wins alone, even if the civilians were about to win.'],
        ['Is the game available in English?', 'Not yet. Incognito’s interface and word pairs are in French. The rules on this page are the same in any language, so you can use them with your own words and cards.'],
    ],
    'body' => <<<'HTML'
<div lang="en">
<p class="lead">Undercover (also known as the “Mr. White game” or the imposter word game) is a social deduction party game: everybody gets a secret word, but not the same one. Here are the rules in English.</p>
<h2>The idea</h2>
<p>Each player receives a secret word, except one who receives nothing. You describe your word with one clue at a time, then the group votes out the player it suspects. Nobody can say their word out loud, so the game is about listening carefully and bluffing well.</p>
<h2>The three roles</h2>
<table><thead><tr><th>Role</th><th>French name</th><th>What they get</th><th>Goal</th></tr></thead><tbody>
<tr><td>Civilian</td><td>Civil</td><td>the common word (for example “Coffee”)</td><td>find and vote out every impostor</td></tr>
<tr><td>Undercover</td><td>Undercover</td><td>a similar word (for example “Tea”)</td><td>blend in, and survive until impostors equal civilians</td></tr>
<tr><td>Mr. White</td><td>Mr. White</td><td>no word at all</td><td>survive, or guess the civilians’ word if voted out</td></tr>
</tbody></table>
<p>The undercover player does not know that his word is different. He believes he is a civilian, and has to work it out from the clues he hears.</p>
<h2>How a round works</h2>
<ol>
<li><strong>Secret words.</strong> Everybody looks at their word (or the lack of one) without showing it.</li>
<li><strong>Clues.</strong> Going around the table, each player gives one clue, usually a single word, that describes their word without saying it. In Incognito, the first speaker is picked at random and is never Mr. White.</li>
<li><strong>Discussion.</strong> The group compares clues, asks questions and accuses. A good clue is precise enough for your allies to recognise, and vague enough not to give your word away.</li>
<li><strong>Vote.</strong> Everybody votes for the player they suspect. The most-voted player is out and shows their role. On a tie, nobody is eliminated and the group plays another round of clues.</li>
<li><strong>Repeat</strong> until one side wins.</li>
</ol>
<h2>How to win</h2>
<ul>
<li><strong>Civilians win</strong> when every impostor (undercover and Mr. White) has been voted out.</li>
<li><strong>Impostors win</strong> when there are as many of them as civilians left, or more.</li>
<li><strong>Mr. White wins alone</strong> if he is voted out but correctly guesses the civilians’ word.</li>
</ul>
<h2>Players needed</h2>
<p>You need at least 3 players. The game is at its best with 4 to 12. Mr. White makes sense from 4 players up, because with fewer players the balance would be off. The French page on <a href="/regles-undercover">Undercover rules</a> gives the full table of recommended impostors.</p>
<h2>Example of clues</h2>
<p>Civilians have “Coffee”, the undercover has “Tea”, and Mr. White has nothing. Clues might be: “morning”, “strong”, “cup” (Mr. White, who just heard the first two), “hot” (the undercover, safe for both words) and “beans”. “Hot” and “cup” are true for almost everything, which is why they raise suspicion. Want a full walk-through? The French article <a href="/blog/exemple-de-partie-undercover-tour-par-tour">Exemple de partie d’Undercover</a> shows a whole game turn by turn.</p>
<h2>Tips</h2>
<ul>
<li>As a civilian, avoid clues so obvious that Mr. White can guess your word after he is voted out.</li>
<li>As the undercover, listen to the first two clues, then pull your clue towards the majority.</li>
<li>As Mr. White, write down every clue. If you are voted out, the clues are all you have to guess the word.</li>
</ul>
<h2>Play it online for free</h2>
<p>Incognito is a free online version of Undercover with built-in voice chat, running in your browser: create a room, share the 4-letter code, and play. The interface and the word pairs are in French, so it works best with French-speaking friends. A free account is needed to play online; playing together on one phone needs no account.</p>
<p><a class="btn" href="/jouer">Play Incognito</a> <a class="btn alt" href="/blog/mister-white-jeu-regles-en-ligne">Mr. White rules (in French)</a></p>
</div>
HTML,
];
