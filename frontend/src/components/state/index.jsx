/* eslint-disable react-refresh/only-export-components */
import { reaction } from "mobx";
import localforage from "localforage";
import {
  Auth,
  Cart,
  Favorites,
  Menu,
  RestaurantSettings,
} from "./stores";

function getStorageKey(store) {
  const [key] = Object.keys(store.default());

  if (!key) {
    throw new Error(
      "Each persistent store must define a default() object with at least one key.",
    );
  }

  return key;
}

export class State {
  constructor() {
    this.auth = new Auth();

    // Load the shared menu from the API
    this.menu = new Menu();

    // Initialize shared restaurant settings
    this.restaurantSettings = new RestaurantSettings();

    // Pass restaurant settings and menu data to the cart store
    this.cart = new Cart(this.restaurantSettings, this.menu);

    // Keep the signed-in user's favourites in memory
    this.favorites = new Favorites();

    // Store only the shopping cart in browser storage
    // Restaurant settings are stored in the MariaDB database
    this.persistent = [this.cart].map((store) => [getStorageKey(store), store]);
  }
  register() {
    const dispose = reaction(
      () => JSON.stringify(this.persistent.map(([, store]) => store.toJSON())),
      async () => {
        try {
          await this.save();
        } catch (error) {
          console.error("state", "Failed to persist state", { error });
        }
      },
      { fireImmediately: true },
    );
    const disposeFavorites = reaction(
      () => this.auth.isAuthenticated,
      (authenticated) => {
        if (authenticated) {
          this.favorites.load().catch((error) => {
            console.error("Could not load favourites", error);
          });
        } else {
          this.favorites.clear();
        }
      },
      { fireImmediately: true },
    );

    this.disposers = [dispose, disposeFavorites];

    return () => {
      dispose();
      disposeFavorites();
      this.disposers = [];
    };
  }

  async save() {
    for (const [id, store] of this.persistent) {
      await localforage.setItem(id, JSON.parse(JSON.stringify(store.toJSON())));
    }
  }

  async hydrate() {
    // Remove tokens saved by the old localforage auth implementation.
    await localforage.removeItem("session").catch(() => {});

    for (const [id, store] of this.persistent) {
      try {
        const value = await localforage.getItem(id);

        if (value && typeof store.hydrate === "function") {
          store.hydrate(value);
        }
      } catch (error) {
        console.error("state", "Failed to hydrate store", { id, error });
      }
    }

    return this;
  }
}

export const state = new State();

export async function hydrateState() {
  await state.menu.load();
  await state.hydrate();

  // Load restaurant settings from the database
  try {
    await state.restaurantSettings.loadSettings();
  } catch (error) {
    console.error("Failed to load restaurant settings", error);
  }

  await state.auth.restore();
  state.register();
  return state;
}

export function UseApplicationState() {
  return state;
}
