/* eslint-disable react-refresh/only-export-components */
import { reaction } from "mobx";
import localforage from "localforage";
import { Auth, Cart } from "./stores";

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
    this.cart = new Cart();
    this.persistent = [this.cart].map((store) => [
      getStorageKey(store),
      store,
    ]);
    this.disposers = [];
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

    this.disposers = [dispose];

    return () => {
      dispose();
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
  await state.hydrate();
  await state.auth.restore();
  state.register();
  return state;
}

export function UseApplicationState() {
  return state;
}
