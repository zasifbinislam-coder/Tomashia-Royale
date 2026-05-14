import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Truck, ShieldCheck, Hammer, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Button from '../components/Button.jsx';
import { getProducts } from '../admin/store.js';
import useStoreSnapshot from '../admin/useStoreSnapshot.js';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Shop — bilingual catalogue.
 *
 * Note on the filter values:
 *   We keep CANONICAL English values ('All', 'Living Room', 'Walnut', …)
 *   as the internal state because product data uses English categories
 *   and materials. The user-visible labels go through `t(…)` so the UI
 *   reads in Bengali or English while the logic stays consistent.
 */
const SORT_KEYS = ['featured', 'price-asc', 'price-desc', 'rating', 'newest'];
const PAGE_SIZE = 9;

export default function Shop() {
  const products = useStoreSnapshot(() => getProducts());
  const { t, tNumber } = useLang();

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMaterial, setActiveMaterial] = useState('All');
  const [priceMax, setPriceMax] = useState(200000);
  const [sort, setSort] = useState('featured');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );
  const materials = useMemo(() => {
    const set = new Set();
    for (const p of products) {
      if (!p.material) continue;
      for (const m of p.material.split('·')) set.add(m.trim());
    }
    return ['All', ...[...set].sort()];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (activeMaterial !== 'All' && !p.material?.includes(activeMaterial)) return false;
      if (p.price > priceMax) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case 'newest':
        list = [...list].sort((a, b) => (a.tag === 'New' ? -1 : 1));
        break;
      default:
        break;
    }

    return list;
  }, [activeCategory, activeMaterial, priceMax, sort, products]);

  const visible = filtered.slice(0, visibleCount);

  function resetFilters() {
    setActiveCategory('All');
    setActiveMaterial('All');
    setPriceMax(200000);
    setSort('featured');
    setVisibleCount(PAGE_SIZE);
  }

  // Localised label for category values (handles 'All' specially)
  const catLabel = (key) => (key === 'All' ? t('trending.filters.0', 'All') : t(`categories.${key}`, key));
  // Material values stay in their original form (proper-noun-ish: "Walnut", "Linen") —
  // they're already short, recognisable, and the Bengali translation list is open-ended.

  return (
    <>
      <PageHero
        crumbs={[{ label: t('shopPage.crumbHome'), to: '/' }, { label: t('shopPage.crumbShop') }]}
        eyebrow={t('shopPage.eyebrow')}
        title={t('shopPage.title')}
        subtitle={t('shopPage.subtitle')}
        image="/products/IMG_7254.jpg"
        tone="dark"
      />

      <div className="border-b border-charcoal-900/10 bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-6 py-6 md:grid-cols-4 md:px-10">
          {(t('shopPage.trust') || []).map(([title, copy], i) => (
            <TrustItem
              key={i}
              icon={
                [
                  <Truck size={18} strokeWidth={1.5} key="i1" />,
                  <ShieldCheck size={18} strokeWidth={1.5} key="i2" />,
                  <Hammer size={18} strokeWidth={1.5} key="i3" />,
                  <Sparkles size={18} strokeWidth={1.5} key="i4" />,
                ][i]
              }
              title={title}
              copy={copy}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal-900/10 pb-6">
          <p className="text-sm text-taupe-600">
            <span className="font-medium text-charcoal-900">{tNumber(filtered.length)}</span> {t('shopPage.pieces')}
            {activeCategory !== 'All' && (
              <>
                {' '}
                {t('shopPage.piecesIn')}{' '}
                <span className="text-charcoal-900">{catLabel(activeCategory)}</span>
              </>
            )}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 border border-charcoal-900/30 px-4 py-2.5 text-[11px] uppercase tracking-royale text-charcoal-900 transition-colors hover:border-charcoal-900 md:hidden"
            >
              <SlidersHorizontal size={14} strokeWidth={1.5} />
              {t('shopPage.filters')}
            </button>

            <label className="hidden items-center gap-3 md:inline-flex">
              <span className="text-[11px] uppercase tracking-royale text-taupe-500">
                {t('shopPage.sort')}
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-charcoal-900/20 bg-cream px-3 py-2 text-sm text-charcoal-900 focus:border-charcoal-900 focus:outline-none"
              >
                {SORT_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`shopPage.sortOptions.${key}`, key)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-12">
          <aside className="hidden md:col-span-3 md:block">
            <Filters
              categories={categories}
              catLabel={catLabel}
              materials={materials}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              activeMaterial={activeMaterial}
              setActiveMaterial={setActiveMaterial}
              priceMax={priceMax}
              setPriceMax={setPriceMax}
              onReset={resetFilters}
            />
          </aside>

          <div className="md:col-span-9">
            {visible.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
                <p className="font-display text-2xl text-charcoal-900">
                  {t('shopPage.emptyTitle')}
                </p>
                <p className="max-w-md text-sm text-taupe-600">{t('shopPage.emptyBody')}</p>
                <Button variant="ghost" onClick={resetFilters}>
                  {t('shopPage.resetCta')}
                </Button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
              >
                {visible.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </motion.div>
            )}

            {visibleCount < filtered.length && (
              <div className="mt-16 flex justify-center">
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                >
                  {t('shopPage.loadMore')} — {tNumber(filtered.length - visibleCount)}{' '}
                  {t('shopPage.remaining')}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-charcoal-900/50 backdrop-blur-sm md:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-sm overflow-y-auto bg-cream p-6"
            >
              <div className="mb-8 flex items-center justify-between">
                <h3 className="font-display text-2xl text-charcoal-900">
                  {t('shopPage.filters')}
                </h3>
                <button
                  type="button"
                  aria-label={t('nav.close')}
                  onClick={() => setDrawerOpen(false)}
                  className="text-charcoal-900"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              <div className="mb-8">
                <label className="mb-2 block text-[11px] uppercase tracking-royale text-taupe-500">
                  {t('shopPage.sort')}
                </label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full border border-charcoal-900/20 bg-cream px-3 py-2 text-sm text-charcoal-900"
                >
                  {SORT_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t(`shopPage.sortOptions.${key}`, key)}
                    </option>
                  ))}
                </select>
              </div>

              <Filters
                categories={categories}
                catLabel={catLabel}
                materials={materials}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                activeMaterial={activeMaterial}
                setActiveMaterial={setActiveMaterial}
                priceMax={priceMax}
                setPriceMax={setPriceMax}
                onReset={resetFilters}
              />

              <div className="mt-10">
                <Button variant="primary" className="w-full" onClick={() => setDrawerOpen(false)}>
                  {t('shopPage.showPieces')} {tNumber(filtered.length)} {t('shopPage.showPiecesAfter')}
                </Button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Filters({
  categories,
  catLabel,
  materials,
  activeCategory,
  setActiveCategory,
  activeMaterial,
  setActiveMaterial,
  priceMax,
  setPriceMax,
  onReset,
}) {
  const { t, tNumber } = useLang();
  return (
    <div className="space-y-10">
      <FilterGroup title={t('shopPage.filterRoom')}>
        <ul className="space-y-2">
          {categories.map((c) => {
            const active = c === activeCategory;
            return (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  className={`flex w-full items-center justify-between border-b border-transparent py-1 text-left text-sm transition-colors ${
                    active
                      ? 'border-charcoal-900 text-charcoal-900'
                      : 'text-taupe-600 hover:text-charcoal-900'
                  }`}
                >
                  <span>{catLabel(c)}</span>
                  {active && <span className="text-brass-500">•</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title={t('shopPage.filterMaterial')}>
        <div className="flex flex-wrap gap-2">
          {materials.map((m) => {
            const active = m === activeMaterial;
            const label = m === 'All' ? t('trending.filters.0', 'All') : m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setActiveMaterial(m)}
                className={`border px-3 py-1.5 text-[11px] uppercase tracking-royale transition-all ${
                  active
                    ? 'border-charcoal-900 bg-charcoal-900 text-cream'
                    : 'border-charcoal-900/20 text-taupe-600 hover:border-charcoal-900 hover:text-charcoal-900'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title={t('shopPage.filterPrice')}>
        <div>
          <input
            type="range"
            min={20000}
            max={200000}
            step={5000}
            value={priceMax}
            onChange={(e) => setPriceMax(Number(e.target.value))}
            className="w-full accent-charcoal-900"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-taupe-500">
            <span>{t('shopPage.priceMin')}</span>
            <span className="font-medium text-charcoal-900">
              {t('shopPage.priceUpTo')} {tNumber(priceMax)}
            </span>
          </div>
        </div>
      </FilterGroup>

      <button
        type="button"
        onClick={onReset}
        className="text-[11px] uppercase tracking-royale text-taupe-500 underline-offset-4 hover:text-charcoal-900 hover:underline"
      >
        {t('shopPage.reset')}
      </button>
    </div>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div>
      <h4 className="mb-4 text-[11px] uppercase tracking-royale text-charcoal-900">
        {title}
      </h4>
      {children}
    </div>
  );
}

function TrustItem({ icon, title, copy }) {
  return (
    <div className="flex items-start gap-3 px-2">
      <span className="mt-0.5 text-brass-500">{icon}</span>
      <div>
        <p className="text-sm font-medium text-charcoal-900">{title}</p>
        <p className="text-xs text-taupe-500">{copy}</p>
      </div>
    </div>
  );
}
