/**
 * POST /api/admin/logout
 * Clears the trf_admin cookie. Always returns 200 so callers don't
 * need to handle the "weren't signed in anyway" case.
 */

import { clearSession } from "../_lib/session.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  clearSession(res);
  return res.status(200).json({ ok: true });
}
