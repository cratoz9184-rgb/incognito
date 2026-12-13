-- À exécuter une fois dans phpMyAdmin (après migration-pseudo.sql)
ALTER TABLE users ADD COLUMN pseudo_changes TINYINT UNSIGNED NOT NULL DEFAULT 0 AFTER pseudo_changed_at;
