import { motion } from 'framer-motion';
import { ShoppingBag, Heart } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * ProductCard — bilingual.
 *
 *   - The product name is a designed proper noun, so it stays in its
 *     original script regardless of language (lang="en" so screen
 *     readers pronounce it correctly).
 *   - Category, tag, action labels, and price use translated strings
 *     and Bengali numerals when in 'bn' mode.
 */
export default function ProductCard({ product, index = 0 }) {
  const { t, tBDT } = useLang();
  const { name, price, image, category, tag } = product;

  const formatted = tBDT(price);
  const tagLabel = tag ? t(`productTags.${tag}`, tag) : null;
  const categoryLabel = t(`categories.${category}`, category);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.08, 0.4),
      }}
      className="group flex flex-col"
    >
      <div className="relative overflow-hidden bg-beige-50">
        {tagLabel && (
          <span className="absolute left-4 top-4 z-10 bg-charcoal-900/90 px-3 py-1 text-[10px] uppercase tracking-royale text-cream">
            {tagLabel}
          </span>
        )}

        <button
          type="button"
          aria-label={`${t('productCard.saveToWishlist')} — ${name}`}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream/85 text-charcoal-800 opacity-0 backdrop-blur transition-all duration-500 ease-silk hover:bg-cream hover:text-brass-500 group-hover:opacity-100"
        >
          <Heart size={16} strokeWidth={1.5} />
        </button>

        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.06]"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-500 ease-silk group-hover:translate-y-0">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 bg-charcoal-900 px-5 py-3.5 text-[11px] uppercase tracking-royale text-cream transition-colors hover:bg-brass-500"
            aria-label={`${t('productCard.addToCart')} — ${name}`}
          >
            <ShoppingBag size={14} strokeWidth={1.5} />
            {t('productCard.addToCart')}
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-royale text-taupe-500">{categoryLabel}</p>
          {/* Product names are proper nouns — kept in original script */}
          <h3 lang="en" className="mt-1 font-display text-lg leading-snug text-charcoal-900">
            {name}
          </h3>
        </div>
        <p className="shrink-0 pt-1 font-sans text-sm font-medium text-charcoal-800">
          {formatted}
        </p>
      </div>
    </motion.article>
  );
}
