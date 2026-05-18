#!/usr/bin/env node
/**
 * scripts/hash-admin-password.mjs
 *
 * One-time helper: turn a chosen admin password into the bcrypt hash
 * that the /api/admin/login endpoint compares against. Run locally,
 * copy the output into Vercel's ADMIN_PASSWORD_HASH env var.
 *
 * Usage:
 *   node scripts/hash-admin-password.mjs MyStrongPassword123
 *
 * Cost factor 12 — ~250ms on a modern laptop. Safe against brute force
 * for any password that isn't already in the top 10k leaked-password
 * dictionaries.
 *
 * If you also want a fresh cookie secret in the same run:
 *   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
 */
import bcrypt from "bcryptjs";

const pw = process.argv[2];
if (!pw) {
  console.error("Usage: node scripts/hash-admin-password.mjs <password>");
  process.exit(1);
}
if (pw.length < 8) {
  console.error("Password must be at least 8 characters.");
  process.exit(1);
}
const hash = await bcrypt.hash(pw, 12);
console.log("\nADMIN_PASSWORD_HASH=" + hash + "\n");
console.log(
  "Paste the line above into Vercel → Project Settings → Environment Variables."
);
