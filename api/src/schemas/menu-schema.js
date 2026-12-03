import { z } from "zod";

const menuItemSchema = z.object({
  name: z
    .string({ error: "Item name is required." })
    .trim()
    .min(1, "Item name is required.")
    .max(100, "Use 100 characters or fewer."),
  description: z
    .string({ error: "Description is required." })
    .trim()
    .min(1, "Description is required.")
    .max(255, "Use 255 characters or fewer."),
  priceCents: z
    .number({ error: "Price is required." })
    .int("Price must be a whole number of cents.")
    .positive("Price must be greater than zero.")
    .max(100000, "Price is too high."),
  tag: z.string().trim().max(50).optional().nullable(),
  category: z
    .string({ error: "Category is required." })
    .trim()
    .min(1, "Category is required.")
    .max(50, "Use 50 characters or fewer."),
  itemType: z.enum(["Pizza", "Drink"]),
  image: z.string().trim().max(255).optional().nullable(),
  canColor: z.string().trim().max(20).optional().nullable(),
  canAccent: z.string().trim().max(20).optional().nullable(),
});

export const createMenuItemSchema = menuItemSchema;
export const updateMenuItemSchema = menuItemSchema;
