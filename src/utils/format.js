/**
 * format.js — shared formatting helpers.
 *
 * Currency: prices are stored as integer BDT and rendered with a Tk. prefix
 * and en-IN grouping (which matches Bangladeshi number grouping: 1,85,000).
 * We use en-IN instead of en-BD because en-BD is not consistently shipped
 * by every JS runtime — en-IN gives identical grouping with broader support.
 */
export function formatBDT(amount) {
  const grouped = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Tk. ${grouped}`;
}
