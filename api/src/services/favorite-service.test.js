import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FavoriteService } from "./favorite-service.js";

function createService({ menuExists = true } = {}) {
  const calls = [];
  const favoriteModel = {
    async listForUser(userId) {
      calls.push(["list", userId]);
      return [3, 1];
    },
    async add(userId, menuItemId) {
      calls.push(["add", userId, menuItemId]);
    },
    async remove(userId, menuItemId) {
      calls.push(["remove", userId, menuItemId]);
    },
  };
  const menuModel = {
    async findById(id) {
      return menuExists ? { id } : null;
    },
  };

  return { service: new FavoriteService(favoriteModel, menuModel), calls };
}

describe("FavoriteService", () => {
  it("returns the user's favourite menu item ids", async () => {
    const { service } = createService();

    assert.deepEqual(await service.list(7), [3, 1]);
  });

  it("adds a favourite only when the menu item exists", async () => {
    const { service, calls } = createService();

    assert.deepEqual(await service.add(7, 3), [3, 1]);
    assert.deepEqual(calls, [
      ["add", 7, 3],
      ["list", 7],
    ]);

    const missing = createService({ menuExists: false });
    await assert.rejects(() => missing.service.add(7, 999), {
      status: 404,
    });
  });

  it("removes a favourite", async () => {
    const { service, calls } = createService();

    assert.deepEqual(await service.remove(7, 3), [3, 1]);
    assert.deepEqual(calls, [
      ["remove", 7, 3],
      ["list", 7],
    ]);
  });
});
