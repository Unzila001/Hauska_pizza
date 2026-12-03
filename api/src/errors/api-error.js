export class ApiError extends Error {
  constructor(status, message, { errors } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = Number(status);

    if (errors) {
      this.errors = errors;
    }
  }

  static unauthorized(message = "Authentication required.") {
    return new ApiError(401, message);
  }

  static forbidden(message = "Access denied.") {
    return new ApiError(403, message);
  }

  static notFound(message = "Not found.") {
    return new ApiError(404, message);
  }

  static conflict(message) {
    return new ApiError(409, message);
  }

  static unavailable(message) {
    return new ApiError(503, message);
  }

  static internal(message = "Internal server error.") {
    return new ApiError(500, message);
  }
}
