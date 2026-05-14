import { useMemo, useState } from 'react';
import { Search, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { AdminPage } from '../AdminLayout.jsx';
import useStoreSnapshot from '../useStoreSnapshot.js';
import { getOrders } from '../store.js';
import { useLang } from '../../i18n/LanguageContext.jsx';

/**
 * Customers — derived view.
 *
 * Customers aren't a first-class store entity; instead they're aggregated
 * from the orders list (grouped by email). This means a new order from a
 * new email auto-creates a "customer" — no separate signup tracking needed.
 */
export default function Customers() {
  const orders = useStoreSnapshot(() => getOrders());
  const { tBDT } = useLang();
  const [q, setQ] = useState('');

  const customers = useMemo(() => groupByCustomer(orders), [orders]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(needle) ||
        c.email.toLowerCase().includes(needle) ||
        c.city.toLowerCase().includes(needle)
    );
  }, [customers, q]);

  return (
    <AdminPage
      title="Customers"
      description="Everyone who has placed an order with us, grouped by email from the order history."
    >
      <div className="mb-6 flex items-center gap-2 border border-charcoal-900/20 bg-cream px-3">
        <Search size={16} strokeWidth={1.5} className="text-taupe-500" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, email, or city…"
          className="w-full bg-transparent py-2.5 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c, i) => (
          <motion.article
            key={c.email}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3) }}
            className="border border-charcoal-900/10 bg-cream p-6"
          >
            <header className="flex items-start justify-between">
              <div>
                <p className="font-display text-lg text-charcoal-900">{c.name}</p>
                <p className="mt-0.5 text-xs text-taupe-500">{c.email}</p>
              </div>
              <span className="bg-brass-400 px-2 py-1 text-[10px] uppercase tracking-royale text-charcoal-900">
                {c.orderCount} order{c.orderCount !== 1 ? 's' : ''}
              </span>
            </header>

            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-taupe-600">
                <Mail size={14} strokeWidth={1.5} className="text-brass-500" />
                <a href={`mailto:${c.email}`} className="hover:text-charcoal-900">
                  {c.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-taupe-600">
                <Phone size={14} strokeWidth={1.5} className="text-brass-500" />
                <a href={`tel:${c.phone}`} className="hover:text-charcoal-900">
                  {c.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-taupe-600">
                <MapPin size={14} strokeWidth={1.5} className="text-brass-500" />
                {c.city}
              </li>
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-charcoal-900/10 pt-4">
              <div>
                <p className="text-[10px] uppercase tracking-royale text-taupe-500">
                  Lifetime
                </p>
                <p className="font-display text-lg text-charcoal-900">
                  {tBDT(c.spend)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-royale text-taupe-500">
                  Last Order
                </p>
                <p className="text-sm text-charcoal-900">
                  {new Date(c.lastOrderAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <p className="font-display text-xl text-charcoal-900">No customers match.</p>
          <p className="text-sm text-taupe-600">Clear the search to see everyone.</p>
        </div>
      )}
    </AdminPage>
  );
}

function groupByCustomer(orders) {
  const map = new Map();
  for (const o of orders) {
    const key = o.customer.email;
    const existing = map.get(key);
    const isLater = !existing || new Date(o.createdAt) > new Date(existing.lastOrderAt);
    map.set(key, {
      ...o.customer,
      orderCount: (existing?.orderCount ?? 0) + 1,
      spend: (existing?.spend ?? 0) + (o.status === 'Cancelled' ? 0 : o.total),
      lastOrderAt: isLater ? o.createdAt : existing.lastOrderAt,
    });
  }
  return [...map.values()].sort((a, b) => b.spend - a.spend);
}
