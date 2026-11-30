export const SESSION_COOKIE = "hauska_session";

const REMEMBER_ME_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

function cookieOptions() {
  const sameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
  const secure =
    process.env.COOKIE_SECURE === "true" ||
    process.env.NODE_ENV === "production" ||
    sameSite === "none";

  return {
    httpOnly: true,
    secure,
    sameSite: ["lax", "strict", "none"].includes(sameSite) ? sameSite : "lax",
    path: "/api/v1",
  };
}

export function setSessionCookie(res, token, rememberMe = false) {
  const options = cookieOptions();

  if (rememberMe) {
    options.maxAge = REMEMBER_ME_MAX_AGE;
  }

  res.cookie(SESSION_COOKIE, token, options);
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE, cookieOptions());
}

export function getSessionToken(req) {
  return req.cookies?.[SESSION_COOKIE] ?? null;
}
