/**
 * POST /api/admin/login
 * Body: { password: string }
 *
 * Compares the submitted password against the bcrypt hash in
 * ADMIN_PASSWORD_HASH. On match, sets the trf_admin signed JWT cookie
 * via shared session helpers; returns 200 { ok: true }.
 *
 * On mismatch, sleeps a small random duration so timing attacks can't
 * detect "valid email + wrong password" vs "no admin configured", then
 * returns 401.
 */

import bcrypt from "bcryptjs";
import { issueSession } from "../_lib/session.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "invalid_json" });
    }
  }
  const password = (body?.password ?? "").toString();
  if (!password) return res.status(400).json({ error: "password_required" });

  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!hash) {
    // Fail closed when the operator hasn't configured the secret yet.
    // Still pad timing so the public can't fingerprint the missing env.
    await new Promise((r) => setTimeout(r, 250));
    return res
      .status(503)
      .json({ error: "admin_not_configured" });
  }

  let ok;
  try {
    ok = await bcrypt.compare(password, hash);
  } catch {
    ok = false;
  }
  if (!ok) {
    await new Promise((r) => setTimeout(r, 200 + Math.random() * 400));
    return res.status(401).json({ error: "invalid_credentials" });
  }

  try {
    await issueSession(res);
  } catch (err) {
    console.error("[/api/admin/login] session error:", err);
    return res.status(500).json({ error: "session_error" });
  }
  return res.status(200).json({ ok: true });
}
