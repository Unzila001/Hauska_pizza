import { state } from "@hauska/state";

const API_URL = import.meta.env?.VITE_API_URL ?? "/api";

function customerFromUser(user) {
  if (!user) return null;

  return {
    userId: user.id ?? null,
    firstName: user.firstName ?? null,
    lastName: user.lastName ?? null,
    email: user.email ?? null,
    phoneNumber: user.phoneNumber ?? null,
    address: user.address ?? user.adress ?? null,
    city: user.city ?? null,
    postalCode: user.postalCode ?? null,
  };
}

export async function createOrder() {
  if (state.cart.items.length === 0) {
    throw new Error("Your cart is empty.");
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (state.auth.authorizationHeader) {
    headers.Authorization = state.auth.authorizationHeader;
  }

  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      customer: customerFromUser(state.auth.user),
      items: state.cart.items.map(
        ({ menuItemId, quantity, size, toppingIds }) => ({
          menuItemId,
          quantity,
          size,
          toppingIds,
        }),
      ),
      comment: state.cart.comment,
      orderType: state.cart.orderType,
      totalPrice: Number((state.cart.total / 100).toFixed(2)),
    }),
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
      body?.message ??
        body?.error ??
        `Order request failed (${response.status}).`,
    );
  }

  return body;
}
