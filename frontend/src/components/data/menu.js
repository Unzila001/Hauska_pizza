import margherita from "../../assets/margherita.webp";
import pepperoni from "../../assets/pepperoni.webp";
import burrata from "../../assets/burrata.webp";
import truffle from "../../assets/truffle.webp";
import meatLover from "../../assets/meat-lover.webp";
import chickenSupreme from "../../assets/chicken-supreme.webp";
import bbqChicken from "../../assets/bbq-chicken.webp";
import hawaiian from "../../assets/hawaiian.webp";
import fourCheeseDream from "../../assets/four-cheese-dream.webp";
import spicyInferno from "../../assets/spicy-inferno.webp";
import mediterraneanMagic from "../../assets/mediterranean-magic.webp";
import prosciuttoParadise from "../../assets/prosciutto-paradise.webp";
import veggieGarden from "../../assets/veggie-garden.webp";
import buffaloBlaze from "../../assets/buffalo-blaze.webp";
import nordicSalmon from "../../assets/nordic-salmon.webp";
import garlicShrimp from "../../assets/garlic-shrimp.webp";
import sweetHeat from "../../assets/sweet-heat.webp";
import greekGoddess from "../../assets/greek-goddess.webp";

// Information for each pizza. Images are attached by name so adding a pizza
// without a matching asset does not shift the images for later entries.
const pizzaCatalog = [
  {
    id: 23,
    name: "Margherita",
    description: "Tomato, mozzarella, fresh basil, olive oil.",
    price: "€12.90",
    tag: "Classic",
    category: "Vegetarian",
    image: margherita,
  },
  {
    id: 24,
    name: "Pepperoni Party",
    description: "Tomato, mozzarella, crispy pepperoni.",
    price: "€15.90",
    tag: "BestSeller",
    category: "BestSellers",
    image: pepperoni,
  },
  {
    id: 25,
    name: "Burrata Bliss",
    description: "Tomato, creamy burrata, cherry tomatoes, basil.",
    price: "€17.90",
    tag: "Fan Favourite",
    category: "Something different",
    image: burrata,
  },
  {
    id: 26,
    name: "Truffle Shuffle",
    description: "Mushroom, parmesan, truffle oil.",
    price: "€16.90",
    tag: "Vegetarian",
    category: "Something different",
    image: truffle,
  },
  {
    id: 27,
    name: "Meat Lover",
    description: "Pepperoni, ground beef, bacon, mozzarella.",
    price: "€17.90",
    tag: "Meat Lover",
    category: "BestSellers",
    image: meatLover,
  },
  {
    id: 28,
    name: "Chicken Supreme",
    description: "Chicken, peppers, red onion, mozzarella.",
    price: "€16.90",
    tag: "Popular",
    category: "BestSellers",
    image: chickenSupreme,
  },
  {
    id: 29,
    name: "BBQ Chicken",
    description: "Chicken, BBQ sauce, red onion.",
    price: "€16.50",
    tag: "Smoky",
    category: "Something different",
    image: bbqChicken,
  },
  {
    id: 30,
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella.",
    price: "€14.90",
    tag: "Classic",
    category: "Something different",
    image: hawaiian,
  },

  // Pizza 9
  {
    name: "Four Cheese Dream",
    description: "Mozzarella, gorgonzola, parmesan, goat cheese, honey.",
    price: "€16.90",
    tag: "Cheese Lover",
    category: "Vegetarian",
    image: fourCheeseDream,
  },

  // Pizza 10
  {
    name: "Spicy Inferno",
    description: "Tomato, mozzarella, spicy salami, jalapenos, chili flakes.",
    price: "€17.50",
    tag: "Spicy",
    category: "BestSellers",
    image: spicyInferno,
  },

  // Pizza 11
  {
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
    name: "Prosciutto Paradise",
    description: "Tomato, mozzarella, prosciutto, arugula, parmesan.",
    price: "€18.90",
    tag: "Premium",
    category: "Something different",
    image: prosciuttoParadise,
  },

  // Pizza 13
  {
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
    name: "Buffalo Blaze",
    description:
      "Mozzarella, buffalo chicken, red onion, ranch sauce, spring onion.",
    price: "€17.90",
    tag: "Hot",
    category: "BestSellers",
    image: buffaloBlaze,
  },

  // Pizza 15
  {
    name: "Pesto Perfection",
    description:
      "Basil pesto, mozzarella, cherry tomatoes, pine nuts, parmesan.",
    price: "€16.90",
    tag: "Fresh",
    category: "Vegetarian",
  },

  // Pizza 16
  {
    name: "Nordic Salmon",
    description: "Cream cheese, smoked salmon, red onion, capers, fresh dill.",
    price: "€19.90",
    tag: "Nordic",
    category: "Something different",
    image: nordicSalmon,
  },

  // Pizza 17
  {
    name: "Taco Fiesta",
    description:
      "Tomato, mozzarella, seasoned beef, jalapenos, corn, tortilla chips.",
    price: "€17.50",
    tag: "Mexican Style",
    category: "Something different",
  },

  // Pizza 18
  {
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
    name: "Sweet Heat",
    description: "Tomato, mozzarella, spicy salami, hot honey, chili, basil.",
    price: "€17.90",
    tag: "Sweet & Spicy",
    category: "BestSellers",
    image: sweetHeat,
  },

  // Pizza 20
  {
    name: "Greek Goddess",
    description: "Tomato, feta, spinach, black olives, artichokes, red onion.",
    price: "€16.90",
    tag: "Greek Style",
    category: "Vegetarian",
    image: greekGoddess,
  },

  // Pizza 21
  {
    name: "Carbonara Pizza",
    description:
      "Cream sauce, mozzarella, crispy bacon, parmesan, egg, black pepper.",
    price: "€17.90",
    tag: "Italian Twist",
    category: "Something different",
  },

  // Pizza 22
  {
    name: "Pulled Pork Heaven",
    description:
      "BBQ sauce, mozzarella, pulled pork, pickled red onion, cheddar.",
    price: "€18.50",
    tag: "Smoky",
    category: "BestSellers",
  },

  // Pizza 23
  {
    name: "Forest Feast",
    description:
      "Cream sauce, wild mushrooms, goat cheese, thyme, caramelized onion.",
    price: "€18.90",
    tag: "Gourmet",
    category: "Vegetarian",
  },

  // Pizza 24
  {
    name: "Tuna Twist",
    description: "Tomato, mozzarella, tuna, red onion, black olives, oregano.",
    price: "€15.90",
    tag: "Classic",
    category: "Something different",
  },

  // Pizza 25
  {
    name: "Chorizo Explosion",
    description:
      "Tomato, mozzarella, chorizo, roasted red peppers, smoked paprika.",
    price: "€17.50",
    tag: "Smoky & Spicy",
    category: "BestSellers",
  },

  // Pizza 26
  {
    name: "Autumn Harvest",
    description: "Cream sauce, roasted pumpkin, goat cheese, walnuts, sage.",
    price: "€17.90",
    tag: "Seasonal",
    category: "Vegetarian",
  },

  // Pizza 27
  {
    name: "Steakhouse Special",
    description:
      "Mozzarella, sliced steak, caramelized onion, mushrooms, garlic sauce.",
    price: "€20.90",
    tag: "Premium",
    category: "BestSellers",
  },

  // Pizza 28
  {
    name: "Caprese Crush",
    description:
      "Tomato, fresh mozzarella, cherry tomatoes, basil, balsamic glaze.",
    price: "€15.90",
    tag: "Italian Classic",
    category: "Vegetarian",
  },

  // Pizza 29
  {
    name: "Kebab King",
    description:
      "Tomato, mozzarella, kebab meat, red onion, jalapenos, garlic sauce.",
    price: "€17.90",
    tag: "Fan Favourite",
    category: "BestSellers",
  },

  // Pizza 30
  {
    name: "Fig & Honey",
    description:
      "Cream sauce, goat cheese, fresh figs, walnuts, arugula, honey.",
    price: "€19.50",
    tag: "Gourmet",
    category: "Something different",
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
