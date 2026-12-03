import { randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileTypeFromBuffer } from "file-type";
import { ApiError } from "../errors/api-error.js";
import { menuUploadsDirectory } from "../utils/uploads.js";

const extensionsByMime = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

export class UploadController {
  uploadMenuImage = async (req, res) => {
    if (!req.file) {
      throw new ApiError(400, "Image file is required.");
    }

    const detected = await fileTypeFromBuffer(req.file.buffer);
    const extension = detected
      ? extensionsByMime.get(detected.mime)
      : null;

    if (!extension) {
      throw new ApiError(
        400,
        "Only JPEG, PNG and WebP images are allowed. GIF and video files are not allowed.",
      );
    }

    const filename = `${randomUUID()}.${extension}`;
    await writeFile(join(menuUploadsDirectory, filename), req.file.buffer);

    const baseUrl = (
      process.env.PUBLIC_API_URL ?? `${req.protocol}://${req.get("host")}`
    ).replace(/\/+$/, "");

    return res.status(201).json({
      image: `${baseUrl}/uploads/menu/${filename}`,
    });
  };
}
