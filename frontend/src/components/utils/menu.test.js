import { describe, expect, it } from "vitest";
import {
  ALL_CATEGORY,
  DRINKS_CATEGORY,
  getCategoryLabel,
  getMenuCategories,
  getPizzaCategories,
} from "./menu";

const pizzas = [
  { category: "Spicy" },
  { category: "BestSellers" },
  { category: "Spicy" },
  { category: "Vegetarian" },
  { category: "Something different" },
  { category: "" },
  { category: "Drinks" },
];

describe("menu category helpers", () => {
  it("returns unique pizza categories in the preferred order", () => {
    expect(getPizzaCategories(pizzas)).toEqual([
      "BestSellers",
      "Vegetarian",
      "Something different",
      "Spicy",
    ]);
  });

  it("adds All items and Drinks around the pizza categories", () => {
    expect(getMenuCategories(pizzas)).toEqual([
      { label: "All items", value: ALL_CATEGORY },
      { label: "Best sellers", value: "BestSellers" },
      { label: "Vegetarian", value: "Vegetarian" },
      { label: "Something different", value: "Something different" },
      { label: "Spicy", value: "Spicy" },
      { label: "Drinks", value: DRINKS_CATEGORY },
    ]);
  });

  it("uses a friendly label for known categories and keeps custom names", () => {
    expect(getCategoryLabel("BestSellers")).toBe("Best sellers");
    expect(getCategoryLabel("Spicy Test")).toBe("Spicy Test");
  });
});
