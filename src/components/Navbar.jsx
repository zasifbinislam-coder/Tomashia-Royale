import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, User, ShoppingBag } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import LanguageToggle from './LanguageToggle.jsx';

/**
 * Routes that begin with a dark-image hero. When the navbar is at the top
 * of one of these pages, we render its text in cream so it stays readable
 * against the dark background. Everywhere else, the navbar text stays dark.
 */
const DARK_HERO_ROUTES = new Set(['/', '/shop', '/about']);

/**
 * Sticky navbar — polished, bilingual.
 *
 *  - Soft, opacity-animated backdrop layer instead of a hard border line.
 *  - Route-aware text colour (cream over dark heroes, dark elsewhere).
 *  - Compact-on-scroll padding + brand mark.
 *  - Body scroll-lock for drawer + search.
 *  - ESC closes both overlays.
 *  - Working search overlay.
 *  - Language toggle (EN / বাং) — desktop + mobile drawer.
 */
export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const startsDark = DARK_HERO_ROUTES.has(location.pathname);
  const light = startsDark && !scrolled;

  // Build nav links with translated labels each render — the dependency
  // on `t` means changing language re-derives the labels.
  const NAV_LINKS = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.shop'), to: '/shop' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setDrawerOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const lock = drawerOpen || searchOpen;
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, searchOpen]);

  const textBase = light ? 'text-cream' : 'text-charcoal-900';
  const textMuted = light ? 'text-cream/70' : 'text-taupe-500';
  const textHover = light ? 'hover:text-cream' : 'hover:text-charcoal-900';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal-900 focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        {t('nav.skipToContent')}
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cream/92 shadow-[0_10px_30px_-22px_rgba(10,14,31,0.25)] backdrop-blur-md"
        />
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: light ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-x-0 top-0 -z-[1] h-32 bg-gradient-to-b from-charcoal-900/40 to-transparent"
        />

        <div
          className={`relative mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ease-silk md:px-10 ${
            scrolled ? 'py-3 md:py-4' : 'py-5 md:py-6'
          }`}
        >
          {/* Brand wordmark — the circular logo medal + name */}
          <Link
            to="/"
            className="flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-brass-400 focus-visible:ring-offset-4 focus-visible:ring-offset-cream/20"
            aria-label={t('brand.name')}
          >
            <img
              src="/brand/logo.jpg"
              alt=""
              aria-hidden
              className={`rounded-full object-cover ring-1 transition-all duration-500 ease-silk ${
                scrolled ? 'h-9 w-9' : 'h-11 w-11'
              } ${light ? 'ring-brass-400/60' : 'ring-charcoal-900/15'}`}
            />
            <span className="hidden flex-col leading-tight sm:flex">
              <span
                lang="en"
                className={`font-display tracking-wide transition-all duration-500 ease-silk ${
                  scrolled ? 'text-lg' : 'text-xl'
                } ${light ? 'text-cream' : 'text-charcoal-900'}`}
              >
                {t('brand.name')}
              </span>
              <span
                className={`text-[10px] uppercase tracking-royale transition-colors duration-500 ${textMuted}`}
              >
                {t('brand.atelierLineShort')}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:block" aria-label={t('nav.primaryNav')}>
            <ul className="flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `group relative py-1 text-[12px] uppercase tracking-royale outline-none transition-colors duration-300 focus-visible:text-brass-400 ${
                        isActive ? textBase : `${textMuted} ${textHover}`
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        <span
                          aria-hidden
                          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-brass-400 transition-transform duration-500 ease-silk ${
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Utility cluster */}
          <div className="flex items-center gap-1 md:gap-3">
            {/* Language toggle — desktop */}
            <div className="hidden md:block">
              <LanguageToggle light={light} compact />
            </div>

            <IconButton
              label={t('nav.search')}
              onClick={() => setSearchOpen(true)}
              light={light}
            >
              <Search size={18} strokeWidth={1.5} />
            </IconButton>

            <IconButton
              as={Link}
              to="/admin"
              label={t('nav.admin')}
              light={light}
              className="hidden sm:inline-flex"
            >
              <User size={18} strokeWidth={1.5} />
            </IconButton>

            <IconButton label={t('nav.cart')} light={light}>
              <ShoppingBag size={18} strokeWidth={1.5} />
              <CartBadge count={2} />
            </IconButton>

            <IconButton
              label={drawerOpen ? t('nav.close') : t('nav.menu')}
              aria-expanded={drawerOpen}
              aria-controls="primary-mobile-nav"
              onClick={() => setDrawerOpen((v) => !v)}
              light={light}
              className="md:hidden"
            >
              {drawerOpen ? (
                <X size={20} strokeWidth={1.5} />
              ) : (
                <Menu size={20} strokeWidth={1.5} />
              )}
            </IconButton>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navLinks={NAV_LINKS}
      />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

/* -------------------------------------------------------------------------- */

function IconButton({
  as: As = 'button',
  children,
  label,
  light,
  className = '',
  ...rest
}) {
  const Comp = As;
  const isButton = As === 'button';
  return (
    <Comp
      {...(isButton ? { type: 'button' } : {})}
      aria-label={label}
      title={label}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brass-400 ${
        light
          ? 'text-cream hover:bg-cream/10 hover:text-brass-300'
          : 'text-charcoal-900 hover:bg-charcoal-900/5 hover:text-brass-500'
      } ${className}`}
      {...rest}
    >
      {children}
    </Comp>
  );
}

function CartBadge({ count }) {
  if (!count) return null;
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brass-400 text-[9px] font-medium text-charcoal-900 ring-2 ring-cream/40"
    >
      {count}
    </motion.span>
  );
}

function MobileDrawer({ open, onClose, navLinks }) {
  const { t } = useLang();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="drawer-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[55] md:hidden"
          aria-modal="true"
          role="dialog"
        >
          <button
            type="button"
            aria-label={t('nav.close')}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal-900/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            id="primary-mobile-nav"
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-cream"
          >
            <div className="flex items-center justify-between border-b border-charcoal-900/10 px-6 py-5">
              <span className="flex items-center gap-3">
                <img
                  src="/brand/logo.jpg"
                  alt=""
                  aria-hidden
                  className="h-10 w-10 rounded-full object-cover ring-1 ring-charcoal-900/15"
                />
                <span lang="en" className="font-display text-lg text-charcoal-900">
                  {t('brand.name')}
                </span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('nav.close')}
                className="inline-flex h-10 w-10 items-center justify-center text-charcoal-900 transition-colors hover:text-brass-500"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Language toggle row */}
            <div className="flex items-center justify-between border-b border-charcoal-900/10 px-6 py-4">
              <span className="text-[11px] uppercase tracking-royale text-taupe-500">
                {/* The two language labels themselves stay readable in either
                    mode (EN · বাং) so the label here can stay neutral. */}
                EN · বাং
              </span>
              <LanguageToggle />
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label={t('nav.primaryNav')}>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-charcoal-900/10 py-5 font-display text-2xl transition-colors ${
                          isActive ? 'text-charcoal-900' : 'text-taupe-500'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{link.label}</span>
                          {isActive && <span className="h-px w-6 bg-brass-400" aria-hidden />}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-10">
                <p className="eyebrow">{t('nav.shopByRoom')}</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {['Living Room', 'Bedroom', 'Dining', 'Office'].map((c) => (
                    <li key={c}>
                      <Link
                        to="/shop"
                        className="block py-1 text-taupe-600 transition-colors hover:text-charcoal-900"
                      >
                        {t(`categories.${c}`, c)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="border-t border-charcoal-900/10 px-6 py-5">
              <Link
                to="/contact"
                onClick={onClose}
                className="block bg-charcoal-900 px-5 py-3 text-center text-[11px] uppercase tracking-royale text-cream transition-colors hover:bg-charcoal-700"
              >
                {t('nav.visitAtelier')}
              </Link>
              <Link
                to="/admin"
                onClick={onClose}
                className="mt-3 block text-center text-[11px] uppercase tracking-royale text-taupe-500 hover:text-charcoal-900"
              >
                {t('nav.atelierAdmin')} →
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SearchOverlay({ open, onClose }) {
  const { t } = useLang();
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (open) setQ('');
  }, [open]);

  function onSubmit(e) {
    e.preventDefault();
    onClose();
    navigate('/shop');
  }

  const terms = t('search.terms');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[55]"
          aria-modal="true"
          role="dialog"
          aria-label={t('search.title')}
        >
          <button
            type="button"
            aria-label={t('nav.close')}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal-900/40 backdrop-blur-sm"
          />

          <motion.form
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={onSubmit}
            className="relative bg-cream pb-12 pt-28 shadow-card"
          >
            <div className="mx-auto max-w-3xl px-6">
              <p className="eyebrow">{t('search.title')}</p>
              <div className="mt-4 flex items-center gap-4 border-b-2 border-charcoal-900 pb-3">
                <Search size={22} strokeWidth={1.5} className="shrink-0 text-charcoal-900" />
                <input
                  autoFocus
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t('search.placeholder')}
                  className="w-full bg-transparent py-2 font-display text-2xl text-charcoal-900 placeholder:text-taupe-400 focus:outline-none md:text-3xl"
                />
                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 text-taupe-500 hover:text-charcoal-900"
                  aria-label={t('nav.close')}
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-royale text-taupe-500">
                  {t('search.trending')}
                </span>
                {(Array.isArray(terms) ? terms : []).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQ(term);
                      onClose();
                      navigate('/shop');
                    }}
                    className="border border-charcoal-900/15 px-3 py-1.5 text-xs text-charcoal-700 transition-colors hover:border-charcoal-900 hover:text-charcoal-900"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
