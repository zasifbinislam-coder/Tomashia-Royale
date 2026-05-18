import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings as SettingsIcon,
  ExternalLink,
  LogOut,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import AdminGate, { checkAuthed, signOut } from './AdminGate.jsx';
import { resetStore } from './store.js';
import { useLang } from '../i18n/LanguageContext.jsx';
import LanguageToggle from '../components/LanguageToggle.jsx';

/**
 * AdminLayout — the chrome around every admin page.
 *
 * Layout: persistent sidebar on the left, top bar across the top, and a
 * content area (rendered via <Outlet />) on the right. Sidebar collapses
 * into an overlay drawer below md breakpoint.
 *
 * The whole tree is guarded by <AdminGate /> — if the user isn't authed,
 * we render the gate and nothing else.
 */
/**
 * Sidebar nav. Labels are translation keys resolved at render time so
 * the sidebar switches when the operator toggles language.
 */
const NAV = [
  { to: '/admin', key: 'admin.nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', key: 'admin.nav.products', icon: Package },
  { to: '/admin/orders', key: 'admin.nav.orders', icon: ShoppingCart },
  { to: '/admin/customers', key: 'admin.nav.customers', icon: Users },
  { to: '/admin/settings', key: 'admin.nav.settings', icon: SettingsIcon },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  // 'pending' while we're still asking /api/admin/me, then true/false.
  const [authed, setAuthed] = useState('pending');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Ask the server whether the cookie is valid on every mount. The
  // cookie is HTTP-only — we have no other way to know — so the
  // initial render must be a loading state.
  useEffect(() => {
    let alive = true;
    checkAuthed().then((ok) => {
      if (alive) setAuthed(ok);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (authed === 'pending') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-charcoal-900 text-cream">
        <span className="text-xs uppercase tracking-royale opacity-60">Loading…</span>
      </div>
    );
  }

  if (!authed) {
    return <AdminGate onAuthed={() => setAuthed(true)} />;
  }

  async function handleSignOut() {
    await signOut();
    setAuthed(false);
    navigate('/');
  }

  function handleReset() {
    const ok = window.confirm(
      'Reset all demo data back to the start?\n\nThis will undo every change you have made to products and orders. You cannot undo this.'
    );
    if (!ok) return;
    resetStore();
  }

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-charcoal-800">
      {/* Sidebar — desktop */}
      <Sidebar className="hidden md:flex" onSignOut={handleSignOut} onReset={handleReset} />

      {/* Sidebar — mobile drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-charcoal-900/50 md:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-72"
            >
              <Sidebar
                className="flex h-full"
                onSignOut={handleSignOut}
                onReset={handleReset}
                onNavigate={() => setSidebarOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onMenu={() => setSidebarOpen(true)} onSignOut={handleSignOut} />
        <main className="flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sidebar                                                                    */
/* -------------------------------------------------------------------------- */

function Sidebar({ className = '', onSignOut, onReset, onNavigate }) {
  const { t } = useLang();
  return (
    <aside
      className={`w-72 shrink-0 flex-col border-r border-charcoal-900/10 bg-charcoal-900 text-cream ${className}`}
    >
      {/* Brand — name stays English (proper noun); subtitle translates */}
      <Link
        to="/admin"
        onClick={onNavigate}
        className="flex items-center gap-3 border-b border-cream/10 px-6 py-6"
      >
        <img
          src="/brand/logo.jpg"
          alt=""
          aria-hidden
          className="h-12 w-12 rounded-full object-cover ring-1 ring-brass-400/40"
        />
        <div className="leading-tight">
          <p lang="en" className="font-display text-lg">
            {t('brand.name')}
          </p>
          <p className="text-[10px] uppercase tracking-royale text-brass-300">
            {t('admin.brand')}
          </p>
        </div>
      </Link>

      {/* Language toggle */}
      <div className="border-b border-cream/10 px-4 py-3">
        <LanguageToggle light />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-6">
        <ul className="flex flex-col gap-1 px-3">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                    isActive
                      ? 'bg-cream/10 text-cream'
                      : 'text-cream/60 hover:bg-cream/5 hover:text-cream'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      size={18}
                      strokeWidth={1.5}
                      className={isActive ? 'text-brass-300' : 'text-cream/40 group-hover:text-cream/70'}
                    />
                    <span>{t(item.key)}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-cream/10 p-4">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-3 py-2.5 text-xs text-cream/60 transition-colors hover:text-cream"
        >
          <ExternalLink size={14} strokeWidth={1.5} />
          {t('admin.viewStorefront')}
        </Link>
        <button
          type="button"
          onClick={onReset}
          className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-cream/60 transition-colors hover:text-cream"
        >
          <RotateCcw size={14} strokeWidth={1.5} />
          {t('admin.reset')}
        </button>
        <button
          type="button"
          onClick={onSignOut}
          className="mt-1 flex w-full items-center gap-2 px-3 py-2.5 text-xs text-cream/60 transition-colors hover:text-cream"
        >
          <LogOut size={14} strokeWidth={1.5} />
          {t('admin.signOut')}
        </button>
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/*  Top bar                                                                    */
/* -------------------------------------------------------------------------- */

function TopBar({ onMenu, onSignOut }) {
  const { t, lang } = useLang();
  const dateLocale = lang === 'bn' ? 'bn-BD' : 'en-GB';
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-charcoal-900/10 bg-[#F5F2EC]/90 px-4 py-3 backdrop-blur md:px-8 md:py-5">
      <button
        type="button"
        aria-label={t('nav.menu')}
        onClick={onMenu}
        className="inline-flex h-10 w-10 items-center justify-center text-charcoal-800 transition-colors hover:text-charcoal-900 md:hidden"
      >
        <Menu size={20} strokeWidth={1.5} />
      </button>

      <div className="hidden flex-1 md:block">
        <p className="text-[11px] uppercase tracking-royale text-taupe-500">
          {new Date().toLocaleDateString(dateLocale, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 border border-charcoal-900/20 px-4 py-2 text-[11px] uppercase tracking-royale text-charcoal-900 transition-colors hover:border-charcoal-900 md:inline-flex"
        >
          <ExternalLink size={14} strokeWidth={1.5} />
          {t('admin.storefront')}
        </Link>
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-2 bg-charcoal-900 px-4 py-2 text-[11px] uppercase tracking-royale text-cream transition-colors hover:bg-charcoal-700"
        >
          <LogOut size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">{t('admin.signOut')}</span>
        </button>
      </div>
    </header>
  );
}

/**
 * AdminPage — convenience wrapper used by every admin route to keep
 * page padding, title block, and toolbar consistent.
 */
export function AdminPage({ title, description, actions, children }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-charcoal-900 md:text-4xl">{title}</h1>
          {description && (
            <p className="mt-2 max-w-2xl text-sm text-taupe-600">{description}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
