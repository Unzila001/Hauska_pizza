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

  static conflict(message) {
    return new ApiError(409, message);
  }

  static unavailable(message) {
    return new ApiError(503, message);
  }
}
