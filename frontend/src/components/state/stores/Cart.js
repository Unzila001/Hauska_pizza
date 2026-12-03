import { action, computed, makeObservable, observable } from "mobx";

const CART_TTL = 8 * 60 * 60 * 1000;

export class Cart {
  items = [];
  comment = "";
  orderType = "delivery";
  expiresAt = null;

  constructor(restaurantSettings, menu) {
    // Access shared restaurant settings and menu data
    this.restaurantSettings = restaurantSettings;
    this.menu = menu;

    makeObservable(this, {
      items: observable,
      comment: observable,
      orderType: observable,
      expiresAt: observable,
      itemCount: computed,
      subtotal: computed,
      deliveryFee: computed,
      total: computed,
      addItem: action,
      increment: action,
      decrement: action,
      removeItem: action,
      setComment: action,
      setOrderType: action,
      clear: action,
      completeOrder: action,
      hydrate: action,
    });
  }

  default() {
    return {
      cart: undefined,
    };
  }

  get itemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  get subtotal() {
    return this.items.reduce((total, item) => {
      const menuItem = this.menu.getItem(item.menuItemId);
      return total + (menuItem?.priceCents ?? 0) * item.quantity;
    }, 0);
  }

  get deliveryFee() {
    // Apply the delivery fee from restaurant settings
    return this.items.length > 0 && this.orderType === "delivery"
      ? this.restaurantSettings.deliveryFee
      : 0;
  }

  get total() {
    return this.subtotal + this.deliveryFee;
  }

  addItem(menuItemId, options = {}) {
    this.#ensureActive();

    const menuItem = this.menu.getItem(menuItemId);
    if (!menuItem) return;

    //TODO: Update the toppings according to the sql table later on
    const size = Number(options.size ?? 1);
    const toppingIds = [...(options.toppingIds ?? [])]
      .map(Number)
      .sort((a, b) => a - b);
    const lineId = this.#createLineId(menuItem.id, size, toppingIds);
    const existing = this.items.find((item) => item.lineId === lineId);

    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({
        lineId,
        menuItemId: menuItem.id,
        quantity: 1,
        size,
        toppingIds,
      });
    }

    this.#refreshExpiry();
  }

  increment(lineId) {
    this.#ensureActive();

    const item = this.items.find((line) => line.lineId === lineId);
    if (!item) return;

    item.quantity += 1;
    this.#refreshExpiry();
  }

  decrement(lineId) {
    this.#ensureActive();

    const item = this.items.find((line) => line.lineId === lineId);
    if (!item) return;

    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      this.items = this.items.filter((line) => line.lineId !== lineId);
    }

    this.#refreshExpiry();
  }

  removeItem(lineId) {
    this.#ensureActive();
    this.items = this.items.filter((line) => line.lineId !== lineId);
    this.#refreshExpiry();
  }

  setComment(comment) {
    this.#ensureActive();
    this.comment = String(comment);
    this.#refreshExpiry();
  }

  setOrderType(orderType) {
    this.#ensureActive();
    this.orderType = orderType === "pickup" ? "pickup" : "delivery";
    this.#refreshExpiry();
  }

  clear() {
    this.items = [];
    this.comment = "";
    this.orderType = "delivery";
    this.expiresAt = null;
  }

  completeOrder(orderedQuantities) {
    this.items = this.items.filter((line) => {
      const remaining = line.quantity - (orderedQuantities.get(line) ?? 0);
      if (remaining <= 0) return false;

      line.quantity = remaining;
      return true;
    });

    if (this.items.length === 0) this.clear();
  }

  hydrate(data) {
    const cart = data?.cart ?? data;

    if (!cart?.items?.length) {
      this.clear();
      return;
    }

    if (cart.expiresAt && cart.expiresAt <= Date.now()) {
      this.clear();
      return;
    }

    const items = cart.items
      .filter((item) => item && this.menu.getItem(item.menuItemId))
      .map((item) => {
        const menuItemId = Number(item.menuItemId);
        const size = Number(item.size ?? 1);
        const toppingIds = Array.isArray(item.toppingIds)
          ? item.toppingIds.map(Number)
          : [];
        const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));

        return {
          lineId:
            item.lineId ?? this.#createLineId(menuItemId, size, toppingIds),
          menuItemId,
          quantity,
          size,
          toppingIds,
        };
      });

    if (items.length === 0) {
      this.clear();
      return;
    }

    this.items = items;
    this.comment = typeof cart.comment === "string" ? cart.comment : "";
    this.orderType = cart.orderType === "pickup" ? "pickup" : "delivery";
    this.expiresAt =
      typeof cart.expiresAt === "number"
        ? cart.expiresAt
        : Date.now() + CART_TTL;
  }

  toJSON() {
    return {
      cart:
        this.items.length > 0
          ? {
              items: this.items.map((item) => ({
                ...item,
                toppingIds: [...item.toppingIds],
              })),
              comment: this.comment,
              orderType: this.orderType,
              expiresAt: this.expiresAt,
            }
          : undefined,
    };
  }

  #createLineId(menuItemId, size, toppingIds) {
    return `${menuItemId}:${size}:${toppingIds.join(",")}`;
  }

  #ensureActive() {
    if (this.expiresAt !== null && this.expiresAt <= Date.now()) {
      this.clear();
    }
  }

  #refreshExpiry() {
    this.expiresAt = this.items.length > 0 ? Date.now() + CART_TTL : null;
  }
}
