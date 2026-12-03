import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ADMIN_USER_TYPE, isAdminUser } from "./admin-access.js";

describe("isAdminUser", () => {
  it("accepts users with the admin user type", () => {
    assert.equal(isAdminUser({ userType: ADMIN_USER_TYPE }), true);
    assert.equal(isAdminUser({ userType: "2" }), true);
  });

  it("rejects customers and missing users", () => {
    assert.equal(isAdminUser({ userType: 1 }), false);
    assert.equal(isAdminUser(null), false);
  });
});
