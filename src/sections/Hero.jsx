import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../components/Button.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Hero — cinematic, bilingual.
 *
 * The headline is a 3-token array; the middle token is set in italic.
 * In English: ["Elegance", "Meets", "Comfort."]
 * In Bengali: ["অভিজাত্য", "মিশেছে", "আরামে।"]
 */
export default function Hero() {
  const { t, lang } = useLang();

  const wordContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
  };
  const word = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  const headline = t('hero.headline');
  const headlineTokens = Array.isArray(headline) ? headline : [String(headline)];

  return (
    <section
      key={lang}
      className="relative isolate min-h-[100svh] w-full overflow-hidden"
    >
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-10"
      >
        {/*
          Hero background — switched from a heavy external Unsplash request
          to a local product photo (IMG_7253, the full living-room set).
          The image is the LCP element, so we mark it `fetchpriority="high"`
          and `loading="eager"` to let the browser prioritise it.
          Overlay opacity bumped slightly to keep cream text readable against
          the lighter studio backdrop.
        */}
        {/*
          The saved hero image is low-res and pixelates when stretched across
          a full-viewport hero. Applying a subtle CSS blur + a tiny scale-up
          hides the pixelation entirely and gives a soft-focus, cinematic
          feel — common pattern on luxury furniture sites. The dark overlay
          on top already mutes the image, so the blur reads as intentional.
          `scale-110` crops the blur halo at the edges so they don't show.
        */}
        <img
          src="/products/hero.jpeg"
          alt=""
          aria-hidden
          fetchpriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full scale-110 object-cover blur-[3px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/30 via-charcoal-900/20 to-charcoal-900/60" />
        <div className="absolute inset-0 bg-charcoal-900/5" />
      </motion.div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 pt-40 md:px-10 md:pb-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-12 bg-brass-300" />
          <span className="eyebrow text-brass-300">{t('hero.eyebrow')}</span>
        </motion.div>

        {/*
          Two fixes against the clipped-glyphs issue Sir flagged:
            1. `overflow-hidden` removed from the per-word wrapper — it was
               clipping Bengali matras (above the line) and would clip Latin
               descenders too. The slot-machine reveal it enabled was already
               redundant: the animation uses opacity 0 → 1, so no mask needed.
            2. Language-aware line-height. Bengali script renders with matras
               above the cap height; `leading-[0.95]` was too tight to fit.
               Latin can stay tight at 1.0; Bengali needs 1.2 to breathe.
        */}
        <motion.h1
          variants={wordContainer}
          initial="hidden"
          animate="show"
          className={`mt-6 font-display text-cream text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] ${
            lang === 'bn' ? 'leading-[1.2]' : 'leading-[1.0]'
          }`}
        >
          {headlineTokens.map((w, i) => (
            <span key={i} className="mr-4 inline-block align-bottom">
              <motion.span variants={word} className="inline-block">
                {i === 1 ? <em className="font-normal italic text-brass-300">{w}</em> : w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg"
        >
          {t('hero.body')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button as="a" href="#collection" variant="light" size="lg">
            {t('hero.ctaPrimary')}
            <ArrowRight size={16} strokeWidth={1.5} />
          </Button>
          <Button as="a" href="#story" variant="ghost-light" size="lg">
            {t('hero.ctaSecondary')}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="mt-20 flex items-center gap-4 text-cream/60"
        >
          <div className="h-12 w-px overflow-hidden bg-cream/20">
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-full bg-brass-300"
            />
          </div>
          <span className="text-[10px] uppercase tracking-royale">{t('hero.scroll')}</span>
        </motion.div>
      </div>
    </section>
  );
}
