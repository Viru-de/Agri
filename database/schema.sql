-- Krishi Vigyan Kendra, Anjora, Durg (Chhattisgarh)
-- Hostinger MySQL Production Schema (InnoDB, utf8mb4)
-- Import this file via Hostinger hPanel -> phpMyAdmin -> Import,
-- or allow the Node.js Express server to auto-create tables on startup.

CREATE TABLE IF NOT EXISTS `farmer_registrations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `registration_id` VARCHAR(32) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `guardian_name` VARCHAR(100) DEFAULT '',
  `gender` VARCHAR(32) DEFAULT '',
  `age_or_dob` VARCHAR(24) DEFAULT '',
  `mobile` VARCHAR(10) NOT NULL,
  `alternate_mobile` VARCHAR(10) DEFAULT '',
  `village` VARCHAR(80) NOT NULL,
  `gram_panchayat` VARCHAR(80) NOT NULL,
  `block_name` VARCHAR(80) NOT NULL,
  `district` VARCHAR(80) NOT NULL DEFAULT 'Durg',
  `state` VARCHAR(80) NOT NULL DEFAULT 'Chhattisgarh',
  `pin_code` VARCHAR(6) NOT NULL,
  `farmer_category` ENUM('Small', 'Marginal', 'Other', 'Prefer not to say') NOT NULL DEFAULT 'Small',
  `landholding_size` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `landholding_unit` ENUM('Acre', 'Hectare') NOT NULL DEFAULT 'Acre',
  `farming_type` VARCHAR(40) NOT NULL DEFAULT 'Crop farming',
  `major_crops` JSON NOT NULL,
  `irrigation_source` VARCHAR(80) NOT NULL,
  `training_interests` JSON NOT NULL,
  `kvk_activities` JSON NOT NULL,
  `email` VARCHAR(120) DEFAULT '',
  `existing_registration_number` VARCHAR(50) DEFAULT '',
  `additional_requirements` VARCHAR(500) DEFAULT '',
  `status` ENUM('Submitted', 'Under Review', 'Verified', 'Rejected') NOT NULL DEFAULT 'Submitted',
  `consent_accepted` TINYINT(1) NOT NULL DEFAULT 1,
  `admin_notes` VARCHAR(500) DEFAULT '',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_registration_id` (`registration_id`),
  UNIQUE KEY `uniq_mobile` (`mobile`),
  KEY `idx_status` (`status`),
  KEY `idx_block` (`block_name`),
  KEY `idx_district` (`district`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(120) NOT NULL,
  `display_name` VARCHAR(100) NOT NULL DEFAULT 'KVK Administrator',
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin') NOT NULL DEFAULT 'admin',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
