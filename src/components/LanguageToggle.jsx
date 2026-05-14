import { motion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * LanguageToggle — pill-shaped EN / বাং switch.
 *
 * Two segments, with an animated brass-bordered "thumb" that slides
 * between them via Framer Motion's layoutId. Adapts colour based on
 * the `light` prop so it reads correctly over both dark heroes and
 * cream backdrops.
 */
export default function LanguageToggle({ light = false, compact = false }) {
  const { lang, setLang } = useLang();

  const baseTone = light
    ? 'border border-cream/40 text-cream'
    : 'border border-charcoal-900/20 text-charcoal-900';

  const inactive = light ? 'text-cream/60 hover:text-cream' : 'text-taupe-500 hover:text-charcoal-900';
  const active = light ? 'text-charcoal-900' : 'text-cream';

  return (
    <div
      role="group"
      aria-label="Language"
      className={`relative inline-flex select-none items-center gap-0 ${baseTone} ${
        compact ? 'text-[10px]' : 'text-[11px]'
      }`}
    >
      {['en', 'bn'].map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={() => setLang(code)}
            className={`relative z-10 px-3 py-1.5 uppercase tracking-royale transition-colors duration-300 ${
              isActive ? active : inactive
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="lang-pill"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 -z-10 ${
                  light ? 'bg-cream' : 'bg-charcoal-900'
                }`}
              />
            )}
            {code === 'en' ? 'EN' : 'বাং'}
          </button>
        );
      })}
    </div>
  );
}
