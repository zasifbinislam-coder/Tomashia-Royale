import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Eye, Trash2 } from 'lucide-react';
import { AdminPage } from '../AdminLayout.jsx';
import StatusPill, { ORDER_STATUSES } from '../components/StatusPill.jsx';
import useStoreSnapshot from '../useStoreSnapshot.js';
import { getOrders, deleteOrder } from '../store.js';
import { useLang } from '../../i18n/LanguageContext.jsx';

/**
 * Orders list — filter by status, search by ID or customer, view detail.
 * Counts at the top of each tab show "how many in this status?".
 */
export default function Orders() {
  const orders = useStoreSnapshot(() => getOrders());
  const { tBDT } = useLang();
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');

  const counts = useMemo(() => {
    const map = { All: orders.length };
    for (const s of ORDER_STATUSES) map[s] = 0;
    for (const o of orders) map[o.status] = (map[o.status] ?? 0) + 1;
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return orders.filter((o) => {
      if (status !== 'All' && o.status !== status) return false;
      if (!needle) return true;
      return (
        o.id.toLowerCase().includes(needle) ||
        o.customer.name.toLowerCase().includes(needle) ||
        o.customer.email.toLowerCase().includes(needle) ||
        o.customer.city.toLowerCase().includes(needle)
      );
    });
  }, [orders, status, q]);

  function onDelete(o) {
    const ok = window.confirm(`Delete order ${o.id}? This cannot be undone.`);
    if (!ok) return;
    deleteOrder(o.id);
  }

  return (
    <AdminPage
      title="Orders"
      description="All orders from your customers. Click any row to update the status, view items, or contact the customer."
    >
      {/* Status tabs */}
      <div className="mb-6 -mx-2 flex flex-wrap items-center gap-1 overflow-x-auto">
        {['All', ...ORDER_STATUSES].map((s) => {
          const active = status === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`flex items-center gap-2 border px-3 py-2 text-[11px] uppercase tracking-royale transition-colors ${
                active
                  ? 'border-charcoal-900 bg-charcoal-900 text-cream'
                  : 'border-transparent text-taupe-500 hover:text-charcoal-900'
              }`}
            >
              {s}
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center px-1 text-[10px] ${
                  active ? 'bg-cream/20 text-cream' : 'bg-charcoal-900/10 text-taupe-500'
                }`}
              >
                {counts[s] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="mb-6 flex items-center gap-2 border border-charcoal-900/20 bg-cream px-3">
        <Search size={16} strokeWidth={1.5} className="text-taupe-500" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by order ID, customer name, email, or city…"
          className="w-full bg-transparent py-2.5 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-charcoal-900/10 bg-cream">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-charcoal-900/10 text-[10px] uppercase tracking-royale text-taupe-500">
            <tr>
              <th className="px-4 py-3 font-normal">Order</th>
              <th className="px-4 py-3 font-normal">Customer</th>
              <th className="hidden px-4 py-3 font-normal md:table-cell">Date</th>
              <th className="hidden px-4 py-3 font-normal lg:table-cell">Items</th>
              <th className="px-4 py-3 font-normal">Status</th>
              <th className="px-4 py-3 text-right font-normal">Total</th>
              <th className="px-4 py-3 text-right font-normal">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal-900/5">
            {filtered.map((o, i) => (
              <motion.tr
                key={o.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.02, 0.2) }}
                className="hover:bg-beige-50"
              >
                <td className="px-4 py-3">
                  <Link
                    to={`/admin/orders/${o.id}`}
                    className="font-medium text-charcoal-900 hover:text-brass-500"
                  >
                    {o.id}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <p className="text-charcoal-900">{o.customer.name}</p>
                  <p className="text-xs text-taupe-500">{o.customer.city}</p>
                </td>
                <td className="hidden px-4 py-3 text-taupe-500 md:table-cell">
                  {formatDate(o.createdAt)}
                </td>
                <td className="hidden px-4 py-3 text-taupe-600 lg:table-cell">
                  {o.items.reduce((s, it) => s + it.qty, 0)}
                </td>
                <td className="px-4 py-3">
                  <StatusPill status={o.status} />
                </td>
                <td className="px-4 py-3 text-right font-medium text-charcoal-900">
                  {tBDT(o.total)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <Link
                      to={`/admin/orders/${o.id}`}
                      aria-label="View order"
                      title="View order"
                      className="inline-flex h-8 w-8 items-center justify-center text-taupe-500 transition-colors hover:bg-beige-100 hover:text-charcoal-900"
                    >
                      <Eye size={14} strokeWidth={1.5} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(o)}
                      aria-label="Delete order"
                      title="Delete order"
                      className="inline-flex h-8 w-8 items-center justify-center text-taupe-500 transition-colors hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="font-display text-xl text-charcoal-900">No orders here.</p>
            <p className="text-sm text-taupe-600">
              {status !== 'All' ? 'Nothing in this status.' : 'Try clearing the search.'}
            </p>
          </div>
        )}
      </div>
    </AdminPage>
  );
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
