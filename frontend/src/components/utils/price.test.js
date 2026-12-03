import { describe, expect, it } from "vitest";
import { formatPrice } from "./price";

describe("formatPrice", () => {
  it("formats cents as euros with two decimals", () => {
    expect(formatPrice(1290)).toBe("€12.90");
    expect(formatPrice(0)).toBe("€0.00");
  });

  it("also accepts numeric strings", () => {
    expect(formatPrice("500")).toBe("€5.00");
  });
});
