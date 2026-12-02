const API_URL = import.meta.env?.VITE_API_URL ?? "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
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
        `Admin request failed (${response.status}).`,
    );
  }

  return body;
}

export function fetchAdminOrders() {
  return request("/admin/orders");
}

export function fetchAdminCustomers() {
  return request("/admin/customers");
}

export function updateOrderStatus(orderId, status) {
  return request(`/admin/orders/${orderId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
