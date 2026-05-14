import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  ArrowUpRight,
  CircleDollarSign,
  Clock,
} from 'lucide-react';
import { AdminPage } from '../AdminLayout.jsx';
import useStoreSnapshot from '../useStoreSnapshot.js';
import { getProducts, getOrders } from '../store.js';
import StatusPill from '../components/StatusPill.jsx';
import { useLang } from '../../i18n/LanguageContext.jsx';

/**
 * Dashboard — top-of-house view.
 *
 * Stats row: products, orders, revenue, customers.
 * Below it: latest orders and stock alerts (products with low/zero qty —
 * we don't track stock in the model yet, so the alerts surface
 * "out of stock" placeholder copy for the operator to wire up later).
 */
export default function Dashboard() {
  const products = useStoreSnapshot(() => getProducts());
  const orders = useStoreSnapshot(() => getOrders());
  const { t, tBDT } = useLang();

  // Revenue: count only non-cancelled orders so the number is "real".
  const revenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((s, o) => s + o.total, 0);

  // Distinct customers — by email
  const customerCount = new Set(orders.map((o) => o.customer.email)).size;

  // Last 7 days vs prior 7 days, for the trend arrow on revenue
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const last7 = orders
    .filter((o) => now - new Date(o.createdAt).getTime() < 7 * day && o.status !== 'Cancelled')
    .reduce((s, o) => s + o.total, 0);
  const prev7 = orders
    .filter((o) => {
      const age = now - new Date(o.createdAt).getTime();
      return age >= 7 * day && age < 14 * day && o.status !== 'Cancelled';
    })
    .reduce((s, o) => s + o.total, 0);
  const trend = prev7 === 0 ? null : ((last7 - prev7) / prev7) * 100;

  const recentOrders = orders.slice(0, 6);

  return (
    <AdminPage
      title={t('admin.dashboardTitle')}
      description={t('admin.dashboardDescription')}
    >
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Package size={18} strokeWidth={1.5} />}
          label="Products"
          value={products.length}
          href="/admin/products"
        />
        <StatCard
          icon={<ShoppingCart size={18} strokeWidth={1.5} />}
          label="Orders"
          value={orders.length}
          href="/admin/orders"
          accent={orders.filter((o) => o.status === 'Pending').length}
          accentLabel="pending"
        />
        <StatCard
          icon={<CircleDollarSign size={18} strokeWidth={1.5} />}
          label="Revenue"
          value={tBDT(revenue)}
          trend={trend}
        />
        <StatCard
          icon={<Users size={18} strokeWidth={1.5} />}
          label="Customers"
          value={customerCount}
          href="/admin/customers"
        />
      </div>

      {/* Two-column body */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {/* Recent orders */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="border border-charcoal-900/10 bg-cream lg:col-span-2"
        >
          <header className="flex items-center justify-between border-b border-charcoal-900/10 px-4 py-4 md:px-6">
            <h2 className="font-display text-lg text-charcoal-900">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-royale text-taupe-500 hover:text-charcoal-900"
            >
              All orders <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </header>

          {/* overflow-x-auto so the table doesn't break the card on phones */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[10px] uppercase tracking-royale text-taupe-500">
                <tr>
                  <th className="px-4 py-3 font-normal md:px-6">Order</th>
                  <th className="px-4 py-3 font-normal md:px-6">Customer</th>
                  <th className="hidden px-4 py-3 font-normal md:table-cell md:px-6">Date</th>
                  <th className="px-4 py-3 font-normal md:px-6">Status</th>
                  <th className="px-4 py-3 text-right font-normal md:px-6">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-900/5">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-beige-50">
                    <td className="px-4 py-4 md:px-6">
                      <Link
                        to={`/admin/orders/${o.id}`}
                        className="font-medium text-charcoal-900 hover:text-brass-500"
                      >
                        {o.id}
                      </Link>
                    </td>
                    <td className="px-4 py-4 md:px-6">
                      <p className="text-charcoal-900">{o.customer.name}</p>
                      <p className="text-xs text-taupe-500">{o.customer.city}</p>
                    </td>
                    <td className="hidden px-4 py-4 text-taupe-500 md:table-cell md:px-6">
                      {formatDate(o.createdAt)}
                    </td>
                    <td className="px-4 py-4 md:px-6">
                      <StatusPill status={o.status} />
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-charcoal-900 md:px-6">
                      {tBDT(o.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Top products */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="border border-charcoal-900/10 bg-cream"
        >
          <header className="flex items-center justify-between border-b border-charcoal-900/10 px-6 py-4">
            <h2 className="font-display text-lg text-charcoal-900">Top Products</h2>
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-royale text-taupe-500 hover:text-charcoal-900"
            >
              All products <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </header>

          <ul className="divide-y divide-charcoal-900/5">
            {topProducts(orders, products).map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-6 py-3">
                <img
                  src={p.image}
                  alt=""
                  className="h-12 w-12 shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-charcoal-900">
                    {p.name}
                  </p>
                  <p className="text-xs text-taupe-500">
                    {p.sold} sold · {tBDT(p.price)}
                  </p>
                </div>
                <TrendingUp size={14} strokeWidth={1.5} className="text-brass-500" />
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </AdminPage>
  );
}

/* -------------------------------------------------------------------------- */
/*  StatCard                                                                   */
/* -------------------------------------------------------------------------- */

function StatCard({ icon, label, value, href, trend, accent, accentLabel }) {
  const inner = (
    <div className="group flex h-full flex-col justify-between border border-charcoal-900/10 bg-cream p-6 transition-all duration-500 ease-silk hover:border-charcoal-900/30 hover:shadow-soft">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center bg-charcoal-900 text-cream">
          {icon}
        </span>
        {typeof trend === 'number' && (
          <span
            className={`inline-flex items-center gap-1 text-xs ${
              trend >= 0 ? 'text-emerald-700' : 'text-red-700'
            }`}
          >
            <TrendingUp size={12} strokeWidth={2} />
            {trend >= 0 ? '+' : ''}
            {trend.toFixed(0)}%
          </span>
        )}
      </div>
      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-royale text-taupe-500">{label}</p>
        <p className="mt-1 font-display text-3xl text-charcoal-900">{value}</p>
        {accent !== undefined && accent > 0 && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-brass-500">
            <Clock size={12} strokeWidth={2} />
            {accent} {accentLabel}
          </p>
        )}
      </div>
    </div>
  );

  return href ? (
    <Link to={href} className="block">
      {inner}
    </Link>
  ) : (
    inner
  );
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function topProducts(orders, products) {
  // Sum quantity sold per product across all non-cancelled orders.
  const sold = new Map();
  for (const o of orders) {
    if (o.status === 'Cancelled') continue;
    for (const it of o.items) {
      sold.set(it.productId, (sold.get(it.productId) ?? 0) + it.qty);
    }
  }

  return products
    .map((p) => ({ ...p, sold: sold.get(p.id) ?? 0 }))
    .filter((p) => p.sold > 0)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
