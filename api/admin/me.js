/**
 * GET /api/admin/me
 *
 * Returns 200 { ok: true } if a valid trf_admin cookie is present,
 * 401 otherwise. Used by the client to decide whether to render the
 * admin shell or send the user to AdminGate.
 */

import { readSession } from "../_lib/session.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const session = await readSession(req);
  if (!session) return res.status(401).json({ ok: false });
  return res.status(200).json({ ok: true });
}
