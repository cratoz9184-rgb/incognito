-- Incognito — schéma MySQL / MariaDB (utf8mb4)
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  pseudo VARCHAR(16) NOT NULL,
  pseudo_lc VARCHAR(64) NOT NULL,
  email VARCHAR(190) NULL,
  email_lc VARCHAR(190) NULL,
  pass_hash VARCHAR(255) NOT NULL,
  avatar SMALLINT NOT NULL DEFAULT 0,
  bio VARCHAR(140) NOT NULL DEFAULT '',
  xp INT UNSIGNED NOT NULL DEFAULT 0,
  plus_until DATETIME NULL,
  stripe_customer VARCHAR(64) NULL,
  google_sub VARCHAR(40) NULL,
  pseudo_changed_at INT UNSIGNED NULL,
  pseudo_changes TINYINT UNSIGNED NOT NULL DEFAULT 0,
  banned TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL,
  last_seen DATETIME NULL,
  UNIQUE KEY u_pseudo (pseudo_lc),
  UNIQUE KEY u_email (email_lc),
  UNIQUE KEY u_google (google_sub),
  KEY k_xp (xp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_links (
  user_id INT UNSIGNED NOT NULL,
  network VARCHAR(16) NOT NULL,
  url VARCHAR(200) NOT NULL,
  PRIMARY KEY (user_id, network),
  CONSTRAINT fk_links_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS monthly_points (
  user_id INT UNSIGNED NOT NULL,
  ym CHAR(7) NOT NULL,
  points INT UNSIGNED NOT NULL DEFAULT 0,
  games INT UNSIGNED NOT NULL DEFAULT 0,
  wins INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, ym),
  KEY k_ym_points (ym, points),
  CONSTRAINT fk_mp_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS game_results (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  role VARCHAR(12) NOT NULL,
  won TINYINT(1) NOT NULL,
  points SMALLINT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL,
  KEY k_user_time (user_id, created_at),
  CONSTRAINT fk_gr_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rooms (
  code VARCHAR(8) NOT NULL PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  name VARCHAR(30) NOT NULL,
  max_players TINYINT UNSIGNED NOT NULL DEFAULT 8,
  players TINYINT UNSIGNED NOT NULL DEFAULT 1,
  voice TINYINT(1) NOT NULL DEFAULT 1,
  updated_at DATETIME NOT NULL,
  UNIQUE KEY u_room_user (user_id),
  KEY k_room_updated (updated_at),
  CONSTRAINT fk_rooms_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rate_limits (
  k CHAR(64) NOT NULL PRIMARY KEY,
  hits INT UNSIGNED NOT NULL,
  reset_at INT UNSIGNED NOT NULL,
  KEY k_reset (reset_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS stripe_events (
  id VARCHAR(80) NOT NULL PRIMARY KEY,
  received_at DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
