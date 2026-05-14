import { motion } from 'framer-motion';
import Button from '../components/Button.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Craftsmanship — bilingual brand-story section.
 *
 * The headline splits into three pieces (a / emphasis / b) so the
 * emphasised middle word renders in italic brass, with text flowing
 * naturally in both languages.
 */
export default function Craftsmanship() {
  const { t } = useLang();
  const stats = t('craftsmanship.stats');

  return (
    <section id="story" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-12 md:gap-20 md:px-10 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:col-span-6"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1600&q=80"
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-10 -right-6 hidden aspect-square w-44 overflow-hidden border-8 border-cream shadow-card md:block lg:w-56"
          >
            <img
              src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80"
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <span className="absolute -left-3 -top-3 hidden h-16 w-16 border-l border-t border-brass-400 md:block" />
        </motion.div>

        <div className="md:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="rule" />
            <span className="eyebrow">{t('craftsmanship.eyebrow')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-3xl leading-[1.05] text-charcoal-900 sm:text-4xl md:text-5xl"
          >
            {t('craftsmanship.titleA')}
            <em className="text-brass-500">{t('craftsmanship.titleEmphasis')}</em>
            {t('craftsmanship.titleB')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base leading-relaxed text-taupe-600 md:text-lg"
          >
            {t('craftsmanship.body')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <Button as="a" href="/about" variant="primary">
              {t('craftsmanship.cta')}
            </Button>
          </motion.div>

          <motion.dl
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
            }}
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-charcoal-900/10 pt-10 md:grid-cols-4"
          >
            {(Array.isArray(stats) ? stats : []).map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <dt className="font-display text-3xl text-charcoal-900 md:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-2 text-[11px] uppercase tracking-royale text-taupe-500">
                  {s.label}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
