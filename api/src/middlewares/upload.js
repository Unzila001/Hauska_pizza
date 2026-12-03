import multer from "multer";
import { ApiError } from "../errors/api-error.js";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter(req, file, callback) {
    if (!allowedMimeTypes.has(file.mimetype)) {
      return callback(
        new ApiError(
          400,
          "Only JPEG, PNG and WebP images are allowed. GIF and video files are not allowed.",
        ),
      );
    }

    return callback(null, true);
  },
});

function uploadMenuImage(req, res, next) {
  upload.single("image")(req, res, (error) => {
    if (!error) return next();

    if (error instanceof ApiError) {
      return next(error);
    }

    if (error.code === "LIMIT_FILE_SIZE") {
      return next(new ApiError(400, "Image must be 5 MB or smaller."));
    }

    return next(new ApiError(400, error.message || "Image upload failed."));
  });
}

export { uploadMenuImage };
