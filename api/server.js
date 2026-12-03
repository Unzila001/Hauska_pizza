import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { ZodError } from "zod";
import { ApiError } from "./src/errors/api-error.js";
import { runMigrations } from "./src/database/migrator.js";
import apiRouter from "./src/routes/index.js";
import {
  ensureUploadsDirectory,
  uploadsDirectory,
} from "./src/utils/uploads.js";

const port = Number(process.env.PORT || 3000);
const requiredVariables = [
  "DB_HOST",
  "DB_USER",
  "DB_PASSWORD",
  "DB_NAME",
  "JWT_SECRET",
];
const missingVariables = requiredVariables.filter((variable) => {
  if (variable === "DB_PASSWORD") {
    return process.env[variable] === undefined;
  }

  return !process.env[variable];
});

if (missingVariables.length > 0) {
  console.warn(
    `[config] Missing: ${missingVariables.join(", ")}. Create api/.env from api/.env.example, then restart the API.`,
  );
}

const app = express();

const allowedOrigins = (
  process.env.CORS_ORIGIN ?? "http://localhost:5173,http://127.0.0.1:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "100kb" }));
app.use("/uploads", express.static(uploadsDirectory, { maxAge: "1d" }));

const unsafeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);
app.use((req, res, next) => {
  if (!unsafeMethods.has(req.method)) return next();

  const origin = req.headers.origin;
  if (origin && !allowedOrigins.includes(origin)) {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }

  return next();
});

app.use("/api/v1", apiRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err instanceof ZodError) {
    const flattened = err.flatten();
    const errors = flattened.fieldErrors;
    const message =
      flattened.formErrors[0] ??
      Object.values(errors).flat()[0] ??
      "Please check the submitted details.";

    return res.status(400).json({ message, errors });
  }

  if (err instanceof ApiError) {
    if (err.status >= 500) {
      console.error(err);
    }

    const message =
      err.status === 500 ? "Internal server error." : err.message;

    return res.status(err.status).json({
      message,
      ...(err.errors ? { errors: err.errors } : {}),
    });
  }

  console.error(err);

  const status = Number(err.status) || 500;
  const message = status < 500 ? err.message : "Internal server error.";

  return res.status(status).json({ message });
});

try {
  await runMigrations();
  await ensureUploadsDirectory();
} catch (error) {
  console.error(`[startup] Database migration failed: ${error.message}`);
  process.exit(1);
}

app.listen(port, () => {
  console.log(`Hauska Pizza API running at http://localhost:${port}/api/v1`);
});
