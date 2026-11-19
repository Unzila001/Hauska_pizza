import margherita from "../../assets/margherita.png";
import pepperoni from "../../assets/pepperoni.png";
import burrata from "../../assets/burrata.png";
import truffle from "../../assets/truffle.png";
import meatLover from "../../assets/meat-lover.png";
import chickenSupreme from "../../assets/chicken-supreme.png";
import bbqChicken from "../../assets/bbq-chicken.png";
import hawaiian from "../../assets/hawaiian.png";

// Pizza image array, same order as to display
export const pizzaImages = [
  margherita,
  pepperoni,
  burrata,
  truffle,
  meatLover,
  chickenSupreme,
  bbqChicken,
  hawaiian,
];

// Information for each pizza, in the same order as pizzaImages
// Each pizza is stored as an object inside the array
export const pizzas = [
  // Pizza 1: Classic Vegetarian pizza
  {
    name: "Margherita", // Name displayed on the pizza card
    description: "Tomato, mozzarella, fresh basil, olive oil.", // Ingredients
    price: "€12.90", // Price displayed on the card

    // Short category label displayed on the pizza photograph
    tag: "Classic",

    // Category used to filter pizzas
    category: "Vegetarian",
  },

  // Pizza 2: Popular pepperoni pizza
  {
    name: "Pepperoni Party",
    description: "Tomato, mozzarella, crispy pepperoni",
    price: "€15.90",
    tag: "BestSeller",
    category: "BestSellers",
  },

  // Pizza 3: Pizza with creamy burrata cheese
  {
    name: "Burrata Bliss",
    description: "Tomato, ceamy burrata, cherry tomatoes, basil.",
    price: "€17.90",
    tag: "Fan Favourite",
    category: "Something different",
  },

  // Pizza 4: Mushroom pizza with truffle flavour
  {
    name: "Truffle Shuffle",
    description: "Mushroom, parmesan, truffle oil.",
    price: "€16.90",
    tag: "Vegetarian",
    category: "Something different",
  },

  // Pizza 5: Popular meat-lover pizza
  {
    name: "Meat Lover",
    description: "Pepperoni, grounded beef, bacon, mozzarella.",
    price: "€17.90",
    tag: "Meat Lover",
    category: "BestSellers",
  },

  // Pizza 6: Chicken pizza with vegetables
  {
    name: "Chicken Supreme",
    description: "Chicken, peppers, red onion, mozzarella.",
    price: "€16.90",
    tag: "Popular",
    category: "BestSellers",
  },

  // Pizza 7: Chicken pizza with BBQ sauce
  {
    name: "BBQ Chicken",
    description: "Chicken, BBQ sauce, red onion.",
    price: "€16.50",
    tag: "Smoky",
    category: "Something different",
  },

  // Pizza 8: Classic ham and pineapple pizza
  {
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella",
    price: "€14.90",
    tag: "Classic",
    category: "Something different",
  },
];

export const drinkItems = [
  {
    id: 101,
    name: "Sprite",
    description: "0.33L",
    priceCents: 290,
    tag: "Drink",
    category: "Drinks",
    image: null,
    canColor: "#1eae55",
    canAccent: "#e9f7ef",
  },
  {
    id: 102,
    name: "Pepsi Max",
    description: "Sugar free, 0.33L",
    priceCents: 290,
    tag: "Drink",
    category: "Drinks",
    image: null,
    canColor: "#0a4fa8",
    canAccent: "#d9273c",
  },
];

// Internal catalog for the cart. The public pizza format above is kept
// exactly as the menu expects it.
const toCents = (price) =>
  Math.round(Number(price.replace("€", "").replace(",", ".")) * 100);

const menuPizzas = pizzas.map((pizza, index) => ({
  ...pizza,
  id: index + 1,
  priceCents: toCents(pizza.price),
  image: pizzaImages[index],
}));

export const menuItems = [...menuPizzas, ...drinkItems];

export function getMenuItem(id) {
  return menuItems.find((item) => item.id === Number(id)) ?? null;
}

export function formatPrice(cents) {
  return `€${(cents / 100).toFixed(2)}`;
}
