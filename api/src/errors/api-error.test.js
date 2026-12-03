import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ApiError } from "./api-error.js";

describe("ApiError", () => {
  it("creates errors with the expected status codes", () => {
    assert.equal(ApiError.unauthorized().status, 401);
    assert.equal(ApiError.forbidden().status, 403);
    assert.equal(ApiError.notFound().status, 404);
    assert.equal(ApiError.unavailable().status, 503);
    assert.equal(ApiError.internal().status, 500);
  });

  it("keeps extra validation details", () => {
    const error = new ApiError(400, "Invalid input", {
      errors: { email: ["Email is required."] },
    });

    assert.equal(error.status, 400);
    assert.deepEqual(error.errors, { email: ["Email is required."] });
  });
});
