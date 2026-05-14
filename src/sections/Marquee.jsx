import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Marquee — bilingual horizontal scroll of brand "values".
 * Loops infinitely with a CSS keyframe; we duplicate the children so the
 * seam is invisible.
 */
export default function Marquee() {
  const { t } = useLang();
  const values = t('marquee');
  const list = Array.isArray(values) ? values : [];

  return (
    <div className="relative overflow-hidden border-y border-charcoal-900/10 bg-ivory py-6">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[...list, ...list, ...list, ...list].map((v, i) => (
          <div key={i} className="flex items-center gap-10 px-10">
            <span className="font-display text-2xl italic text-charcoal-700/70">{v}</span>
            <span className="text-brass-400">✦</span>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ivory to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ivory to-transparent" />
    </div>
  );
}
