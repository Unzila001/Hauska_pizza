import { z } from "zod";
import { registerSchema } from "./auth-schema.js";

const optionalText = (max) =>
  z.string().trim().max(max).optional().nullable();

export const orderStatuses = [
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "delivery",
  "completed",
  "cancelled",
];

const customerSchema = z
  .object({
    userId: z.number().int().positive().optional().nullable(),
    firstName: optionalText(50),
    lastName: optionalText(50),
    email: z.string().trim().email().max(254).optional().nullable(),
    phoneNumber: optionalText(20),
    address: optionalText(100),
    city: optionalText(50),
    postalCode: optionalText(10),
  })
  .optional()
  .nullable();

const contactDetailsSchema = registerSchema.pick({
  firstName: true,
  lastName: true,
  email: true,
  phoneNumber: true,
});

export const orderCustomerSchemas = {
  pickup: contactDetailsSchema,
  delivery: contactDetailsSchema.extend(
    registerSchema.pick({ address: true, city: true, postalCode: true }).shape,
  ),
};

const orderItemSchema = z.object({
  menuItemId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(99),
  size: z.number().int().min(1).max(10).optional().nullable(),
  toppingIds: z.array(z.number().int().positive()).max(50).default([]),
});

export const createOrderSchema = z.object({
  customer: customerSchema,
  requestId: z.string().regex(/^[0-9a-f]{32}$/).optional(),
  requireAccount: z.boolean().default(false),
  items: z.array(orderItemSchema).min(1).max(100),
  comment: z.string().trim().max(500).optional().default(""),
  orderType: z.enum(["delivery", "pickup"]),
  totalPrice: z.number().positive().max(100000),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(orderStatuses),
});
