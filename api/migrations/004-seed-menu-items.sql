-- Initial menu products.
INSERT IGNORE INTO `menu_items`
  (`id`, `name`, `description`, `priceCents`, `tag`, `category`, `itemType`, `image`, `canColor`, `canAccent`)
VALUES
  (1, 'Margherita', 'Tomato, mozzarella, fresh basil, olive oil.', 1290, 'Classic', 'Vegetarian', 'Pizza', '/assets/pizza/margherita.webp', NULL, NULL),
  (2, 'Pepperoni Party', 'Tomato, mozzarella, crispy pepperoni.', 1590, 'BestSeller', 'BestSellers', 'Pizza', '/assets/pizza/pepperoni.webp', NULL, NULL),
  (3, 'Burrata Bliss', 'Tomato, creamy burrata, cherry tomatoes, basil.', 1790, 'Fan Favourite', 'Something different', 'Pizza', '/assets/pizza/burrata.webp', NULL, NULL),
  (4, 'Truffle Shuffle', 'Mushroom, parmesan, truffle oil.', 1690, 'Vegetarian', 'Something different', 'Pizza', '/assets/pizza/truffle.webp', NULL, NULL),
  (5, 'Meat Lover', 'Pepperoni, ground beef, bacon, mozzarella.', 1790, 'Meat Lover', 'BestSellers', 'Pizza', '/assets/pizza/meat-lover.webp', NULL, NULL),
  (6, 'Chicken Supreme', 'Chicken, peppers, red onion, mozzarella.', 1690, 'Popular', 'BestSellers', 'Pizza', '/assets/pizza/chicken-supreme.webp', NULL, NULL),
  (7, 'BBQ Chicken', 'Chicken, BBQ sauce, red onion.', 1650, 'Smoky', 'Something different', 'Pizza', '/assets/pizza/bbq-chicken.webp', NULL, NULL),
  (8, 'Hawaiian', 'Ham, pineapple, mozzarella.', 1490, 'Classic', 'Something different', 'Pizza', '/assets/pizza/hawaiian.webp', NULL, NULL),
  (9, 'Four Cheese Dream', 'Mozzarella, gorgonzola, parmesan, goat cheese, honey.', 1690, 'Cheese Lover', 'Vegetarian', 'Pizza', '/assets/pizza/four-cheese-dream.webp', NULL, NULL),
  (10, 'Spicy Inferno', 'Tomato, mozzarella, spicy salami, jalapenos, chili flakes.', 1750, 'Spicy', 'BestSellers', 'Pizza', '/assets/pizza/spicy-inferno.webp', NULL, NULL),
  (11, 'Mediterranean Magic', 'Tomato, feta, olives, sun-dried tomatoes, red onion, oregano.', 1650, 'Mediterranean', 'Vegetarian', 'Pizza', '/assets/pizza/mediterranean-magic.webp', NULL, NULL),
  (12, 'Prosciutto Paradise', 'Tomato, mozzarella, prosciutto, arugula, parmesan.', 1890, 'Premium', 'Something different', 'Pizza', '/assets/pizza/prosciutto-paradise.webp', NULL, NULL),
  (13, 'Veggie Garden', 'Tomato, mozzarella, zucchini, bell peppers, mushrooms, spinach.', 1590, 'Fresh', 'Vegetarian', 'Pizza', '/assets/pizza/veggie-garden.webp', NULL, NULL),
  (14, 'Buffalo Blaze', 'Mozzarella, buffalo chicken, red onion, ranch sauce, spring onion.', 1790, 'Hot', 'BestSellers', 'Pizza', '/assets/pizza/buffalo-blaze.webp', NULL, NULL),
  (16, 'Nordic Salmon', 'Cream cheese, smoked salmon, red onion, capers, fresh dill.', 1990, 'Nordic', 'Something different', 'Pizza', '/assets/pizza/nordic-salmon.webp', NULL, NULL),
  (17, 'Taco Fiesta', 'Tomato, mozzarella, seasoned beef, jalapenos, corn, tortilla chips.', 1750, 'Mexican Style', 'Something different', 'Pizza', '/assets/pizza/mexican.webp', NULL, NULL),
  (18, 'Garlic Shrimp', 'Garlic cream sauce, mozzarella, shrimp, cherry tomatoes, parsley.', 1950, 'Seafood', 'Something different', 'Pizza', '/assets/pizza/garlic-shrimp.webp', NULL, NULL),
  (19, 'Sweet Heat', 'Tomato, mozzarella, spicy salami, hot honey, chili, basil.', 1790, 'Sweet & Spicy', 'BestSellers', 'Pizza', '/assets/pizza/sweet-heat.webp', NULL, NULL),
  (101, 'Sprite', '0.33L', 290, 'Drink', 'Drinks', 'Drink', '/assets/drinks/sprite.webp', '#1eae55', '#e9f7ef'),
  (102, 'Pepsi Max', 'Sugar free, 0.33L', 290, 'Drink', 'Drinks', 'Drink', '/assets/drinks/pepsi-max.webp', '#0a4fa8', '#d9273c'),
  (103, 'Fanta Orange', '0.33L', 290, 'Drink', 'Drinks', 'Drink', '/assets/drinks/fanta-orange.webp', '#f07800', '#ffd166'),
  (104, 'Coca-Cola', '0.33L', 290, 'Drink', 'Drinks', 'Drink', '/assets/drinks/coca-cola.webp', '#c62828', '#f4d7d7'),
  (105, 'Sparkling Water', '0.5L', 250, 'Drink', 'Drinks', 'Drink', '/assets/drinks/sparkling-water.webp', '#4c9ac2', '#d9eff8'),
  (107, 'Orange Juice', '0.25L', 320, 'Drink', 'Drinks', 'Drink', '/assets/drinks/orange-juice.webp', '#e87922', '#ffe0b5');
