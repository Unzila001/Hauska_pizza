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

export function fetchAdminOrder(orderId) {
  return request(`/admin/orders/${orderId}`);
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

export function createMenuItem(item) {
  return request("/admin/menu", {
    method: "POST",
    body: JSON.stringify(item),
  });
}

export function updateMenuItem(id, item) {
  return request(`/admin/menu/${id}`, {
    method: "PATCH",
    body: JSON.stringify(item),
  });
}

export function deleteMenuItem(id) {
  return request(`/admin/menu/${id}`, {
    method: "DELETE",
  });
}

export async function uploadMenuImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${API_URL}/admin/uploads/menu`, {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json" },
    body: formData,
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
        `Image upload failed (${response.status}).`,
    );
  }

  return body?.image ?? null;
}

// Retrieve restaurant settings from the database
export function fetchRestaurantSettings() {
  return request("/settings");
}

// Save restaurant settings to the database
export function updateRestaurantSettings(settings) {
  return request("/admin/settings", {
    method: "PATCH",
    body: JSON.stringify(settings),
  });
}
