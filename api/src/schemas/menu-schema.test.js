import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createMenuItemSchema } from "./menu-schema.js";

const validPizza = {
  name: "Test Pizza",
  description: "Tomato and cheese",
  priceCents: 1200,
  category: "Spicy Test",
  itemType: "Pizza",
  tag: "Test",
  image: null,
};

describe("createMenuItemSchema", () => {
  it("accepts a pizza with a new category", () => {
    const pizza = createMenuItemSchema.parse(validPizza);

    assert.equal(pizza.category, "Spicy Test");
    assert.equal(pizza.itemType, "Pizza");
  });

  it("rejects an unsupported item type", () => {
    assert.throws(() =>
      createMenuItemSchema.parse({
        ...validPizza,
        itemType: "Dessert",
      }),
    );
  });

  it("rejects a missing category", () => {
    assert.throws(() =>
      createMenuItemSchema.parse({
        ...validPizza,
        category: "",
      }),
    );
  });
});
