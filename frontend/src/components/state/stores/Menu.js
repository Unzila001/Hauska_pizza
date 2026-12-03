import { action, computed, makeObservable, observable } from "mobx";

const API_URL = import.meta.env?.VITE_API_URL ?? "/api";

export class Menu {
  items = [];
  status = "idle";
  error = null;

  constructor({
    apiUrl = API_URL,
    fetchImpl = globalThis.fetch,
  } = {}) {
    this.apiUrl = String(apiUrl).replace(/\/+$/, "");
    this.fetchImpl =
      typeof fetchImpl === "function" ? fetchImpl.bind(globalThis) : fetchImpl;

    makeObservable(this, {
      items: observable,
      status: observable,
      error: observable,
      pizzas: computed,
      drinks: computed,
      load: action,
      upsertItem: action,
      removeItem: action,
      setError: action,
    });
  }

  get pizzas() {
    return this.items.filter((item) => item.itemType === "Pizza");
  }

  get drinks() {
    return this.items.filter((item) => item.itemType === "Drink");
  }

  getItem(id) {
    return this.items.find((item) => item.id === Number(id)) ?? null;
  }

  upsertItem(item) {
    const index = this.items.findIndex((entry) => entry.id === item.id);

    if (index === -1) {
      this.items = [...this.items, item];
    } else {
      this.items = this.items.map((entry) =>
        entry.id === item.id ? item : entry,
      );
    }
  }

  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== Number(id));
  }

  async load() {
    this.status = "loading";
    this.error = null;

    try {
      const response = await this.fetchImpl(`${this.apiUrl}/menu`, {
        headers: { Accept: "application/json" },
      });
      const text = await response.text();
      let body = null;

      if (text) {
        try {
          body = JSON.parse(text);
        } catch {
          body = null;
        }
      }

      if (!response.ok) {
        throw new Error(
          body?.message ?? `Menu request failed (${response.status}).`,
        );
      }

      this.items = Array.isArray(body?.items) ? body.items : [];
      this.status = "ready";
      return this.items;
    } catch (error) {
      this.items = [];
      this.status = "error";
      this.setError(
        error instanceof Error ? error.message : "Unable to load the menu.",
      );
      return [];
    }
  }

  setError(message) {
    this.error = message;
  }
}
