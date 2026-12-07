CREATE TABLE IF NOT EXISTS `favorites` (
  `userId` INT NOT NULL,
  `menuItemId` INT NOT NULL,
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`userId`, `menuItemId`),
  KEY `favorites_menu_item_idx` (`menuItemId`),
  CONSTRAINT `favorites_user_fk`
    FOREIGN KEY (`userId`) REFERENCES `user` (`ID`) ON DELETE CASCADE,
  CONSTRAINT `favorites_menu_item_fk`
    FOREIGN KEY (`menuItemId`) REFERENCES `menu_items` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
