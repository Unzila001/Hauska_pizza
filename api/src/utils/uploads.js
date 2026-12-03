import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const uploadsDirectory = fileURLToPath(
  new URL("../../uploads", import.meta.url),
);
export const menuUploadsDirectory = join(uploadsDirectory, "menu");

export async function ensureUploadsDirectory() {
  await mkdir(menuUploadsDirectory, { recursive: true });
}
