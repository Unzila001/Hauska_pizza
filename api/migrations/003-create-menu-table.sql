CREATE TABLE IF NOT EXISTS `menu_items` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `description` VARCHAR(255) NOT NULL,
  `priceCents` INT NOT NULL,
  `tag` VARCHAR(50) NULL,
  `category` VARCHAR(50) NOT NULL,
  `itemType` VARCHAR(20) NOT NULL,
  `image` VARCHAR(255) NULL,
  `canColor` VARCHAR(20) NULL,
  `canAccent` VARCHAR(20) NULL,
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `menu_items_type_idx` (`itemType`),
  KEY `menu_items_category_idx` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
