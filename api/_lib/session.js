/**
 * Shared session helpers for the admin auth endpoints.
 *
 * Session model: a single HTTP-only signed JWT cookie called
 * `trf_admin`. JWT is signed with HS256 over a 32+ char secret in
 * `ADMIN_COOKIE_SECRET`. Default TTL is 14 days. No DB involved —
 * the cookie *is* the session.
 *
 * Env:
 *   ADMIN_PASSWORD_HASH    bcrypt hash of the admin password (required)
 *   ADMIN_COOKIE_SECRET    HS256 secret, ≥ 32 chars (required)
 *   ADMIN_SESSION_DAYS     optional override, defaults to 14
 */

import { SignJWT, jwtVerify } from "jose";

const COOKIE_NAME = "trf_admin";
const DAYS = Number(process.env.ADMIN_SESSION_DAYS || 14);
const MAX_AGE = DAYS * 24 * 60 * 60;

function getSecret() {
  const s = process.env.ADMIN_COOKIE_SECRET;
  if (!s || s.length < 32) {
    throw new Error("ADMIN_COOKIE_SECRET missing or < 32 chars");
  }
  return new TextEncoder().encode(s);
}

export async function issueSession(res, payload = {}) {
  const token = await new SignJWT({ ...payload, scope: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("tomashia-royale")
    .setExpirationTime(`${DAYS}d`)
    .sign(getSecret());

  const parts = [
    `${COOKIE_NAME}=${token}`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    `Max-Age=${MAX_AGE}`,
  ];
  res.setHeader("Set-Cookie", parts.join("; "));
}

export function clearSession(res) {
  const parts = [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  res.setHeader("Set-Cookie", parts.join("; "));
}

export async function readSession(req) {
  try {
    const raw = req.headers.cookie || "";
    const m = raw.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
    if (!m) return null;
    const { payload } = await jwtVerify(m[1], getSecret(), {
      issuer: "tomashia-royale",
    });
    if (payload?.scope !== "admin") return null;
    return payload;
  } catch {
    return null;
  }
}
