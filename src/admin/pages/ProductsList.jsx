import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Pencil, Trash2, Eye } from 'lucide-react';
import { AdminPage } from '../AdminLayout.jsx';
import useStoreSnapshot from '../useStoreSnapshot.js';
import { getProducts, deleteProduct } from '../store.js';
import { useLang } from '../../i18n/LanguageContext.jsx';

/**
 * ProductsList — admin catalogue with search, category filter, and per-row
 * edit/delete. Renders 12 per page; "Load More" reveals the rest so the
 * table doesn't get unwieldy.
 */
const PAGE_SIZE = 12;

export default function ProductsList() {
  const products = useStoreSnapshot(() => getProducts());
  const { tBDT } = useLang();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        p.id.toLowerCase().includes(needle) ||
        p.category.toLowerCase().includes(needle) ||
        p.material?.toLowerCase().includes(needle)
      );
    });
  }, [q, category, products]);

  const shown = filtered.slice(0, visible);

  function onDelete(p) {
    const ok = window.confirm(
      `Delete "${p.name}"?\n\nIt will be removed from the website. You can undo this only by clicking Reset Demo Data.`
    );
    if (!ok) return;
    deleteProduct(p.id);
  }

  return (
    <AdminPage
      title="Products"
      description="Add new products, edit prices and descriptions, or remove ones you no longer sell."
      actions={
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 bg-charcoal-900 px-5 py-3 text-[11px] uppercase tracking-royale text-cream transition-colors hover:bg-charcoal-700"
        >
          <Plus size={14} strokeWidth={1.5} />
          New Product
        </Link>
      }
    >
      {/* Filter bar */}
      <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-charcoal-900/10 pb-4">
        <div className="flex flex-1 items-center gap-2 border border-charcoal-900/20 bg-cream px-3">
          <Search size={16} strokeWidth={1.5} className="text-taupe-500" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, ID, material…"
            className="w-full bg-transparent py-2.5 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {categories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`border px-3 py-2 text-[11px] uppercase tracking-royale transition-colors ${
                  active
                    ? 'border-charcoal-900 bg-charcoal-900 text-cream'
                    : 'border-transparent text-taupe-500 hover:text-charcoal-900'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-4 text-xs text-taupe-500">
        <span className="font-medium text-charcoal-900">{filtered.length}</span> product
        {filtered.length !== 1 && 's'} found
      </p>

      {/* Table */}
      <div className="overflow-x-auto border border-charcoal-900/10 bg-cream">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-charcoal-900/10 text-[10px] uppercase tracking-royale text-taupe-500">
            <tr>
              <th className="px-4 py-3 font-normal">Product</th>
              <th className="hidden px-4 py-3 font-normal lg:table-cell">Category</th>
              <th className="hidden px-4 py-3 font-normal lg:table-cell">Material</th>
              <th className="hidden px-4 py-3 font-normal md:table-cell">Tag</th>
              <th className="px-4 py-3 text-right font-normal">Price</th>
              <th className="px-4 py-3 text-right font-normal">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal-900/5">
            {shown.map((p, i) => (
              <motion.tr
                key={p.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.2) }}
                className="hover:bg-beige-50"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image}
                      alt=""
                      className="h-14 w-14 shrink-0 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-charcoal-900">{p.name}</p>
                      <p className="text-xs text-taupe-500">{p.id}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 text-taupe-600 lg:table-cell">
                  {p.category}
                </td>
                <td className="hidden px-4 py-3 text-taupe-600 lg:table-cell">
                  {p.material || '—'}
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  {p.tag ? (
                    <span className="inline-flex bg-charcoal-900 px-2 py-0.5 text-[10px] uppercase tracking-royale text-cream">
                      {p.tag}
                    </span>
                  ) : (
                    <span className="text-xs text-taupe-400">—</span>
                  )}
                  {p.trending && (
                    <span className="ml-2 inline-flex bg-brass-400 px-2 py-0.5 text-[10px] uppercase tracking-royale text-charcoal-900">
                      Trending
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right font-medium text-charcoal-900">
                  {tBDT(p.price)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <RowAction
                      to="/shop"
                      label="View on storefront"
                      icon={<Eye size={14} strokeWidth={1.5} />}
                      external
                    />
                    <RowAction
                      to={`/admin/products/${p.id}`}
                      label="Edit"
                      icon={<Pencil size={14} strokeWidth={1.5} />}
                    />
                    <RowAction
                      onClick={() => onDelete(p)}
                      label="Delete"
                      icon={<Trash2 size={14} strokeWidth={1.5} />}
                      destructive
                    />
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {shown.length === 0 && (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="font-display text-xl text-charcoal-900">No products found.</p>
            <p className="text-sm text-taupe-600">
              Try clearing the search or switching category.
            </p>
          </div>
        )}
      </div>

      {visible < filtered.length && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="border border-charcoal-900/30 px-6 py-3 text-[11px] uppercase tracking-royale text-charcoal-900 transition-colors hover:border-charcoal-900"
          >
            Load More — {filtered.length - visible} remaining
          </button>
        </div>
      )}
    </AdminPage>
  );
}

function RowAction({ to, onClick, label, icon, destructive, external }) {
  const base = `inline-flex h-8 w-8 items-center justify-center transition-colors ${
    destructive
      ? 'text-taupe-500 hover:bg-red-50 hover:text-red-700'
      : 'text-taupe-500 hover:bg-beige-100 hover:text-charcoal-900'
  }`;

  if (to) {
    return (
      <Link
        to={to}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        title={label}
        aria-label={label}
        className={base}
      >
        {icon}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} title={label} aria-label={label} className={base}>
      {icon}
    </button>
  );
}
