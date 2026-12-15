<?php
// Copiez ce fichier en « incognito-config.php » AU-DESSUS du dossier public_html
// (donc hors du web), puis remplissez les valeurs. Ne le mettez jamais sur GitHub.
return [
    'db_dsn'   => 'mysql:host=localhost;dbname=VOTRE_BASE;charset=utf8mb4',
    'db_user'  => 'VOTRE_UTILISATEUR',
    'db_pass'  => 'VOTRE_MOT_DE_PASSE',
    'base_url' => 'https://ledanns.fr',            // sans slash final
    'google_client_id' => '',                       // ID client OAuth Google (voir README), laisser vide pour désactiver
    'app_secret' => 'GENEREZ-UNE-CHAINE-ALEATOIRE-DE-64-CARACTERES', // php -r "echo bin2hex(random_bytes(32));"
    'trust_proxy' => false,                        // true seulement derrière un proxy de confiance (Cloudflare…)
    'session_path' => null,                        // dossier de sessions privé (facultatif)

    // Stripe (laisser vide tant que non configuré)
    'stripe_secret' => '',                         // sk_live_… ou sk_test_…
    'stripe_price_id' => '',                       // price_…
    'stripe_mode' => 'subscription',               // ou 'payment'
    'stripe_webhook_secret' => '',                 // whsec_…

    // Mentions légales
    'legal_publisher' => 'Danns Studio',
    'legal_email' => 'contact@ledanns.fr',
    'legal_address' => '28 rue Jules Michelet, 83120 Sainte-Maxime',
    'legal_host' => 'Nom et adresse de votre hébergeur',

    'blocked_words' => [],                         // mots interdits en plus dans les pseudos
    // Comptes Google autorisés à ouvrir /admin (en plus de cratoz9184@gmail.com, déjà prévu dans le code) :
    // 'admin_emails' => ['autre@exemple.fr'],
];
