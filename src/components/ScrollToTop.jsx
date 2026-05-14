import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Route-change scroll handler.
 *
 * SPAs preserve scroll position across route changes by default, which is
 * jarring when navigating between editorial pages. This component resets the
 * scroll position to the top on every pathname change. It renders nothing.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Use 'auto' (instant) — page transitions are animated separately by
    // App.jsx, so a smooth scroll would clash with that motion.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}
