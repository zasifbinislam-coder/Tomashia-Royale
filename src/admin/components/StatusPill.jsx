/**
 * StatusPill — small coloured chip used everywhere an order status is shown.
 * Colours are intentionally muted; this isn't Slack.
 */
const STYLES = {
  Pending: 'bg-amber-100 text-amber-900 border-amber-200',
  Confirmed: 'bg-sky-100 text-sky-900 border-sky-200',
  'In Production': 'bg-indigo-100 text-indigo-900 border-indigo-200',
  Shipped: 'bg-violet-100 text-violet-900 border-violet-200',
  Delivered: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  Cancelled: 'bg-stone-200 text-stone-700 border-stone-300',
};

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'In Production',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export default function StatusPill({ status, className = '' }) {
  const style = STYLES[status] ?? 'bg-stone-100 text-stone-700 border-stone-200';
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] uppercase tracking-royale ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
