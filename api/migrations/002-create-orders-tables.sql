CREATE TABLE IF NOT EXISTS `orders` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NULL,
  `firstName` VARCHAR(50) NULL,
  `lastName` VARCHAR(50) NULL,
  `email` VARCHAR(254) NULL,
  `phoneNumber` VARCHAR(20) NULL,
  `adress` VARCHAR(100) NULL,
  `city` VARCHAR(50) NULL,
  `postalCode` VARCHAR(10) NULL,
  `comment` TEXT NULL,
  `orderType` VARCHAR(20) NOT NULL DEFAULT 'delivery',
  `status` VARCHAR(20) NOT NULL DEFAULT 'pending',
  `totalPrice` DECIMAL(10,2) NOT NULL,
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `orders_status_idx` (`status`),
  KEY `orders_created_at_idx` (`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `order_items` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `orderId` INT NOT NULL,
  `menuItemId` INT NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  `size` INT NULL,
  `toppingIds` JSON NULL,
  PRIMARY KEY (`id`),
  KEY `order_items_order_id_idx` (`orderId`),
  CONSTRAINT `order_items_order_fk`
    FOREIGN KEY (`orderId`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
