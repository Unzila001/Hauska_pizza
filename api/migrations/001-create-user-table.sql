CREATE TABLE IF NOT EXISTS `user` (
  `ID` INT NOT NULL AUTO_INCREMENT,
  `firstName` VARCHAR(50) NOT NULL,
  `lastName` VARCHAR(50) NOT NULL,
  `email` VARCHAR(254) NOT NULL,
  `userType` INT NOT NULL DEFAULT 1,
  `postalcode` INT NOT NULL,
  `Favorite` JSON NOT NULL,
  `phoneNumber` VARCHAR(20) NOT NULL,
  `point` INT NOT NULL DEFAULT 0,
  `city` VARCHAR(50) NOT NULL,
  `adress` VARCHAR(100) NOT NULL,
  `hash` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `user_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
