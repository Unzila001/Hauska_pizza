import jwt from "jsonwebtoken";
import { ApiError } from "../errors/api-error.js";
import { getSessionToken } from "../utils/session-cookie.js";

function getBearerToken(req) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  return scheme === "Bearer" ? token : null;
}

function authenticate(req, res, next) {
  const token = getSessionToken(req) ?? getBearerToken(req);

  if (!token) {
    return next(ApiError.unauthorized());
  }

  if (!process.env.JWT_SECRET) {
    return next(
      ApiError.unavailable(
        "JWT_SECRET is not configured. Add it to api/.env and restart the API.",
      ),
    );
  }

  try {
    res.locals.user = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    return next();
  } catch (error) {
    const message =
      error.name === "TokenExpiredError"
        ? "The session has expired. Please log in again."
        : "Invalid authentication token.";

    return next(ApiError.unauthorized(message));
  }
}

export { authenticate };
