import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * FeaturedCategories — bilingual.
 *
 * Category labels and blurbs come from the translation file. The `key`
 * field below is a STABLE English identifier used to look up both the
 * translated label and the translated blurb.
 */
const CATEGORIES = [
  {
    key: 'Living Room',
    image:
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    key: 'Bedroom',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    span: '',
  },
  {
    key: 'Dining',
    image:
      'https://images.unsplash.com/photo-1615875605825-5eb9bb5d52ac?auto=format&fit=crop&w=1200&q=80',
    span: '',
  },
  {
    key: 'Office Furniture',
    image:
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1200&q=80',
    span: 'md:col-span-2',
  },
];

export default function FeaturedCategories() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <SectionHeading
        eyebrow={t('featuredCategories.eyebrow')}
        title={t('featuredCategories.title')}
        subtitle={t('featuredCategories.subtitle')}
        align="center"
        className="mx-auto"
      />

      <div className="mt-16 grid auto-rows-[260px] grid-cols-1 gap-4 md:grid-cols-4 md:gap-6 md:auto-rows-[280px]">
        {CATEGORIES.map((cat, index) => {
          const name = t(`categories.${cat.key}`, cat.key);
          const blurb = t(`featuredCategories.blurbs.${cat.key}`, '');
          return (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden bg-charcoal-900 ${cat.span}`}
            >
              <Link to="/shop" aria-label={name} className="absolute inset-0">
                <img
                  src={cat.image}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-all duration-[1400ms] ease-silk group-hover:scale-[1.08] group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/20 to-transparent transition-opacity duration-700 group-hover:from-charcoal-900/70" />

                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream/0 text-cream transition-all duration-500 ease-silk group-hover:bg-brass-400 group-hover:text-charcoal-900">
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="eyebrow text-brass-300">{t('featuredCategories.cta')}</p>
                  <h3 className="mt-2 font-display text-2xl text-cream md:text-3xl">
                    {name}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-cream/70 opacity-0 transition-all duration-500 ease-silk group-hover:opacity-100">
                    {blurb}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
