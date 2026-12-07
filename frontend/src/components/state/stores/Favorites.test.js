import { describe, expect, it } from "vitest";
import { Favorites } from "./Favorites";

function fakeResponse(body, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    async text() {
      return body === null ? "" : JSON.stringify(body);
    },
  };
}

describe("Favorites store", () => {
  it("loads favourite ids from the API", async () => {
    const requests = [];
    const store = new Favorites({
      apiUrl: "http://api.test",
      fetchImpl: async (url, options) => {
        requests.push({ url, options });
        return fakeResponse({ favoriteIds: [2, 1] });
      },
    });

    await store.load();

    expect(store.ids).toEqual([2, 1]);
    expect(store.count).toBe(2);
    expect(store.has(2)).toBe(true);
    expect(requests[0].url).toBe("http://api.test/favorites");
    expect(requests[0].options.credentials).toBe("include");
  });

  it("adds and removes favourites without reloading the page", async () => {
    const requests = [];
    const store = new Favorites({
      apiUrl: "http://api.test",
      fetchImpl: async (url, options) => {
        requests.push({ url, method: options.method });
        return fakeResponse({
          favoriteIds: options.method === "POST" ? [1, 2] : [2],
        });
      },
    });

    await store.toggle(1);
    expect(store.ids).toEqual([1, 2]);
    expect(requests[0]).toEqual({
      url: "http://api.test/favorites/1",
      method: "POST",
    });

    await store.toggle(1);
    expect(store.ids).toEqual([2]);
    expect(requests[1]).toEqual({
      url: "http://api.test/favorites/1",
      method: "DELETE",
    });
  });

  it("rolls back an optimistic change when the request fails", async () => {
    const store = new Favorites({
      apiUrl: "http://api.test",
      fetchImpl: async () =>
        fakeResponse({ message: "Unable to update favourites." }, {
          ok: false,
          status: 500,
        }),
    });
    store.ids = [1];

    await expect(store.toggle(1)).rejects.toThrow(
      "Unable to update favourites.",
    );

    expect(store.ids).toEqual([1]);
  });
});
