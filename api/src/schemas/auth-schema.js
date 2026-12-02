import { z } from "zod";

const requiredString = (label, max) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `Use ${max} characters or fewer.`);

const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .min(1, "Email is required.")
  .email("Enter a valid email address.")
  .max(254, "Use 254 characters or fewer.");

const phoneNumber = z
  .string({ error: "Phone number is required." })
  .trim()
  .min(1, "Phone number is required.")
  .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number.")
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }, "Enter a valid phone number.");

export const loginSchema = z.object({
  email,
  password: z
    .string({ error: "Password is required." })
    .min(1, "Password is required."),
  rememberMe: z.boolean().default(false),
});

export const registerSchema = z.object({
  firstName: requiredString("First name", 50),
  lastName: requiredString("Last name", 50),
  email,
  phoneNumber,
  address: requiredString("Address", 100),
  city: requiredString("City", 50),
  postalCode: z
    .string({ error: "Postal code is required." })
    .trim()
    .regex(/^\d{5}$/, "Enter a 5-digit postal code."),
  password: z
    .string({ error: "Password is required." })
    .min(8, "Use at least 8 characters.")
    .refine(
      (value) => Buffer.byteLength(value) <= 72,
      "Use 72 bytes or fewer.",
    ),
  rememberMe: z.boolean().default(false),
});

export const profileSchema = registerSchema
  .omit({
    password: true,
    rememberMe: true,
  })
  .partial()
  .refine(
    (details) => Object.keys(details).length > 0,
    "Provide at least one profile field to update.",
  );

export const changePasswordSchema = z.object({
  currentPassword: z
    .string({ error: "Current password is required." })
    .min(1, "Current password is required."),
  newPassword: z
    .string({ error: "New password is required." })
    .min(8, "Use at least 8 characters.")
    .refine(
      (value) => Buffer.byteLength(value) <= 72,
      "Use 72 bytes or fewer.",
    ),
});
