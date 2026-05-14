import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * PageHero — compact, cinematic banner used at the top of inner pages
 * (Shop, About, Contact). Lighter and shorter than the home Hero so
 * the page content can lead.
 *
 * Accepts a breadcrumb trail, an eyebrow label, a serif title, and an
 * optional subtitle. Background image is optional — when omitted, a
 * cream-toned, photography-free banner is rendered instead.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumbs = [],
  tone = 'dark', // 'dark' (over image) or 'light' (cream banner)
}) {
  const isDark = tone === 'dark' && image;

  return (
    <section
      className={`relative isolate overflow-hidden ${
        isDark ? 'text-cream' : 'bg-cream text-charcoal-900'
      }`}
    >
      {isDark && (
        <>
          <motion.div
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 -z-10"
          >
            <img
              src={image}
              alt=""
              aria-hidden
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/25 via-charcoal-900/20 to-charcoal-900/60" />
          </motion.div>
        </>
      )}

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pb-16 pt-40 md:px-10 md:pb-24 md:pt-44">
        {crumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-royale ${
              isDark ? 'text-cream/70' : 'text-taupe-500'
            }`}
          >
            {crumbs.map((crumb, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className={`transition-colors ${
                      isDark ? 'hover:text-cream' : 'hover:text-charcoal-900'
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
                {i < crumbs.length - 1 && (
                  <ChevronRight size={12} strokeWidth={1.5} className="opacity-50" />
                )}
              </span>
            ))}
          </motion.nav>
        )}

        {eyebrow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            <span className={`h-px w-12 ${isDark ? 'bg-brass-300' : 'bg-brass-400'}`} />
            <span className={`eyebrow ${isDark ? 'text-brass-300' : ''}`}>{eyebrow}</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`max-w-2xl text-base leading-relaxed md:text-lg ${
              isDark ? 'text-cream/80' : 'text-taupe-600'
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
