/**
 * admin/store.js — tiny localStorage-backed store for the admin panel.
 *
 * Why this exists:
 *   This is a front-end prototype with no API. So the admin panel needs
 *   somewhere to *persist* edits across page reloads. localStorage is the
 *   pragmatic choice — small footprint, no extra dependencies.
 *
 *   Once a real backend exists, swap each function body for a fetch() call.
 *   The shape of the exports stays the same.
 *
 * Data model:
 *   products[]   — seeded from data/products.json on first load
 *   orders[]     — generated lazily on first load (mock customer orders)
 *   settings{}   — brand info (name, tagline, contact, social)
 */
import seedProducts from '../data/products.json';

/**
 * SEED_VERSION — bump this whenever products.json changes meaningfully
 * (new products, renamed IDs, schema updates). On a version bump, the
 * store re-seeds products and orders to match — keeping user settings
 * intact so the operator does not lose their brand customisations.
 */
const SEED_VERSION = 2;

const KEYS = {
  products: 'trf.admin.products',
  orders: 'trf.admin.orders',
  settings: 'trf.admin.settings',
  version: 'trf.admin.seedVersion',
};

const DEFAULT_SETTINGS = {
  brandName: 'Tomashia Royale Furniture',
  tagline: 'Elegance Meets Comfort',
  email: 'hello@tomashiaroyale.com',
  phone: '01775-601766, 01719-101459',
  address: 'Tomashia Market, near Adhunik Multicare, Nasirnagar, Brahmanbaria',
  hours: 'Sunday — Thursday · 10:00 AM — 7:00 PM',
  facebook: 'https://www.facebook.com/tomashiaroyalefurniture',
  instagram: 'https://instagram.com/',
};

/* -------------------------------------------------------------------------- */
/*  Storage primitives                                                         */
/* -------------------------------------------------------------------------- */

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    // Notify same-tab listeners (storage event only fires across tabs)
    window.dispatchEvent(new CustomEvent('trf:store-change', { detail: { key } }));
  } catch {
    // localStorage might be full or disabled (incognito quotas, etc.)
    // We silently swallow — the operator will see no persistence.
  }
}

/* -------------------------------------------------------------------------- */
/*  Initial seed                                                               */
/* -------------------------------------------------------------------------- */

function seed() {
  const storedVersion = read(KEYS.version, 0);

  // Fresh install OR a schema/data version bump → re-seed products + orders.
  // Orders reference product IDs, so they must regenerate together to stay
  // consistent. Settings are user-editable and stay untouched on a bump.
  if (storedVersion < SEED_VERSION) {
    write(KEYS.products, seedProducts);
    write(KEYS.orders, buildMockOrders(seedProducts));
    write(KEYS.version, SEED_VERSION);
  }

  if (read(KEYS.settings, null) === null) {
    write(KEYS.settings, DEFAULT_SETTINGS);
  }
}

/**
 * Generate a believable batch of orders so the admin has something to look at
 * on first load. Deterministic-ish — same input → similar output.
 */
function buildMockOrders(products) {
  const customers = [
    { name: 'Anika Rahman', email: 'anika@example.com', phone: '+880 17 1234 5678', city: 'Dhaka' },
    { name: 'Faisal Hossain', email: 'faisal@example.com', phone: '+880 18 2345 6789', city: 'Chittagong' },
    { name: 'Studio M.', email: 'studio@example.com', phone: '+880 19 3456 7890', city: 'Sylhet' },
    { name: 'Tanvir Ahmed', email: 'tanvir@example.com', phone: '+880 17 4567 8901', city: 'Brahmanbaria' },
    { name: 'Nusrat Jahan', email: 'nusrat@example.com', phone: '+880 16 5678 9012', city: 'Dhaka' },
    { name: 'Rifat Khan', email: 'rifat@example.com', phone: '+880 17 6789 0123', city: 'Khulna' },
    { name: 'Shanjida Sultana', email: 'shanjida@example.com', phone: '+880 18 7890 1234', city: 'Dhaka' },
    { name: 'Ahsan Habib', email: 'ahsan@example.com', phone: '+880 19 8901 2345', city: 'Rajshahi' },
  ];

  const statuses = ['Pending', 'Confirmed', 'In Production', 'Shipped', 'Delivered', 'Cancelled'];
  const orders = [];
  const now = Date.now();

  for (let i = 0; i < 14; i++) {
    const customer = customers[i % customers.length];
    const itemCount = (i % 3) + 1;
    const items = [];
    for (let j = 0; j < itemCount; j++) {
      const p = products[(i * 3 + j) % products.length];
      const qty = ((i + j) % 2) + 1;
      items.push({ productId: p.id, name: p.name, price: p.price, qty });
    }
    const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
    const shipping = subtotal > 50000 ? 0 : 1500;
    const total = subtotal + shipping;
    const status = statuses[(i + 1) % statuses.length];
    const daysAgo = (i + 1) * 1.6;

    orders.push({
      id: `TRF-${(10248 + i).toString()}`,
      createdAt: new Date(now - daysAgo * 24 * 60 * 60 * 1000).toISOString(),
      customer,
      items,
      subtotal,
      shipping,
      total,
      status,
      address: `${customer.city}, Bangladesh`,
      notes: i % 5 === 0 ? 'Please call before delivery.' : '',
    });
  }

  // Latest first
  return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/* -------------------------------------------------------------------------- */
/*  Products                                                                   */
/* -------------------------------------------------------------------------- */

export function getProducts() {
  seed();
  return read(KEYS.products, []);
}

export function getProduct(id) {
  return getProducts().find((p) => p.id === id) || null;
}

export function upsertProduct(product) {
  const list = getProducts();
  const idx = list.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...product };
  } else {
    list.unshift({ ...product, id: product.id || generateProductId(list) });
  }
  write(KEYS.products, list);
  return list;
}

export function deleteProduct(id) {
  const list = getProducts().filter((p) => p.id !== id);
  write(KEYS.products, list);
  return list;
}

export function generateProductId(existing = getProducts()) {
  // Find the highest numeric tail of the existing IDs and increment.
  let max = 0;
  for (const p of existing) {
    const tail = parseInt(String(p.id).replace(/\D/g, ''), 10);
    if (!Number.isNaN(tail) && tail > max) max = tail;
  }
  return `trf-${String(max + 1).padStart(3, '0')}`;
}

/* -------------------------------------------------------------------------- */
/*  Orders                                                                     */
/* -------------------------------------------------------------------------- */

export function getOrders() {
  seed();
  return read(KEYS.orders, []);
}

export function getOrder(id) {
  return getOrders().find((o) => o.id === id) || null;
}

export function updateOrderStatus(id, status) {
  const list = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  write(KEYS.orders, list);
  return list;
}

export function deleteOrder(id) {
  const list = getOrders().filter((o) => o.id !== id);
  write(KEYS.orders, list);
  return list;
}

/* -------------------------------------------------------------------------- */
/*  Settings                                                                   */
/* -------------------------------------------------------------------------- */

export function getSettings() {
  seed();
  return { ...DEFAULT_SETTINGS, ...read(KEYS.settings, {}) };
}

export function updateSettings(patch) {
  const next = { ...getSettings(), ...patch };
  write(KEYS.settings, next);
  return next;
}

/* -------------------------------------------------------------------------- */
/*  Dangerous: reset everything to seed                                        */
/* -------------------------------------------------------------------------- */

export function resetStore() {
  localStorage.removeItem(KEYS.products);
  localStorage.removeItem(KEYS.orders);
  localStorage.removeItem(KEYS.settings);
  localStorage.removeItem(KEYS.version);
  seed();
  window.dispatchEvent(new CustomEvent('trf:store-change', { detail: { key: 'all' } }));
}

/* -------------------------------------------------------------------------- */
/*  Reactive subscription                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Subscribe to any store change. Returns an unsubscribe function.
 * Used by pages that want to re-render after a mutation in another tab
 * or after a write from inside the same tab.
 */
export function subscribe(handler) {
  const onCustom = (e) => handler(e.detail?.key ?? 'unknown');
  const onStorage = (e) => {
    if (Object.values(KEYS).includes(e.key)) handler(e.key);
  };
  window.addEventListener('trf:store-change', onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener('trf:store-change', onCustom);
    window.removeEventListener('storage', onStorage);
  };
}
