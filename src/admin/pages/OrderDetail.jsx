import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  User,
  MapPin,
  Phone,
  Mail,
  Trash2,
  Printer,
  Check,
} from 'lucide-react';
import { AdminPage } from '../AdminLayout.jsx';
import StatusPill, { ORDER_STATUSES } from '../components/StatusPill.jsx';
import useStoreSnapshot from '../useStoreSnapshot.js';
import { getOrder, updateOrderStatus, deleteOrder } from '../store.js';
import { useLang } from '../../i18n/LanguageContext.jsx';

/**
 * OrderDetail — single order view. Operator can:
 *   - Change the status (a row of pill buttons)
 *   - See line items, totals, and shipping
 *   - See and contact the customer
 *   - Delete the order
 *   - Print it (via window.print)
 */
export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = useStoreSnapshot(() => getOrder(id));
  const { tBDT } = useLang();
  const [savedFlash, setSavedFlash] = useState(false);

  // If the order is deleted from another tab, bounce to the list
  useEffect(() => {
    if (!order) navigate('/admin/orders', { replace: true });
  }, [order, navigate]);

  if (!order) return null;

  function onStatusChange(next) {
    if (next === order.status) return;
    updateOrderStatus(order.id, next);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1500);
  }

  function onDelete() {
    const ok = window.confirm(`Delete order ${order.id}? This cannot be undone.`);
    if (!ok) return;
    deleteOrder(order.id);
    navigate('/admin/orders');
  }

  return (
    <AdminPage
      title={`Order ${order.id}`}
      description={
        <>
          Placed on{' '}
          <span className="text-charcoal-900">
            {new Date(order.createdAt).toLocaleString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </>
      }
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-royale text-taupe-500 transition-colors hover:text-charcoal-900"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            All orders
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-charcoal-900/20 px-4 py-2 text-[11px] uppercase tracking-royale text-charcoal-900 transition-colors hover:border-charcoal-900"
          >
            <Printer size={14} strokeWidth={1.5} />
            Print
          </button>
        </div>
      }
    >
      {/* Status row */}
      <div className="mb-8 flex flex-wrap items-center gap-3 border border-charcoal-900/10 bg-cream p-5">
        <span className="text-[11px] uppercase tracking-royale text-taupe-500">
          Status
        </span>
        <StatusPill status={order.status} />
        <div className="ml-auto flex flex-wrap items-center gap-1">
          {ORDER_STATUSES.map((s) => {
            const active = s === order.status;
            return (
              <button
                key={s}
                type="button"
                onClick={() => onStatusChange(s)}
                className={`border px-3 py-1.5 text-[10px] uppercase tracking-royale transition-colors ${
                  active
                    ? 'border-charcoal-900 bg-charcoal-900 text-cream'
                    : 'border-transparent text-taupe-500 hover:border-charcoal-900/30 hover:text-charcoal-900'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <section className="lg:col-span-2">
          <h2 className="mb-4 font-display text-lg text-charcoal-900">Items</h2>
          <div className="border border-charcoal-900/10 bg-cream">
            <ul className="divide-y divide-charcoal-900/5">
              {order.items.map((it) => (
                <li key={it.productId} className="flex items-center gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/admin/products/${it.productId}`}
                      className="font-medium text-charcoal-900 hover:text-brass-500"
                    >
                      {it.name}
                    </Link>
                    <p className="text-xs text-taupe-500">
                      {tBDT(it.price)} × {it.qty}
                    </p>
                  </div>
                  <p className="font-medium text-charcoal-900">
                    {tBDT(it.price * it.qty)}
                  </p>
                </li>
              ))}
            </ul>

            {/* Totals */}
            <div className="border-t border-charcoal-900/10 px-4 py-5">
              <Row label="Subtotal" value={tBDT(order.subtotal)} />
              <Row
                label="Shipping"
                value={order.shipping === 0 ? 'Complimentary' : tBDT(order.shipping)}
              />
              <Row label="Total" value={tBDT(order.total)} emphasis />
            </div>
          </div>

          {order.notes && (
            <div className="mt-6 border-l-2 border-brass-400 bg-cream p-5 text-sm text-taupe-600">
              <p className="mb-1 text-[11px] uppercase tracking-royale text-brass-500">
                Customer Note
              </p>
              {order.notes}
            </div>
          )}
        </section>

        {/* Customer + danger zone */}
        <aside className="space-y-6">
          <section className="border border-charcoal-900/10 bg-cream p-6">
            <h2 className="mb-4 font-display text-lg text-charcoal-900">Customer</h2>
            <ul className="space-y-4 text-sm">
              <Info
                icon={<User size={16} strokeWidth={1.5} />}
                label="Name"
              >
                {order.customer.name}
              </Info>
              <Info
                icon={<Mail size={16} strokeWidth={1.5} />}
                label="Email"
              >
                <a
                  href={`mailto:${order.customer.email}`}
                  className="text-charcoal-900 hover:text-brass-500"
                >
                  {order.customer.email}
                </a>
              </Info>
              <Info
                icon={<Phone size={16} strokeWidth={1.5} />}
                label="Phone"
              >
                <a
                  href={`tel:${order.customer.phone}`}
                  className="text-charcoal-900 hover:text-brass-500"
                >
                  {order.customer.phone}
                </a>
              </Info>
              <Info
                icon={<MapPin size={16} strokeWidth={1.5} />}
                label="Delivery"
              >
                {order.address}
              </Info>
            </ul>
          </section>

          <section className="border border-red-200 bg-red-50/40 p-6">
            <h2 className="font-display text-lg text-red-900">Delete Order</h2>
            <p className="mt-2 text-xs text-red-800/70">
              Deleting an order is permanent. The customer history will lose this record.
            </p>
            <button
              type="button"
              onClick={onDelete}
              className="mt-4 inline-flex items-center gap-2 border border-red-300 px-4 py-2 text-[11px] uppercase tracking-royale text-red-700 transition-colors hover:bg-red-100"
            >
              <Trash2 size={14} strokeWidth={1.5} />
              Delete Order
            </button>
          </section>
        </aside>
      </div>

      {savedFlash && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-charcoal-900 px-5 py-3 text-sm text-cream shadow-card"
        >
          <Check size={16} strokeWidth={2} className="text-brass-300" />
          Status updated
        </motion.div>
      )}
    </AdminPage>
  );
}

function Row({ label, value, emphasis }) {
  return (
    <div
      className={`flex items-center justify-between py-2 ${
        emphasis ? 'mt-2 border-t border-charcoal-900/10 pt-4 text-base' : 'text-sm'
      }`}
    >
      <span className={emphasis ? 'font-display text-charcoal-900' : 'text-taupe-500'}>
        {label}
      </span>
      <span
        className={
          emphasis ? 'font-display text-xl text-charcoal-900' : 'text-charcoal-900'
        }
      >
        {value}
      </span>
    </div>
  );
}

function Info({ icon, label, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-brass-500">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-royale text-taupe-500">{label}</p>
        <p className="mt-0.5 text-sm text-charcoal-800">{children}</p>
      </div>
    </li>
  );
}
