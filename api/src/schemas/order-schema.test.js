import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createOrderSchema,
  orderStatuses,
  updateOrderStatusSchema,
} from "./order-schema.js";

const validOrder = {
  customer: {
    firstName: "Test",
    lastName: "User",
    email: "test@example.com",
    phoneNumber: "+358 40 123 4567",
    address: "Testikatu 1",
    city: "Helsinki",
    postalCode: "00100",
  },
  items: [{ menuItemId: 1, quantity: 2, size: 1, toppingIds: [1, 2] }],
  comment: "No onions",
  orderType: "delivery",
  totalPrice: 25.8,
};

describe("createOrderSchema", () => {
  it("accepts a valid order", () => {
    const order = createOrderSchema.parse(validOrder);

    assert.equal(order.items.length, 1);
    assert.equal(order.comment, "No onions");
    assert.deepEqual(order.items[0].toppingIds, [1, 2]);
  });

  it("rejects an order without items", () => {
    assert.throws(() =>
      createOrderSchema.parse({ ...validOrder, items: [] }),
    );
  });
});

describe("updateOrderStatusSchema", () => {
  it("accepts every supported order status", () => {
    for (const status of orderStatuses) {
      assert.equal(updateOrderStatusSchema.parse({ status }).status, status);
    }
  });

  it("rejects the removed confirmed status", () => {
    assert.throws(() =>
      updateOrderStatusSchema.parse({ status: "confirmed" }),
    );
  });
});
