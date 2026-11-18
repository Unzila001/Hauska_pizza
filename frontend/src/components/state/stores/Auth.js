import { action, computed, makeObservable, observable } from "mobx";
import { decodeJwt, getExpiresAt, userFromClaims } from "../../utils/jwt.js";

export class Auth {
  user = null;
  token = null;
  expiresAt = null;
  rememberMe = true;
  status = "anonymous";
  error = null;

  #expiryTimer = null;

  constructor({
    apiUrl = import.meta.env?.VITE_API_URL,
    fetchImpl = globalThis.fetch,
  } = {}) {
    if (!apiUrl) {
      throw new Error("VITE_API_URL is not configured.");
    }

    this.apiUrl = apiUrl.replace(/\/+$/, "");
    this.fetchImpl =
      typeof fetchImpl === "function"
        ? fetchImpl.bind(globalThis)
        : fetchImpl;

    makeObservable(this, {
      user: observable,
      token: observable,
      expiresAt: observable,
      rememberMe: observable,
      status: observable,
      error: observable,
      isAuthenticated: computed,
      authorizationHeader: computed,
      login: action,
      register: action,
      logout: action,
      setSession: action,
      updateUser: action,
      hydrate: action,
      setLoading: action,
      setError: action,
    });

    this.#scheduleExpiry();
  }

  get isAuthenticated() {
    return this.status === "authenticated";
  }

  get authorizationHeader() {
    return this.token ? `Bearer ${this.token}` : null;
  }

  default() {
    return {
      session: undefined,
    };
  }

  async login(credentials, { rememberMe = true } = {}) {
    this.rememberMe = Boolean(rememberMe);
    return this.#authenticate("/auth/login", credentials);
  }

  async register(details) {
    this.rememberMe = true;
    return this.#authenticate("/auth/register", details);
  }

  logout() {
    this.#clearExpiryTimer();
    this.user = null;
    this.token = null;
    this.expiresAt = null;
    this.status = "anonymous";
    this.error = null;
  }

  setLoading() {
    this.status = "loading";
    this.error = null;
  }

  setError(error) {
    this.status = this.token ? "authenticated" : "anonymous";
    this.error = error instanceof Error ? error.message : String(error);
  }

  setSession(session) {
    const token =
      session?.token ?? session?.accessToken ?? session?.access_token;

    if (typeof token !== "string" || !token) {
      throw new Error("A valid authentication token is required.");
    }

    const claims = decodeJwt(token);
    if (!claims) {
      throw new Error("The authentication token is not a valid JWT.");
    }

    const expiresAt = getExpiresAt(claims);
    if (expiresAt !== null && expiresAt <= Date.now()) {
      throw new Error("The authentication token has expired.");
    }

    const normalized = {
      token,
      user: session?.user ?? userFromClaims(claims),
    };

    this.user = normalized.user;
    this.token = normalized.token;
    this.expiresAt = expiresAt;
    this.status = "authenticated";
    this.error = null;
    this.#scheduleExpiry();

    return normalized;
  }

  updateUser(user) {
    if (!this.token) return;

    this.user = user;
  }

  hydrate(data) {
    const session = data?.session ?? data;

    if (!session?.token) {
      this.logout();
      return;
    }

    this.rememberMe = true;

    try {
      this.setSession({
        token: session.token,
        user: session.user ?? null,
      });
    } catch {
      this.logout();
    }
  }

  toJSON() {
    return {
      session:
        this.token && this.rememberMe
          ? {
              token: this.token,
              user: this.user ? { ...this.user } : null,
            }
          : undefined,
    };
  }

  async #authenticate(path, payload) {
    this.setLoading();

    try {
      if (typeof this.fetchImpl !== "function") {
        throw new Error("Fetch is not available in this environment.");
      }

      const response = await this.fetchImpl(`${this.apiUrl}${path}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const body = await this.#readResponse(response);

      if (!response.ok) {
        throw new Error(this.#errorMessage(body, response));
      }

      const token = body?.token ?? body?.accessToken ?? body?.access_token;

      if (!token) {
        throw new Error(
          "The server response did not include an authentication token.",
        );
      }

      return this.setSession({ token, user: body?.user ?? null });
    } catch (error) {
      this.setError(error);
      throw error;
    }
  }

  async #readResponse(response) {
    const text = await response.text();
    if (!text) return null;

    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  #errorMessage(body, response) {
    if (typeof body?.message === "string") return body.message;
    if (typeof body?.error === "string") return body.error;
    return `Authentication request failed (${response.status}).`;
  }

  #scheduleExpiry() {
    this.#clearExpiryTimer();
    if (this.expiresAt === null) return;

    const delay = this.expiresAt - Date.now();
    if (delay <= 0) {
      this.logout();
      return;
    }

    this.#expiryTimer = setTimeout(
      () => this.#scheduleExpiry(),
      Math.min(delay + 100, 2_147_483_647),
    );
    this.#expiryTimer.unref?.();
  }

  #clearExpiryTimer() {
    if (this.#expiryTimer === null) return;

    clearTimeout(this.#expiryTimer);
    this.#expiryTimer = null;
  }
}
