import margherita from "../../assets/margherita.png";
import pepperoni from "../../assets/pepperoni.png";
import burrata from "../../assets/burrata.png";
import truffle from "../../assets/truffle.png";
import meatLover from "../../assets/meat-lover.png";
import chickenSupreme from "../../assets/chicken-supreme.png";
import bbqChicken from "../../assets/bbq-chicken.png";
import hawaiian from "../../assets/hawaiian.png";

export const pizzaItems = [
  {
    id: 1,
    name: "Margherita",
    description: "Tomato, mozzarella, fresh basil, olive oil.",
    priceCents: 1290,
    tag: "Classic",
    category: "Vegetarian",
    image: margherita,
  },
  {
    id: 2,
    name: "Pepperoni Party",
    description: "Tomato, mozzarella, crispy pepperoni.",
    priceCents: 1590,
    tag: "BestSeller",
    category: "BestSellers",
    image: pepperoni,
  },
  {
    id: 3,
    name: "Burrata Bliss",
    description: "Tomato, creamy burrata, cherry tomatoes, basil.",
    priceCents: 1790,
    tag: "Fan Favourite",
    category: "Something different",
    image: burrata,
  },
  {
    id: 4,
    name: "Truffle Shuffle",
    description: "Mushroom, parmesan, truffle oil.",
    priceCents: 1690,
    tag: "Vegetarian",
    category: "Something different",
    image: truffle,
  },
  {
    id: 5,
    name: "Meat Lover",
    description: "Pepperoni, ground beef, bacon, mozzarella.",
    priceCents: 1790,
    tag: "Meat Lover",
    category: "BestSellers",
    image: meatLover,
  },
  {
    id: 6,
    name: "Chicken Supreme",
    description: "Chicken, peppers, red onion, mozzarella.",
    priceCents: 1690,
    tag: "Popular",
    category: "BestSellers",
    image: chickenSupreme,
  },
  {
    id: 7,
    name: "BBQ Chicken",
    description: "Chicken, BBQ sauce, red onion.",
    priceCents: 1650,
    tag: "Smoky",
    category: "Something different",
    image: bbqChicken,
  },
  {
    id: 8,
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella.",
    priceCents: 1490,
    tag: "Classic",
    category: "Something different",
    image: hawaiian,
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

export const menuItems = [...pizzaItems, ...drinkItems];

export function getMenuItem(id) {
  return menuItems.find((item) => item.id === Number(id)) ?? null;
}

export function formatPrice(cents) {
  return `€${(cents / 100).toFixed(2)}`;
}
