export function decodeJwt(token) {
  if (typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const bytes = Uint8Array.from(atob(padded), (char) =>
      char.charCodeAt(0),
    );
    const payload = JSON.parse(new TextDecoder().decode(bytes));

    return payload && typeof payload === "object" ? payload : null;
  } catch {
    return null;
  }
}

export function getExpiresAt(claims) {
  return typeof claims?.exp === "number" ? claims.exp * 1000 : null;
}

export function userFromClaims(claims) {
  if (!claims) return null;

  const user = {
    id: claims.sub ?? claims.userId ?? claims.id ?? null,
    firstName: claims.firstName ?? claims.given_name ?? null,
    lastName: claims.lastName ?? claims.family_name ?? null,
    email: claims.email ?? null,
    userType: claims.userType ?? null,
  };

  return Object.values(user).some((value) => value !== null) ? user : null;
}
