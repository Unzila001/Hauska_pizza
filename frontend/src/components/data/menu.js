const pizzaAsset = (filename) =>
  `${import.meta.env.BASE_URL}assets/pizza/${filename}`;

const margherita = pizzaAsset("margherita.webp");
const pepperoni = pizzaAsset("pepperoni.webp");
const burrata = pizzaAsset("burrata.webp");
const truffle = pizzaAsset("truffle.webp");
const meatLover = pizzaAsset("meat-lover.webp");
const chickenSupreme = pizzaAsset("chicken-supreme.webp");
const bbqChicken = pizzaAsset("bbq-chicken.webp");
const hawaiian = pizzaAsset("hawaiian.webp");
const fourCheeseDream = pizzaAsset("four-cheese-dream.webp");
const spicyInferno = pizzaAsset("spicy-inferno.webp");
const mediterraneanMagic = pizzaAsset("mediterranean-magic.webp");
const prosciuttoParadise = pizzaAsset("prosciutto-paradise.webp");
const veggieGarden = pizzaAsset("veggie-garden.webp");
const buffaloBlaze = pizzaAsset("buffalo-blaze.webp");
const nordicSalmon = pizzaAsset("nordic-salmon.webp");
const garlicShrimp = pizzaAsset("garlic-shrimp.webp");
const sweetHeat = pizzaAsset("sweet-heat.webp");
const mexican = pizzaAsset("mexican.webp");

const drinkAsset = (filename) =>
  `${import.meta.env.BASE_URL}assets/drinks/${filename}`;

const cocaCola = drinkAsset("coca-cola.webp");
const pepsiMax = drinkAsset("pepsi-max.webp");
const fantaOrange = drinkAsset("fanta-orange.webp");
const sprite = drinkAsset("sprite.webp");
const sparklingWater = drinkAsset("sparkling-water.webp");
const orangeJuice = drinkAsset("orange-juice.webp");

// Information for each pizza. Images are attached by name so adding a pizza
// without a matching asset does not shift the images for later entries.
const pizzaCatalog = [
  {
    id: 1,
    name: "Margherita",
    description: "Tomato, mozzarella, fresh basil, olive oil.",
    price: "€12.90",
    tag: "Classic",
    category: "Vegetarian",
    image: margherita,
  },
  {
    id: 2,
    name: "Pepperoni Party",
    description: "Tomato, mozzarella, crispy pepperoni.",
    price: "€15.90",
    tag: "BestSeller",
    category: "BestSellers",
    image: pepperoni,
  },
  {
    id: 3,
    name: "Burrata Bliss",
    description: "Tomato, creamy burrata, cherry tomatoes, basil.",
    price: "€17.90",
    tag: "Fan Favourite",
    category: "Something different",
    image: burrata,
  },
  {
    id: 4,
    name: "Truffle Shuffle",
    description: "Mushroom, parmesan, truffle oil.",
    price: "€16.90",
    tag: "Vegetarian",
    category: "Something different",
    image: truffle,
  },
  {
    id: 5,
    name: "Meat Lover",
    description: "Pepperoni, ground beef, bacon, mozzarella.",
    price: "€17.90",
    tag: "Meat Lover",
    category: "BestSellers",
    image: meatLover,
  },
  {
    id: 6,
    name: "Chicken Supreme",
    description: "Chicken, peppers, red onion, mozzarella.",
    price: "€16.90",
    tag: "Popular",
    category: "BestSellers",
    image: chickenSupreme,
  },
  {
    id: 7,
    name: "BBQ Chicken",
    description: "Chicken, BBQ sauce, red onion.",
    price: "€16.50",
    tag: "Smoky",
    category: "Something different",
    image: bbqChicken,
  },
  {
    id: 8,
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella.",
    price: "€14.90",
    tag: "Classic",
    category: "Something different",
    image: hawaiian,
  },

  // Pizza 9
  {
    id: 9,
    name: "Four Cheese Dream",
    description: "Mozzarella, gorgonzola, parmesan, goat cheese, honey.",
    price: "€16.90",
    tag: "Cheese Lover",
    category: "Vegetarian",
    image: fourCheeseDream,
  },

  // Pizza 10
  {
    id: 10,
    name: "Spicy Inferno",
    description: "Tomato, mozzarella, spicy salami, jalapenos, chili flakes.",
    price: "€17.50",
    tag: "Spicy",
    category: "BestSellers",
    image: spicyInferno,
  },

  // Pizza 11
  {
    id: 11,
    name: "Mediterranean Magic",
    description:
      "Tomato, feta, olives, sun-dried tomatoes, red onion, oregano.",
    price: "€16.50",
    tag: "Mediterranean",
    category: "Vegetarian",
    image: mediterraneanMagic,
  },

  // Pizza 12
  {
    id: 12,
    name: "Prosciutto Paradise",
    description: "Tomato, mozzarella, prosciutto, arugula, parmesan.",
    price: "€18.90",
    tag: "Premium",
    category: "Something different",
    image: prosciuttoParadise,
  },

  // Pizza 13
  {
    id: 13,
    name: "Veggie Garden",
    description:
      "Tomato, mozzarella, zucchini, bell peppers, mushrooms, spinach.",
    price: "€15.90",
    tag: "Fresh",
    category: "Vegetarian",
    image: veggieGarden,
  },

  // Pizza 14
  {
    id: 14,
    name: "Buffalo Blaze",
    description:
      "Mozzarella, buffalo chicken, red onion, ranch sauce, spring onion.",
    price: "€17.90",
    tag: "Hot",
    category: "BestSellers",
    image: buffaloBlaze,
  },

  // Pizza 16
  {
    id: 16,
    name: "Nordic Salmon",
    description: "Cream cheese, smoked salmon, red onion, capers, fresh dill.",
    price: "€19.90",
    tag: "Nordic",
    category: "Something different",
    image: nordicSalmon,
  },

  // Pizza 17
  {
    id: 17,
    name: "Taco Fiesta",
    description:
      "Tomato, mozzarella, seasoned beef, jalapenos, corn, tortilla chips.",
    price: "€17.50",
    tag: "Mexican Style",
    category: "Something different",
    image: mexican,
  },

  // Pizza 18
  {
    id: 18,
    name: "Garlic Shrimp",
    description:
      "Garlic cream sauce, mozzarella, shrimp, cherry tomatoes, parsley.",
    price: "€19.50",
    tag: "Seafood",
    category: "Something different",
    image: garlicShrimp,
  },

  // Pizza 19
  {
    id: 19,
    name: "Sweet Heat",
    description: "Tomato, mozzarella, spicy salami, hot honey, chili, basil.",
    price: "€17.90",
    tag: "Sweet & Spicy",
    category: "BestSellers",
    image: sweetHeat,
  },
];

export const pizzas = pizzaCatalog.map((pizza, index) => ({
  ...pizza,
  id: pizza.id ?? index - 7,
}));

export const pizzaImages = pizzas.map((pizza) => pizza.image ?? null);

export const drinkItems = [
  {
    id: 101,
    name: "Sprite",
    description: "0.33L",
    priceCents: 290,
    tag: "Drink",
    category: "Drinks",
    canColor: "#1eae55",
    canAccent: "#e9f7ef",
    image: sprite,
  },
  {
    id: 102,
    name: "Pepsi Max",
    description: "Sugar free, 0.33L",
    priceCents: 290,
    tag: "Drink",
    category: "Drinks",
    canColor: "#0a4fa8",
    canAccent: "#d9273c",
    image: pepsiMax,
  },
  {
    id: 103,
    name: "Fanta Orange",
    description: "0.33L",
    priceCents: 290,
    tag: "Drink",
    category: "Drinks",
    canColor: "#f07800",
    canAccent: "#ffd166",
    image: fantaOrange,
  },
  {
    id: 104,
    name: "Coca-Cola",
    description: "0.33L",
    priceCents: 290,
    tag: "Drink",
    category: "Drinks",
    canColor: "#c62828",
    canAccent: "#f4d7d7",
    image: cocaCola,
  },
  {
    id: 105,
    name: "Sparkling Water",
    description: "0.5L",
    priceCents: 250,
    tag: "Drink",
    category: "Drinks",
    canColor: "#4c9ac2",
    canAccent: "#d9eff8",
    image: sparklingWater,
  },
  {
    id: 107,
    name: "Orange Juice",
    description: "0.25L",
    priceCents: 320,
    tag: "Drink",
    category: "Drinks",
    canColor: "#e87922",
    canAccent: "#ffe0b5",
    image: orangeJuice,
  },
];

// Internal catalog for the cart. The public pizza format above is kept
// exactly as the menu expects it.
const toCents = (price) =>
  Math.round(Number(price.replace("€", "").replace(",", ".")) * 100);

const menuPizzas = pizzas.map((pizza) => ({
  ...pizza,
  priceCents: toCents(pizza.price),
  image: pizza.image ?? null,
}));

export const menuItems = [...menuPizzas, ...drinkItems];

export function getMenuItem(id) {
  return menuItems.find((item) => item.id === Number(id)) ?? null;
}

export function formatPrice(cents) {
  return `€${(cents / 100).toFixed(2)}`;
}
