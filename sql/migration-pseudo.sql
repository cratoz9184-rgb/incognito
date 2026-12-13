-- À exécuter une fois dans phpMyAdmin si la base existe déjà
ALTER TABLE users ADD COLUMN pseudo_changed_at INT UNSIGNED NULL AFTER google_sub;
