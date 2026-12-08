import { state } from "@hauska/state";
import { formatPrice } from "./price";

const API_URL = (import.meta.env?.VITE_API_URL ?? "/api").replace(/\/+$/, "");

let lastAttempt;
let placingOrder = false;

export function getCheckoutWarning() {
  const { cart, restaurantSettings: settings } = state;
  const isDelivery = cart.orderType === "delivery";

  if (!settings.isRestaurantOpen) return "The restaurant is currently closed.";
  if (!settings.acceptOnlineOrders) {
    return "Online orders are temporarily paused.";
  }
  if (!(isDelivery ? settings.deliveryAvailable : settings.pickupAvailable)) {
    return "The selected order method is currently unavailable.";
  }
  if (cart.items.some((line) => !state.menu.getItem(line.menuItemId))) {
    return "An item is no longer available. Reload the page to update your cart.";
  }

  const remaining = settings.minimumOrder - cart.subtotal;
  if (isDelivery && remaining > 0) {
    return `Minimum delivery order is ${formatPrice(settings.minimumOrder)}. Add ${formatPrice(remaining)} more to continue.`;
  }

  return "";
}

function newRequestId() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4)), (word) =>
    word.toString(16).padStart(8, "0"),
  ).join("");
}

export async function createOrder(customer) {
  const { cart, auth } = state;
  if (placingOrder) throw new Error("Your order is already being placed.");
  if (cart.items.length === 0) throw new Error("Your cart is empty.");

  const warning = getCheckoutWarning();
  if (warning) throw new Error(warning);

  const quantities = new Map(cart.items.map((line) => [line, line.quantity]));
  const accountId = auth.user?.id ?? null;
  const order = {
    customer,
    requireAccount: auth.isAuthenticated,
    items: cart.items.map(({ menuItemId, quantity, size, toppingIds }) => ({
      menuItemId,
      quantity,
      size,
      toppingIds,
    })),
    comment: cart.comment,
    orderType: cart.orderType,
    totalPrice: cart.total / 100,
  };
  const details = JSON.stringify(order);

  // Reuse the request ID if the response was lost and the same order is retried.
  if (
    lastAttempt?.details !== details ||
    lastAttempt?.accountId !== accountId
  ) {
    lastAttempt = { details, accountId, requestId: newRequestId() };
  }

  placingOrder = true;
  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      credentials: order.requireAccount ? "include" : "omit",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ ...order, requestId: lastAttempt.requestId }),
    });

    if (
      response.status === 401 &&
      order.requireAccount &&
      auth.user?.id === accountId
    ) {
      auth.clearUser();
    }

    const receipt = await readOrderResponse(response);
    if (!Number.isSafeInteger(receipt?.orderId) || receipt.orderId <= 0) {
      throw new Error("Could not confirm your order number. Please try again.");
    }

    lastAttempt = null;
    cart.completeOrder(quantities);
    return receipt;
  } finally {
    placingOrder = false;
  }
}

async function readOrderResponse(response) {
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
      body?.message ??
        body?.error ??
        `Order request failed (${response.status}).`,
    );
  }

  return body;
}

export async function fetchMyOrders() {
  const response = await fetch(`${API_URL}/orders`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  const body = await readOrderResponse(response);
  return Array.isArray(body?.orders) ? body.orders : [];
}

export async function fetchMyOrder(orderId) {
  const response = await fetch(`${API_URL}/orders/${orderId}`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  const body = await readOrderResponse(response);
  return body?.order ?? null;
}
