import { action, computed, makeObservable, observable } from "mobx";

export class Auth {
  user = null;
  status = "loading";
  error = null;

  constructor({
    apiUrl = import.meta.env?.VITE_API_URL,
    fetchImpl = globalThis.fetch,
  } = {}) {
    if (!apiUrl) {
      throw new Error("VITE_API_URL is not configured.");
    }

    this.apiUrl = apiUrl.replace(/\/+$/, "");
    // Validate that current env has fetch function, because we need to be able to test auth
    this.fetchImpl =
      typeof fetchImpl === "function" ? fetchImpl.bind(globalThis) : fetchImpl;

    makeObservable(this, {
      user: observable,
      status: observable,
      error: observable,
      isAuthenticated: computed,
      isAdmin: computed,
      login: action,
      register: action,
      logout: action,
      restore: action,
      updateUser: action,
      updateProfile: action,
      changePassword: action,
      setLoading: action,
      setError: action,
      setUser: action,
      clearUser: action,
    });
  }

  get isAuthenticated() {
    return this.status === "authenticated";
  }

  get isAdmin() {
    return Boolean(this.isAuthenticated && this.user?.isAdmin);
  }

  async login(credentials, { rememberMe = false } = {}) {
    return this.#authenticate("/auth/login", {
      ...credentials,
      rememberMe: Boolean(rememberMe),
    });
  }

  async register(details, { rememberMe = false } = {}) {
    return this.#authenticate("/auth/register", {
      ...details,
      rememberMe: Boolean(rememberMe),
    });
  }

  logout() {
    this.clearUser();

    this.#request("/auth/logout", { method: "POST" }).catch((error) => {
      console.error("Could not clear the server session", error);
    });
  }

  async restore() {
    this.setLoading();

    try {
      const response = await this.#request("/auth/me");
      const body = await this.#readResponse(response);

      if (response.status === 401) {
        this.clearUser();
        return null;
      }

      if (!response.ok) {
        throw new Error(this.#errorMessage(body, response));
      }

      const user = body?.user;

      if (!user) {
        throw new Error("The server response did not include a user.");
      }

      this.setUser(user);
      return user;
    } catch {
      this.clearUser();
      return null;
    }
  }

  updateUser(user) {
    if (!this.isAuthenticated) return;

    this.user = user;
  }

  async updateProfile(details) {
    try {
      const response = await this.#request("/auth/me", {
        method: "PATCH",
        body: JSON.stringify(details),
      });
      const body = await this.#readResponse(response);

      if (!response.ok) {
        throw new Error(this.#errorMessage(body, response));
      }

      const user = body?.user;

      if (!user) {
        throw new Error("The server response did not include a user.");
      }

      this.setUser(user);
      return user;
    } catch (error) {
      this.setError(error);
      throw error;
    }
  }

  setLoading() {
    this.status = "loading";
    this.error = null;
  }

  setError(error) {
    this.status = this.user ? "authenticated" : "anonymous";
    this.error = error instanceof Error ? error.message : String(error);
  }

  setUser(user) {
    this.user = user;
    this.status = "authenticated";
    this.error = null;
  }

  clearUser() {
    this.user = null;
    this.status = "anonymous";
    this.error = null;
  }

  async changePassword({ currentPassword, newPassword }) {
    const response = await this.#request("/auth/password", {
      method: "PATCH",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const body = await this.#readResponse(response);

    if (!response.ok) {
      throw new Error(this.#errorMessage(body, response));
    }

    return body;
  }

  async #authenticate(path, payload) {
    this.setLoading();

    try {
      const response = await this.#request(path, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const body = await this.#readResponse(response);

      if (!response.ok) {
        throw new Error(this.#errorMessage(body, response));
      }

      const user = body?.user;

      if (!user) {
        throw new Error("The server response did not include a user.");
      }

      this.setUser(user);
      return user;
    } catch (error) {
      this.setError(error);
      throw error;
    }
  }

  #request(path, options = {}) {
    if (typeof this.fetchImpl !== "function") {
      throw new Error("Fetch is not available in this environment.");
    }

    return this.fetchImpl(`${this.apiUrl}${path}`, {
      credentials: "include",
      ...options,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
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
}
