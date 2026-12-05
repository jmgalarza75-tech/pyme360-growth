CREATE TABLE pyme360_rural_followup (
  request_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  fingerprint CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  lead_id BIGINT UNSIGNED NULL,
  score TINYINT UNSIGNED NOT NULL,
  received_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  delivery_state ENUM('pending','uncertain','delivered','conflict') NOT NULL DEFAULT 'pending',
  notion_page CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NULL,
  email_sent BOOLEAN NULL,
  next_check_at DATETIME NULL,
  PRIMARY KEY (request_id),
  UNIQUE KEY (lead_id),
  KEY (delivery_state, received_at)
) ENGINE=InnoDB;
