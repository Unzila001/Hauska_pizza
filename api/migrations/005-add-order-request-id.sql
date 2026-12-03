ALTER TABLE `orders`
  ADD COLUMN `requestId` CHAR(32) NULL AFTER `totalPrice`,
  ADD UNIQUE KEY `orders_request_id_unique` (`requestId`);
