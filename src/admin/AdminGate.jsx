import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, KeyRound, Loader2 } from 'lucide-react';
import Button from '../components/Button.jsx';

/**
 * AdminGate — server-backed admin login.
 *
 * Authenticates against /api/admin/login (Vercel serverless function),
 * which compares the submitted password against a bcrypt hash in the
 * ADMIN_PASSWORD_HASH env var and issues a signed JWT cookie on
 * success. Session state lives in the HTTP-only cookie, not in
 * localStorage — clients can't fake it.
 *
 * The old `royale` / `admin` client-side passcodes are gone; this
 * module is no longer the trust boundary.
 */

let sessionAuthed = null; // module-level cache so we don't re-fetch /me on every render

/**
 * Async — resolves to true if the trf_admin cookie is valid, false
 * otherwise. Hits /api/admin/me, which returns 200 only when the JWT
 * verifies. Memoised within a tab so navigation doesn't spam the API.
 */
export async function checkAuthed() {
  if (sessionAuthed !== null) return sessionAuthed;
  try {
    const res = await fetch('/api/admin/me', { credentials: 'include' });
    sessionAuthed = res.ok;
  } catch {
    sessionAuthed = false;
  }
  return sessionAuthed;
}

/** Invalidates the cached "authed" answer; the next checkAuthed() refetches. */
export function invalidateAuth() {
  sessionAuthed = null;
}

/** Calls the logout endpoint and clears the cache. */
export async function signOut() {
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
    /* network errors don't matter — the cookie is HTTP-only and will
       expire on its own. The cache flip below is what the UI cares about. */
  }
  invalidateAuth();
}

export default function AdminGate({ onAuthed }) {
  const [pass, setPass] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // On mount, check if the cookie is already valid (e.g. user closed the
  // tab and came back). If so, skip the password prompt entirely.
  useEffect(() => {
    let alive = true;
    checkAuthed().then((ok) => {
      if (alive && ok) onAuthed?.();
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password: pass }),
      });
      if (res.ok) {
        invalidateAuth();
        await checkAuthed();
        onAuthed?.();
        return;
      }
      let data = null;
      try {
        data = await res.json();
      } catch {
        /* ignore JSON parse error — fall through to generic message */
      }
      if (res.status === 503 || data?.error === 'admin_not_configured') {
        setError(
          'Admin login is not configured yet. Set ADMIN_PASSWORD_HASH and ADMIN_COOKIE_SECRET in Vercel env.'
        );
      } else {
        setError('Wrong password. Please try again.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-charcoal-900 px-6 text-cream">
      {/* Background image */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-900/80" />
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onSubmit={onSubmit}
        className="w-full max-w-md border border-cream/15 bg-charcoal-900/60 p-10 backdrop-blur-md"
      >
        <div className="flex items-center gap-3 text-brass-300">
          <Lock size={18} strokeWidth={1.5} />
          <span className="eyebrow text-brass-300">Admin Panel</span>
        </div>

        <h1 className="mt-6 font-display text-3xl text-cream md:text-4xl">
          Welcome back.
        </h1>
        <p className="mt-3 text-sm text-cream/70">
          Enter your password to manage the store.
        </p>

        <label className="mt-10 block text-[11px] uppercase tracking-royale text-cream/60">
          Password
        </label>
        <div className="mt-3 flex items-center gap-3 border-b border-cream/30 focus-within:border-brass-300">
          <KeyRound size={16} strokeWidth={1.5} className="shrink-0 text-cream/50" />
          <input
            type="password"
            autoFocus
            value={pass}
            onChange={(e) => {
              setPass(e.target.value);
              setError(null);
            }}
            disabled={submitting}
            className="w-full bg-transparent py-3 text-sm text-cream placeholder:text-cream/30 focus:outline-none disabled:opacity-60"
            placeholder="••••••"
          />
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-xs text-red-300"
          >
            {error}
          </motion.p>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button type="submit" variant="light" disabled={submitting}>
            <span className="inline-flex items-center gap-2">
              {submitting && <Loader2 size={14} className="animate-spin" />}
              {submitting ? 'Signing in…' : 'Sign In'}
            </span>
          </Button>
        </div>
      </motion.form>
    </section>
  );
}
