import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeatureEnabled } from "./feature-flag.js";

describe("isFeatureEnabled", () => {
  it("is enabled when the setting is missing or empty", () => {
    assert.equal(isFeatureEnabled(undefined), true);
    assert.equal(isFeatureEnabled(null), true);
    assert.equal(isFeatureEnabled(""), true);
    assert.equal(isFeatureEnabled("   "), true);
  });

  it("treats common false values as disabled", () => {
    for (const value of ["FALSE", "false", "0", "NO", "off", " false "]) {
      assert.equal(isFeatureEnabled(value), false, value);
    }
  });

  it("keeps true values enabled", () => {
    for (const value of ["TRUE", "true", "1", "YES", "on"]) {
      assert.equal(isFeatureEnabled(value), true, value);
    }
  });
});
