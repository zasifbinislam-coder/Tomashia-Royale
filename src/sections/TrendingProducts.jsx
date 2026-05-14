import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Button from '../components/Button.jsx';
import { getProducts } from '../admin/store.js';
import useStoreSnapshot from '../admin/useStoreSnapshot.js';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * TrendingProducts — bilingual.
 *
 * Filter tabs show translated category labels, but the *underlying* filter
 * uses the canonical English category names from products.json. We keep
 * a stable id ('All', 'Living Room', …) and resolve the display label
 * through the translation file.
 */
const FILTER_KEYS = ['All', 'Living Room', 'Bedroom', 'Dining', 'Office'];

export default function TrendingProducts() {
  const products = useStoreSnapshot(() => getProducts());
  const { t } = useLang();
  const [filter, setFilter] = useState('All');

  const visible = useMemo(() => {
    const trending = products.filter((p) => p.trending);
    if (filter === 'All') return trending;
    return trending.filter((p) => p.category === filter);
  }, [filter, products]);

  return (
    <section id="collection" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t('trending.eyebrow')}
            title={t('trending.title')}
            subtitle={t('trending.subtitle')}
          />

          <div className="flex flex-wrap items-center gap-1 self-start md:self-end">
            {FILTER_KEYS.map((key) => {
              const active = filter === key;
              const label = key === 'All' ? t('trending.filters.0', 'All') : t(`categories.${key}`, key);
              // Note: trending.filters is an array; the 'All' label can also be read positionally.
              const resolvedAll = (t('trending.filters') || [])[0] || 'All';
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`relative px-4 py-2 text-[11px] uppercase tracking-royale transition-colors ${
                    active ? 'text-charcoal-900' : 'text-taupe-500 hover:text-charcoal-900'
                  }`}
                >
                  {key === 'All' ? resolvedAll : label}
                  {active && (
                    <motion.span
                      layoutId="trending-pill"
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 -z-10 border border-charcoal-900/80"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {visible.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-16 text-center text-sm text-taupe-500">{t('trending.empty')}</p>
        )}

        <div className="mt-16 flex justify-center">
          <Button as="a" href="/shop" variant="ghost" size="lg">
            {t('trending.viewAll')}
          </Button>
        </div>
      </div>
    </section>
  );
}
