import "dotenv/config";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { existsSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import swaggerUi from "swagger-ui-express";
import { ZodError } from "zod";
import { ApiError } from "./src/errors/api-error.js";
import { runMigrations } from "./src/database/migrator.js";
import { openApiDocument } from "./src/openapi.js";
import apiRouter from "./src/routes/index.js";
import { isFeatureEnabled } from "./src/utils/feature-flag.js";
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

const frontendDirectory = process.env.FRONTEND_DIR
  ? resolve(process.env.FRONTEND_DIR)
  : fileURLToPath(new URL("./public", import.meta.url));
const frontendIndex = join(frontendDirectory, "index.html");
const hasFrontend = existsSync(frontendIndex);

const allowedOrigins = (
  process.env.CORS_ORIGIN ?? "http://localhost:5173,http://127.0.0.1:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Interactive API documentation is enabled by default. Set
// ENABLE_API_DOCS=false in api/.env to keep /api/docs and
// /api/openapi.json out of production.
const apiDocsEnabled = isFeatureEnabled(process.env.ENABLE_API_DOCS);

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(compression());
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

function isSameOrigin(origin, req) {
  try {
    return new URL(origin).host === req.get("host");
  } catch {
    return false;
  }
}

const unsafeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);
app.use((req, res, next) => {
  if (!unsafeMethods.has(req.method)) return next();

  const origin = req.headers.origin;
  if (
    origin &&
    !isSameOrigin(origin, req) &&
    !allowedOrigins.includes(origin)
  ) {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }

  return next();
});

app.use("/api/v1", apiRouter);

if (apiDocsEnabled) {
  app.get("/api/openapi.json", (req, res) => {
    res.json(openApiDocument);
  });

  app.use(
    "/api/docs",
    swaggerUi.serve,
    swaggerUi.setup(openApiDocument, {
      customSiteTitle: "Hauska Pizza API documentation",
      swaggerOptions: {
        deepLinking: true,
        displayRequestDuration: true,
        persistAuthorization: true,
        tryItOutEnabled: true,
        withCredentials: true,
      },
    }),
  );
}

if (hasFrontend) {
  app.use(
    "/assets",
    express.static(join(frontendDirectory, "assets"), {
      maxAge: "1y",
      immutable: true,
    }),
  );

  app.use(
    express.static(frontendDirectory, {
      index: false,
      maxAge: "1h",
    }),
  );

  // Let React Router handle client-side routes, but keep API/file 404s intact
  app.use((req, res, next) => {
    const isApiRequest =
      req.path === "/api" || req.path.startsWith("/api/");
    const isUploadRequest =
      req.path === "/uploads" || req.path.startsWith("/uploads/");

    if (
      req.method !== "GET" ||
      isApiRequest ||
      isUploadRequest ||
      extname(req.path)
    ) {
      return next();
    }

    return res.sendFile(frontendIndex, {
      headers: { "Cache-Control": "no-cache" },
    });
  });
}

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
  if (hasFrontend) {
    console.log(`Serving frontend from ${frontendDirectory}`);
  }

  console.log(`Hauska Pizza API running at http://localhost:${port}/api/v1`);
});
