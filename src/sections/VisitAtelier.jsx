import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import Button from '../components/Button.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * VisitAtelier — bilingual closing CTA band before the footer.
 */
export default function VisitAtelier() {
  const { t } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-900 text-cream">
      <div className="absolute inset-0 -z-10 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/85 to-charcoal-900/40" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-12 bg-brass-300" />
            <span className="eyebrow text-brass-300">{t('visitAtelier.eyebrow')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-3xl leading-[1.05] text-cream sm:text-4xl md:text-5xl"
          >
            {t('visitAtelier.title')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/70 md:text-lg"
          >
            {t('visitAtelier.body')}
          </motion.p>
        </div>

        <div className="md:col-span-5 md:pl-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="border border-cream/15 bg-charcoal-800/40 p-8 backdrop-blur"
          >
            <div className="flex items-center gap-2 text-brass-300">
              <MapPin size={18} strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-royale">
                {t('visitAtelier.cardEyebrow')}
              </span>
            </div>

            <p className="mt-4 font-display text-2xl text-cream">
              {t('visitAtelier.cardTitle')}
            </p>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-cream/60">
              {t('visitAtelier.cardHours')}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="a" href="/contact" variant="light">
                {t('visitAtelier.ctaBook')}
              </Button>
              <Button as="a" href="tel:+8801775601766" variant="ghost-light">
                {t('visitAtelier.ctaCall')}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
