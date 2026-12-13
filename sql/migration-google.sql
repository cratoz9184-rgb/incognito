-- À exécuter UNE fois si la base a été créée avant l'ajout de la connexion Google.
ALTER TABLE users ADD COLUMN google_sub VARCHAR(40) NULL AFTER stripe_customer, ADD UNIQUE KEY u_google (google_sub);
