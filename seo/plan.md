# Plan SEO et blog — undercover-en-ligne.fr

Objectif : faire monter le site sur « undercover en ligne » et ses variantes, honnêtement, avec du contenu réellement utile.
On ne promet jamais la première place. Un article de qualité par passage vaut mieux que du volume : le contenu produit en masse sans valeur est pénalisé.

## Requêtes suivies (à relever à chaque passage dans seo/suivi.md)
« undercover en ligne » · « jeu undercover en ligne » · « mots undercover » · « règles undercover » · « jouer undercover à distance »

## Concurrents vus le 15/12/2026 (recherche Firecrawl)
ucover.fr, undercoverjeu.fr (annonce 443 paires de mots), coverword.com (annonce près de 3 000 paires), yanstarstudio.com (appli officielle), madijeux.fr, kgames.fr.
Lecture : les pages « mots / paires de mots » sont un terrain disputé. Pour les battre, il faut des listes plus utiles (thèmes, niveaux, explications de pourquoi une paire fonctionne), pas seulement plus longues.

## Format d'un article
Un fichier `app/blog/<slug>.php` qui retourne un tableau. Le nom du fichier (en minuscules, chiffres et tirets) est l'adresse : `/blog/<slug>`.
Champs : `title` (titre complet de la page, 60 caractères maximum, marque « | Incognito » comprise si elle tient), `h1`, `crumb` (nom court pour le fil d'Ariane),
`desc` (140 à 160 caractères), `date` (AAAA-MM-JJ), `updated` (facultatif, à mettre quand on retouche l'article), `read` (minutes de lecture),
`excerpt` (facultatif, une phrase pour la carte de la liste), `faq` (2 ou 3 questions/réponses), `body` (HTML dans un nowdoc `<<<'HTML'`).
Copier la structure d'un article existant (par exemple `app/blog/demasquer-undercover-conseils.php`).
Une `date` dans le futur masque l'article jusqu'à ce jour-là (publication programmée).
Tout le reste est automatique : liste `/blog`, page d'accueil (3 derniers), sitemap, flux RSS `/blog/feed.xml`, données structurées (BlogPosting, FAQPage, fil d'Ariane), « À lire aussi ».

## Règles de rédaction
- Français, ton simple, 600 à 1 500 mots, un seul h1 (déjà posé par le gabarit : le body commence par un paragraphe `<p class="lead">`, puis des h2).
- 2 liens internes vers d'autres pages du site (règles, Mr. White, autres articles) et un lien vers `/jouer`.
- Rien d'inventé sur le jeu : ce qui existe aujourd'hui = rôles Civil / Undercover / Mr. White, 3 à 12 joueurs conseillés, mode un seul téléphone, salon en ligne avec code à 4 lettres et vocal (micro facultatif), salons publics, compte gratuit pour jouer en ligne, mots distribués par le jeu. Pas de chiffres, d'études ou de faits historiques non vérifiés (sinon les sourcer avec Firecrawl).
- Regarder ce que disent les 3 premiers résultats avant d'écrire, et faire plus utile, sans copier.
- Une fois par semaine : relire un ancien article, corriger, compléter, mettre `updated`.

## Avant de publier
1. `php -l` sur chaque fichier PHP modifié.
2. Créer la base de test et lancer le serveur (voir README, « Tests locaux ») avec une base neuve : `tests/api_test.py` déclenche une limite anti-abus s'il est relancé sur la même base.
3. `python3 tests/blog_check.py` doit finir avec « Erreurs : 0 » (200 partout, un seul h1, titres ≤ 60, descriptions 120-170, JSON-LD valides, aucun lien cassé, sitemap, RSS, redirections).
4. `tests/api_test.py` : dans le bac à sable il s'arrête à « me connecté » (29 OK) à cause du cookie Secure sur http. Ce comportement existe déjà sur `main`, sans lien avec le blog : vérifier seulement que le nombre de OK ne baisse pas.

## Après publication (notifier les moteurs)
Une fois l'article en ligne (vérifié avec Firecrawl), notifier IndexNow (Bing, Yandex, Naver, Seznam, Yep) :
`curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://undercover-en-ligne.fr/blog/<slug>&key=3ecea39e1a9f206700675535f0ea28a0"`
(200 ou 202 = reçu). La clé est publique : le fichier `public/3ecea39e1a9f206700675535f0ea28a0.txt` la prouve. Ne notifier que les URL nouvelles ou modifiées, jamais en boucle.
Si le réseau refuse l'appel (403), ne pas contourner : le noter dans le rapport.
Google (y compris ses réponses IA) n'a pas d'équivalent : il passe par le sitemap et Search Console, Dan s'en occupe.

## Fait pour le SEO technique (15/12/2026)
Balises title/description/canonical/hreflang/Open Graph (image 1200×630 avec alt)/Twitter, données structurées (Organization, BreadcrumbList, BlogPosting, FAQPage, Blog, WebSite, WebApplication),
`robots.txt` qui autorise explicitement les robots de recherche IA (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User), `/llms.txt` généré (résumé du site pour les assistants IA ; aucune IA n'est tenue de le lire), clé IndexNow, sitemap avec `lastmod` seulement quand il est vrai, flux RSS, une seule adresse par page (www → domaine nu, « / » final supprimé), blog relié depuis le menu, le pied de page et l'accueil.

## À faire côté Dan (hors code)
Envoyer `https://undercover-en-ligne.fr/sitemap.xml` à Google Search Console (et Bing Webmaster Tools), puis demander l'indexation de `/blog` et de `/`.
Obtenir quelques liens depuis des sites réels (forums, Discord, réseaux sociaux, annuaires de jeux) : c'est ce qui fait le plus monter, et aucun code ne le remplace.

## Sujets à traiter (un par passage, dans cet ordre ; cocher quand publié)
Déjà publiés le 15/12 : mots (40 paires), démasquer l'undercover, jouer l'infiltré / Mr. White, modes de jeu, variantes.
Publiés le 18/12 (requêtes vues dans Search Console, 0 clic pour l'instant : mister white, mr white jeu, jeu mr white, mr white jeu en français, mister white jeu en ligne, undercover jeu exemple, rules undercover, mr white game) : règles de Mister White et partie en ligne, deviner le mot des civils, exemple de partie tour par tour, règles en anglais.

- [ ] Réveillon et fêtes : paires de mots sur le thème des fêtes pour jouer à Undercover le 24 et le 31 décembre — requête « undercover soirée nouvel an / noël »
- [ ] Undercover à 3 joueurs : comment jouer à trois (rôles, nombre d'infiltrés, pièges) — « undercover à 3 joueurs »
- [ ] Combien d'infiltrés selon le nombre de joueurs : de 4 à 12, avec exemples de manches — « undercover nombre de joueurs »
- [ ] Mots Undercover difficiles : 30 paires pour joueurs expérimentés, avec l'explication de ce qui les rend ardues — « mots undercover difficiles »
- [ ] Mots Undercover faciles pour enfants et en famille — « mots undercover enfants »
- [ ] Mots Undercover thème cinéma, séries et musique — « mots undercover cinéma »
- [ ] Jouer à Undercover en visio, sur Discord ou WhatsApp : mise en place pas à pas — « undercover discord / visio »
- [x] Mr. White éliminé : comment deviner le mot des civils (méthode en 4 étapes) — « mr white undercover deviner » (publié le 18/12)
- [ ] Les erreurs de débutant à Undercover — « astuces undercover »
- [ ] Undercover et Loup-Garou : en quoi ces jeux de déduction diffèrent — « jeux comme undercover »
- [ ] Organiser un tournoi Undercover entre amis : manches, points, classement — « tournoi undercover »
- [ ] Undercover pour l'apéro : conseils d'ambiance et de rythme pour une soirée réussie — « jeu apéro undercover »
- [ ] Parler en premier ou en dernier : l'ordre des indices change-t-il la partie ? — « stratégie undercover »
- [ ] Créer ses propres paires de mots : méthode, exemples, erreurs à éviter — « idées de mots undercover »
- [ ] Origines du jeu Undercover : seulement avec des sources vérifiées (Firecrawl), sinon ne pas écrire
- [ ] Mots Undercover thème nourriture / voyages / sport : une page par thème si la requête le justifie
