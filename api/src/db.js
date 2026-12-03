import "dotenv/config";
import mariadb from "mariadb";
import { ApiError } from "./errors/api-error.js";

const requiredVariables = ["DB_HOST", "DB_USER", "DB_NAME"];
const unavailableCodes = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "EHOSTUNREACH",
  "ENOTFOUND",
  "ER_ACCESS_DENIED_ERROR",
  "ER_CON_COUNT_ERROR",
  "ER_GET_CONNECTION_TIMEOUT",
  "ER_HOST_NOT_PRIVILEGED",
  "ETIMEDOUT",
]);
const schemaCodes = new Set([
  "ER_BAD_DB_ERROR",
  "ER_BAD_FIELD_ERROR",
  "ER_NO_DEFAULT_FOR_FIELD",
  "ER_NO_SUCH_TABLE",
]);

function isMissing(name) {
  if (name === "DB_PASSWORD") {
    return process.env[name] === undefined;
  }

  return !process.env[name];
}

export class Database {
  #pool;

  constructor() {
    this.#pool = mariadb.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ...(process.env.DB_SOCKET ? { socketPath: process.env.DB_SOCKET } : {}),
      connectionLimit: 10,
    });
  }

  #assertConfigured() {
    const missing = [...requiredVariables, "DB_PASSWORD"].filter(isMissing);

    if (missing.length > 0) {
      throw ApiError.unavailable(
        `Database is not configured. Add ${missing.join(", ")} to api/.env and restart the API.`,
      );
    }
  }

  async query(sql, params) {
    this.#assertConfigured();

    try {
      return await this.#pool.query(sql, params);
    } catch (error) {
      if (unavailableCodes.has(error.code)) {
        throw ApiError.unavailable(
          "The database is unavailable. Check the DB settings in api/.env.",
        );
      }

      if (schemaCodes.has(error.code)) {
        throw ApiError.unavailable(
          "The database schema does not match the API. Check the user table columns.",
        );
      }

      throw error;
    }
  }

  async transaction(callback) {
    this.#assertConfigured();

    const connection = await this.#pool.getConnection();

    try {
      await connection.beginTransaction();
      const result = await callback(connection);
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async close() {
    await this.#pool.end();
  }
}

export const database = new Database();
