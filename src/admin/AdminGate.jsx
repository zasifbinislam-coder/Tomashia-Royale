import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, KeyRound } from 'lucide-react';
import Button from '../components/Button.jsx';

/**
 * AdminGate — soft passcode protection for the admin area.
 *
 * Front-end only. This is NOT real security — anyone with the bundle can
 * read the passcode. Treat it as a polite "do not enter" sign, not a door.
 * Replace with a real backend-issued session once the API exists.
 *
 * Default passcode: "royale"  (also accepts the legacy "admin" for convenience)
 * Auth survives reload via sessionStorage; cleared on tab close.
 */
const SESSION_KEY = 'trf.admin.session';
const VALID_PASSCODES = ['royale', 'admin'];

export function isAuthed() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function signOut() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

export default function AdminGate({ onAuthed }) {
  const [pass, setPass] = useState('');
  const [error, setError] = useState(null);

  function onSubmit(e) {
    e.preventDefault();
    if (VALID_PASSCODES.includes(pass.trim().toLowerCase())) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setError(null);
      onAuthed?.();
    } else {
      setError('Wrong password. Please try again.');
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
            className="w-full bg-transparent py-3 text-sm text-cream placeholder:text-cream/30 focus:outline-none"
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
          <Button type="submit" variant="light">
            Sign In
          </Button>
          <p className="text-xs text-cream/40">
            Hint: try <code className="rounded bg-cream/10 px-1.5 py-0.5">royale</code>
          </p>
        </div>
      </motion.form>
    </section>
  );
}
