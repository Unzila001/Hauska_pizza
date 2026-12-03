-- Create the restaurant settings table
CREATE TABLE IF NOT EXISTS `restaurant_settings` (
    `id` INT NOT NULL DEFAULT 1,

    -- Restaurant information
    `restaurantName` VARCHAR(100) NOT NULL DEFAULT 'Hauska Pizza',
    `phoneNumber` VARCHAR(20) NOT NULL DEFAULT '',
    `email` VARCHAR(254) NOT NULL DEFAULT '',
    `address` VARCHAR(150) NOT NULL DEFAULT 'Kaivopiha, 00100 Helsinki',

    -- Opening hours
    `weekdayOpening` TIME NOT NULL DEFAULT '10:00:00',
    `weekdayClosing` TIME NOT NULL DEFAULT '21:00:00',
    `weekendOpening` TIME NOT NULL DEFAULT '11:00:00',
    `weekendClosing` TIME NOT NULL DEFAULT '22:00:00',

    -- Order settings
    `isRestaurantOpen` BOOLEAN NOT NULL DEFAULT TRUE,
    `acceptOnlineOrders` BOOLEAN NOT NULL DEFAULT TRUE,
    `pickupAvailable` BOOLEAN NOT NULL DEFAULT TRUE,
    `deliveryAvailable` BOOLEAN NOT NULL DEFAULT TRUE,
    `preparationTime` INT UNSIGNED NOT NULL DEFAULT 25,

    -- Delivery settings (prices in cents)
    `deliveryFee` INT UNSIGNED NOT NULL DEFAULT 290,
    `minimumOrder` INT UNSIGNED NOT NULL DEFAULT 1500,

    -- Track the last update
    `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (`id`),
    CHECK (`id` = 1)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- Insert the default restaurant settings
INSERT INTO `restaurant_settings` (`id`)
VALUES (1)
ON DUPLICATE KEY UPDATE `id` = 1;