import { action, computed, makeObservable, observable } from "mobx";

const API_URL = (import.meta.env?.VITE_API_URL ?? "/api").replace(/\/+$/, "");

function normalizeIds(value) {
  if (!Array.isArray(value)) return [];

  return [
    ...new Set(
      value
        .map(Number)
        .filter((id) => Number.isSafeInteger(id) && id > 0),
    ),
  ];
}

async function readResponse(response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export class Favorites {
  ids = [];
  status = "idle";
  error = null;

  constructor({ apiUrl = API_URL, fetchImpl = globalThis.fetch } = {}) {
    this.apiUrl = String(apiUrl).replace(/\/+$/, "");
    this.fetchImpl =
      typeof fetchImpl === "function" ? fetchImpl.bind(globalThis) : fetchImpl;

    makeObservable(this, {
      ids: observable,
      status: observable,
      error: observable,
      count: computed,
      load: action,
      toggle: action,
      clear: action,
    });
  }

  get count() {
    return this.ids.length;
  }

  has(menuItemId) {
    return this.ids.includes(Number(menuItemId));
  }

  async load() {
    if (this.status === "loading") return this.ids;

    this.status = "loading";
    this.error = null;

    try {
      const response = await this.fetchImpl(`${this.apiUrl}/favorites`, {
        credentials: "include",
        headers: { Accept: "application/json" },
      });
      const body = await readResponse(response);

      if (response.status === 401) {
        this.clear();
        return this.ids;
      }

      if (!response.ok) {
        throw new Error(
          body?.message ?? `Favourites request failed (${response.status}).`,
        );
      }

      this.ids = normalizeIds(body?.favoriteIds);
      this.status = "ready";
      return this.ids;
    } catch (error) {
      this.status = "error";
      this.error =
        error instanceof Error ? error.message : "Unable to load favourites.";
      throw error;
    }
  }

  async toggle(menuItemId) {
    const id = Number(menuItemId);
    const wasFavorite = this.has(id);
    const previousIds = [...this.ids];

    // Update the heart immediately, then roll back if the request fails.
    this.ids = wasFavorite
      ? this.ids.filter((favoriteId) => favoriteId !== id)
      : [...this.ids, id];
    this.error = null;

    try {
      const response = await this.fetchImpl(
        `${this.apiUrl}/favorites/${id}`,
        {
          method: wasFavorite ? "DELETE" : "POST",
          credentials: "include",
          headers: { Accept: "application/json" },
        },
      );
      const body = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          body?.message ?? `Favourites request failed (${response.status}).`,
        );
      }

      this.ids = normalizeIds(body?.favoriteIds);
      this.status = "ready";
      return !wasFavorite;
    } catch (error) {
      this.ids = previousIds;
      this.error =
        error instanceof Error
          ? error.message
          : "Unable to update favourites.";
      throw error;
    }
  }

  clear() {
    this.ids = [];
    this.status = "idle";
    this.error = null;
  }
}
