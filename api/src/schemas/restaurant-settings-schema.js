import { z } from "zod";

// Validate opening and closing times (HH:MM)
const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Time must be in HH:MM format");

// Validate restaurant settings
export const updateRestaurantSettingsSchema = z.object({
  // Restaurant information
  restaurantName: z.string().trim().min(1).max(100),
  phoneNumber: z.string().trim().max(20),
  email: z.union([z.string().trim().email().max(254), z.literal("")]),
  address: z.string().trim().min(1).max(150),

  // Opening hours
  weekdayOpening: timeSchema,
  weekdayClosing: timeSchema,
  weekendOpening: timeSchema,
  weekendClosing: timeSchema,

  // Order settings
  isRestaurantOpen: z.boolean(),
  acceptOnlineOrders: z.boolean(),
  pickupAvailable: z.boolean(),
  deliveryAvailable: z.boolean(),

  // Preparation time in minutes
  preparationTime: z.number().int().min(1).max(1440),

  // Delivery settings (prices in cents)
  deliveryFee: z.number().int().min(0).max(100000),
  minimumOrder: z.number().int().min(0).max(100000),
});
