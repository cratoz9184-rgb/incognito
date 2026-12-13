<?php
// XAMPP / localhost : copie ce fichier en « incognito-config.php » à la racine du projet (à côté de public/ et app/).
return [
    'db_dsn'   => 'mysql:host=127.0.0.1;dbname=incognito;charset=utf8mb4',
    'db_user'  => 'root',
    'db_pass'  => '',
    'base_url' => 'http://localhost:8000',
    'google_client_id' => '',                       // ID client OAuth Google (voir README), laisser vide pour désactiver
    'app_secret' => 'change-moi-en-local-0123456789abcdef0123456789abcdef',
];
