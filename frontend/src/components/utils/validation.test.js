import { describe, expect, it } from "vitest";
import { validateLogin, validateRegister } from "./validation";

const validRegistration = {
  firstName: "Test",
  lastName: "User",
  email: "test@example.com",
  phoneNumber: "+358 40 123 4567",
  address: "Testikatu 1",
  city: "Helsinki",
  postalCode: "00100",
  password: "password123",
  confirmPassword: "password123",
};

describe("validateLogin", () => {
  it("accepts valid credentials", () => {
    expect(
      validateLogin({ email: "test@example.com", password: "password123" }),
    ).toEqual({});
  });

  it("reports an invalid email and missing password", () => {
    expect(validateLogin({ email: "not-an-email", password: "" })).toEqual({
      email: "Enter a valid email address.",
      password: "Password is required.",
    });
  });
});

describe("validateRegister", () => {
  it("accepts valid registration details", () => {
    expect(validateRegister(validRegistration)).toEqual({});
  });

  it("reports mismatched passwords", () => {
    expect(
      validateRegister({
        ...validRegistration,
        confirmPassword: "different-password",
      }),
    ).toEqual({
      confirmPassword: "Passwords do not match.",
    });
  });
});
