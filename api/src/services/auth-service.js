import { timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ApiError } from "../errors/api-error.js";
import { isAdminUser } from "../utils/admin-access.js";

const BCRYPT_ROUNDS = 10;

export class AuthService {
  #userModel;

  constructor(userModel) {
    this.#userModel = userModel;
  }

  async login({ email, password }) {
    const account = await this.#userModel.findByEmail(email);
    const storedHash = account?.passwordHash
      ? String(account.passwordHash)
      : "";

    if (!account || !storedHash) {
      throw ApiError.unauthorized("Invalid email or password.");
    }

    const isBcrypt = /^\$2[aby]\$\d{2}\$/.test(storedHash);
    const passwordMatches = isBcrypt
      ? await bcrypt.compare(password, storedHash)
      : this.#safeEqual(storedHash, password);

    if (!passwordMatches) {
      throw ApiError.unauthorized("Invalid email or password.");
    }

    // The first version of the API stored passwords as plain text. Upgrade
    // them automatically after the first successful login.
    if (!isBcrypt) {
      try {
        const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
        await this.#userModel.updatePasswordHash(account.user.id, hash);
      } catch (error) {
        console.error("Could not upgrade the password hash:", error);
      }
    }

    return this.#session(account.user);
  }

  async register(details) {
    const existing = await this.#userModel.findByEmail(details.email);

    if (existing) {
      throw ApiError.conflict("An account with this email already exists.");
    }

    const passwordHash = await bcrypt.hash(details.password, BCRYPT_ROUNDS);

    let user;
    try {
      user = await this.#userModel.create({ ...details, passwordHash });
    } catch (error) {
      if (error?.code === "ER_DUP_ENTRY" || error?.errno === 1062) {
        throw ApiError.conflict("An account with this email already exists.");
      }

      throw error;
    }

    if (!user) {
      throw ApiError.internal("The user could not be created.");
    }

    return this.#session(user);
  }

  async getMe(claims) {
    const user = claims?.sub
      ? await this.#userModel.findById(claims.sub)
      : null;

    if (!user) {
      throw ApiError.unauthorized("Account not found.");
    }

    return this.#withAccess(user);
  }

  async updateProfile(claims, details) {
    const userId = claims?.sub;
    if (!userId) {
      throw ApiError.unauthorized();
    }

    if (Object.keys(details).length === 0) {
      return this.getMe(claims);
    }

    if (details.email !== undefined) {
      const existing = await this.#userModel.findByEmail(details.email);

      if (existing && String(existing.user.id) !== String(userId)) {
        throw ApiError.conflict("An account with this email already exists.");
      }
    }

    let user;
    try {
      user = await this.#userModel.updateProfile(userId, details);
    } catch (error) {
      if (error?.code === "ER_DUP_ENTRY" || error?.errno === 1062) {
        throw ApiError.conflict("An account with this email already exists.");
      }

      throw error;
    }

    if (!user) {
      throw ApiError.unauthorized("Account not found.");
    }

    return this.#withAccess(user);
  }

  async changePassword(claims, currentPassword, newPassword) {
    const userId = claims?.sub;

    if (!userId) {
      throw ApiError.unauthorized();
    }

    const storedHash = await this.#userModel.findPasswordHashById(userId);

    if (!storedHash) {
      throw ApiError.unauthorized("Account not found.");
    }

    const hash = String(storedHash);
    const isBcrypt = /^\$2[aby]\$\d{2}\$/.test(hash);
    const passwordMatches = isBcrypt
      ? await bcrypt.compare(currentPassword, hash)
      : this.#safeEqual(hash, currentPassword);

    if (!passwordMatches) {
      throw ApiError.unauthorized("Current password is incorrect.");
    }

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    const updated = await this.#userModel.updatePasswordHash(
      userId,
      passwordHash,
    );

    if (!updated) {
      throw ApiError.internal("The password could not be updated.");
    }

    return { message: "Password updated." };
  }

  #session(user) {
    return {
      token: this.#createToken(user),
      user: this.#withAccess(user),
    };
  }

  #withAccess(user) {
    return { ...user, isAdmin: isAdminUser(user) };
  }

  #createToken(user) {
    if (!process.env.JWT_SECRET) {
      throw ApiError.unavailable(
        "JWT_SECRET is not configured. Add it to api/.env and restart the API.",
      );
    }

    const subject = user.id ?? user.email;

    return jwt.sign(
      {
        sub:
          subject === undefined || subject === null
            ? undefined
            : String(subject),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userType: user.userType,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
    );
  }

  #safeEqual(left, right) {
    const first = Buffer.from(String(left));
    const second = Buffer.from(String(right));

    if (first.length !== second.length) return false;

    return timingSafeEqual(first, second);
  }
}
