# Incognito — jeu Undercover en ligne (PHP + MySQL)

Front statique (le jeu, en PeerJS pair-à-pair pour le vocal et les parties) + API PHP pour les comptes,
le classement, le joueur du mois, les salons publics et Incognito+ (Stripe). Pages SEO rendues côté serveur.

## Installation (hébergement mutualisé Apache + PHP 8.1+ + MySQL)
1. Créez une base MySQL (utf8mb4) et importez `sql/schema.mysql.sql`.
2. Copiez `config.sample.php` en `incognito-config.php` **au-dessus** de `public_html` (hors web) et remplissez-le
   (`app_secret` : `php -r "echo bin2hex(random_bytes(32));"`).
3. Envoyez le contenu de `public/` dans `public_html/` et le dossier `app/` à côté de `public_html/`
   (ou dans `public_html/app/` : le `.htaccess` en interdit l'accès web).
4. Activez HTTPS (obligatoire pour micro/caméra et cookies sécurisés).
5. Remplacez `CHANGEZ-MOI.fr` par votre domaine dans `public/robots.txt` et `public/index.html`
   (canonical, og:url, JSON-LD) ; `base_url` dans la config sert pour les autres pages et le sitemap.
6. Soumettez `https://votre-domaine/sitemap.xml` dans Google Search Console.

## Stripe (facultatif)
Créez un produit/prix, renseignez `stripe_secret`, `stripe_price_id`, `stripe_webhook_secret`.
Webhook : `https://votre-domaine/api/stripe-webhook` (événements : `checkout.session.completed`, `invoice.paid`,
`charge.refunded`, `charge.dispute.created`).

## Sécurité en place
Requêtes SQL préparées · mots de passe `password_hash` · cookie de session `__Host-` HttpOnly/Secure/SameSite ·
régénération de session à la connexion · jeton CSRF + contrôle d'origine sur toute écriture · limitation de débit
(connexion, inscription, résultats, salons) · JSON uniquement, 16 Ko max · liens sociaux en liste blanche de domaines
(https uniquement) · sortie HTML échappée · en-têtes de sécurité + CSP stricte sur les pages serveur · webhook Stripe
vérifié (HMAC, tolérance 5 min, idempotence) · config hors webroot · XP plafonnée par jour.

## Limites connues
- Les parties sont en pair-à-pair : le serveur **ne peut pas vérifier** un résultat. Les points sont donc plafonnés
  (150/jour, 1 partie / 90 s) et les abus se traitent par modération.
- La page de jeu (`index.html`) a besoin de `'unsafe-inline'` et `'unsafe-eval'` dans sa CSP (code assemblé au démarrage)
  et charge PeerJS depuis unpkg : à terme, héberger PeerJS localement et "figer" le code pour une CSP stricte.
- Pas de réinitialisation de mot de passe (e-mail facultatif, pas d'envoi de mail pour l'instant).
- Le jeu n'est pas encore relié aux comptes (XP locale) : `POST /api/result` est prêt, l'intégration front est l'étape suivante.

## Tests locaux
```
php -r '$p=new PDO("sqlite:/tmp/incognito-test.db");$p->exec(file_get_contents("tests/schema.sqlite.sql"));'
cd public && INCOGNITO_CONFIG=$PWD/../tests/config.test.php php -S 127.0.0.1:8890 -t . ../tests/router.php &
python3 ../tests/api_test.py
```
