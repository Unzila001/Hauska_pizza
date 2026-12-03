import { ApiError } from "../errors/api-error.js";

const COLUMN_ALIASES = {
  id: ["ID", "id", "user_id"],
  firstName: ["firstName"],
  lastName: ["lastName"],
  email: ["email"],
  phoneNumber: ["phoneNumber", "phone"],
  address: ["adress", "address"],
  city: ["city"],
  postalCode: ["postalcode", "postalCode", "postal_code"],
  passwordHash: ["hash", "passwordHash", "password"],
  userType: ["userType", "user_type"],
  point: ["point", "points"],
  favorite: ["Favorite", "favorite", "favorites"],
};

const REQUIRED_DEFAULTS = {
  userType: (column) => (/char|text|enum/i.test(column.type) ? "customer" : 1),
  point: () => 0,
  favorite: (column) => (/json|char|text/i.test(column.type) ? "[]" : 0),
};

function jsonValue(value) {
  return typeof value === "bigint" ? Number(value) : value;
}

export class UserModel {
  #database;
  #table;
  #columnsPromise;

  constructor(database, { table = process.env.DB_USER_TABLE || "user" } = {}) {
    this.#database = database;
    this.#table = /^[A-Za-z0-9_]+$/.test(table) ? table : "user";
  }

  async findByEmail(email) {
    const columns = await this.#getColumns();

    if (!columns.email) {
      throw ApiError.unavailable(
        `The "${this.#table}" table has no email column.`,
      );
    }

    const rows = await this.#database.query(
      `SELECT * FROM \`${this.#table}\` WHERE \`${columns.email.name}\` = ? LIMIT 1`,
      [email],
    );

    if (!rows[0]) return null;

    return {
      user: this.#toPublicUser(rows[0], columns),
      passwordHash: this.#readColumn(rows[0], columns, "passwordHash"),
    };
  }

  async findById(id) {
    const columns = await this.#getColumns();

    if (!columns.id) return null;

    const rows = await this.#database.query(
      `SELECT * FROM \`${this.#table}\` WHERE \`${columns.id.name}\` = ? LIMIT 1`,
      [id],
    );

    return rows[0] ? this.#toPublicUser(rows[0], columns) : null;
  }

  async listAll() {
    const columns = await this.#getColumns();
    const orderBy = columns.id
      ? `ORDER BY \`${columns.id.name}\``
      : "";
    const rows = await this.#database.query(
      `SELECT * FROM \`${this.#table}\` ${orderBy}`,
    );

    return rows.map((row) => this.#toPublicUser(row, columns));
  }

  async findPasswordHashById(id) {
    const columns = await this.#getColumns();

    if (!columns.id || !columns.passwordHash) return null;

    const rows = await this.#database.query(
      `SELECT \`${columns.passwordHash.name}\` FROM \`${this.#table}\` WHERE \`${columns.id.name}\` = ? LIMIT 1`,
      [id],
    );

    return rows[0] ? rows[0][columns.passwordHash.name] : null;
  }

  async create(details) {
    const columns = await this.#getColumns();

    if (!columns.email || !columns.passwordHash) {
      throw ApiError.unavailable(
        `The "${this.#table}" table needs email and hash/password columns.`,
      );
    }

    const values = {
      firstName: details.firstName,
      lastName: details.lastName,
      email: details.email,
      phoneNumber: details.phoneNumber,
      address: details.address,
      city: details.city,
      postalCode: details.postalCode,
      passwordHash: details.passwordHash,
    };

    const entries = Object.entries(values)
      .filter(
        ([key, value]) => columns[key] && value !== undefined && value !== null,
      )
      .map(([key, value]) => [columns[key].name, value]);

    // Fill profile columns that the registration form does not collect when
    // the database requires a value and has no default
    for (const [key, fallback] of Object.entries(REQUIRED_DEFAULTS)) {
      const column = columns[key];

      if (column && !column.nullable && !column.hasDefault) {
        entries.push([column.name, fallback(column)]);
      }
    }

    const names = entries.map(([name]) => `\`${name}\``).join(", ");
    const placeholders = entries.map(() => "?").join(", ");

    const result = await this.#database.query(
      `INSERT INTO \`${this.#table}\` (${names}) VALUES (${placeholders})`,
      entries.map(([, value]) => value),
    );

    if (!result.affectedRows) {
      throw ApiError.internal("The user could not be created.");
    }

    return this.findById(result.insertId);
  }

  async updatePasswordHash(userId, passwordHash) {
    const columns = await this.#getColumns();

    if (!columns.id || !columns.passwordHash) return false;

    const result = await this.#database.query(
      `UPDATE \`${this.#table}\` SET \`${columns.passwordHash.name}\` = ? WHERE \`${columns.id.name}\` = ?`,
      [passwordHash, userId],
    );

    return result.affectedRows > 0;
  }

  async updateProfile(userId, details) {
    const columns = await this.#getColumns();
    const values = {
      firstName: details.firstName,
      lastName: details.lastName,
      email: details.email,
      phoneNumber: details.phoneNumber,
      address: details.address,
      city: details.city,
      postalCode: details.postalCode,
    };
    const entries = Object.entries(values)
      .filter(
        ([key, value]) => columns[key] && value !== undefined && value !== null,
      )
      .map(([key, value]) => [columns[key].name, value]);

    if (!columns.id || entries.length === 0) {
      return this.findById(userId);
    }

    const assignments = entries.map(([name]) => `\`${name}\` = ?`).join(", ");

    await this.#database.query(
      `UPDATE \`${this.#table}\` SET ${assignments} WHERE \`${columns.id.name}\` = ?`,
      [...entries.map(([, value]) => value), userId],
    );

    return this.findById(userId);
  }

  async #getColumns() {
    if (!this.#columnsPromise) {
      this.#columnsPromise = this.#loadColumns().catch((error) => {
        // Try again on the next request if the database was unavailable.
        this.#columnsPromise = undefined;
        throw error;
      });
    }

    return this.#columnsPromise;
  }

  async #loadColumns() {
    const rows = await this.#database.query(
      `SHOW COLUMNS FROM \`${this.#table}\``,
    );
    const fields = new Map(
      rows.map((row) => [String(row.Field).toLowerCase(), row]),
    );
    const columns = {};

    for (const [key, aliases] of Object.entries(COLUMN_ALIASES)) {
      const field = aliases
        .map((alias) => fields.get(alias.toLowerCase()))
        .find((value) => value !== undefined);

      if (!field) continue;

      columns[key] = {
        name: field.Field,
        type: String(field.Type ?? ""),
        nullable: field.Null === "YES",
        hasDefault:
          field.Default !== null ||
          /auto_increment/i.test(String(field.Extra ?? "")),
      };
    }

    return columns;
  }

  #readColumn(row, columns, key) {
    const column = columns[key];

    if (column && Object.hasOwn(row, column.name)) {
      return row[column.name];
    }

    // Fall back to a case-insensitive match if the SELECT returned a name
    // with different casing from SHOW COLUMNS.
    const aliases = COLUMN_ALIASES[key] ?? [];
    const match = Object.keys(row).find((name) =>
      aliases.some((alias) => alias.toLowerCase() === name.toLowerCase()),
    );

    return match ? row[match] : null;
  }

  #toPublicUser(row, columns) {
    const postalCode = this.#readColumn(row, columns, "postalCode");
    const phoneNumber = this.#readColumn(row, columns, "phoneNumber");

    return {
      id: jsonValue(this.#readColumn(row, columns, "id")),
      firstName: this.#readColumn(row, columns, "firstName"),
      lastName: this.#readColumn(row, columns, "lastName"),
      email: this.#readColumn(row, columns, "email"),
      phoneNumber:
        phoneNumber === null || phoneNumber === undefined
          ? phoneNumber
          : String(phoneNumber),
      address: this.#readColumn(row, columns, "address"),
      city: this.#readColumn(row, columns, "city"),
      postalCode:
        postalCode === null || postalCode === undefined
          ? postalCode
          : String(postalCode).padStart(5, "0"),
      userType: jsonValue(this.#readColumn(row, columns, "userType")),
    };
  }
}
