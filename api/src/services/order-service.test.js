import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { OrderService } from "./order-service.js";

function createService(order) {
  const orderModel = {
    async findByIdWithItems(id) {
      return id === order?.id ? order : null;
    },
  };

  return new OrderService(orderModel, {}, {}, {});
}

describe("OrderService.getOrder", () => {
  const order = {
    id: 5,
    userId: 1,
    customer: "Test User",
    email: "test@example.com",
    phoneNumber: "+358 40 123 4567",
    address: "Testikatu 1",
    city: "Helsinki",
    postalCode: "00100",
    comment: "No onions",
    orderType: "delivery",
    status: "pending",
    amount: 25.8,
    itemCount: 2,
    createdAt: "2026-12-08T10:00:00.000Z",
    updatedAt: "2026-12-08T10:00:00.000Z",
    items: [
      {
        id: 10,
        menuItemId: 1,
        name: "Margherita",
        quantity: 2,
        size: 1,
        toppingIds: [],
        lineTotal: 2580,
      },
    ],
  };

  it("returns items and totals for the owning customer", async () => {
    const service = createService(order);
    const result = await service.getOrder({ sub: "1" }, 5);

    assert.equal(result.id, 5);
    assert.equal(result.comment, "No onions");
    assert.equal(result.items.length, 1);

    for (const field of [
      "userId",
      "customer",
      "firstName",
      "lastName",
      "email",
      "phoneNumber",
      "address",
      "city",
      "postalCode",
    ]) {
      assert.equal(field in result, false, `${field} should not be exposed`);
    }
  });

  it("rejects orders that belong to another customer", async () => {
    const service = createService(order);

    await assert.rejects(() => service.getOrder({ sub: "2" }, 5), {
      status: 404,
    });
  });

  it("rejects missing orders", async () => {
    const service = createService(order);

    await assert.rejects(() => service.getOrder({ sub: "1" }, 999), {
      status: 404,
    });
  });
});
