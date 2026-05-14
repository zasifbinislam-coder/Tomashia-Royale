import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Trash2, Check } from 'lucide-react';
import { AdminPage } from '../AdminLayout.jsx';
import { getProduct, upsertProduct, deleteProduct, generateProductId } from '../store.js';
import { useLang } from '../../i18n/LanguageContext.jsx';

/**
 * ProductForm — used for both "new" (no :id) and "edit" (:id present).
 *
 * Field model mirrors products.json: id, name, category, price, material,
 * colors (comma-separated), tag, trending, image, description, rating, reviews.
 *
 * Submit writes to the localStorage store and navigates back to the list.
 */
const CATEGORIES = ['Living Room', 'Bedroom', 'Dining', 'Office'];
const TAGS = ['', 'New', 'Bestseller', 'Limited'];

const EMPTY = {
  id: '',
  name: '',
  category: CATEGORIES[0],
  price: 0,
  material: '',
  colors: '',
  tag: '',
  trending: false,
  image: '',
  description: '',
  rating: 4.8,
  reviews: 0,
};

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const { tBDT } = useLang();

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  // Load existing product when editing
  useEffect(() => {
    if (!isEdit) {
      setForm({ ...EMPTY, id: generateProductId() });
      return;
    }
    const p = getProduct(id);
    if (p) {
      setForm({
        ...EMPTY,
        ...p,
        colors: Array.isArray(p.colors) ? p.colors.join(', ') : '',
        tag: p.tag ?? '',
      });
    } else {
      // Unknown ID — kick the user back to the list
      navigate('/admin/products', { replace: true });
    }
  }, [id, isEdit, navigate]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.image.trim()) next.image = 'An image URL is required.';
    if (!form.price || form.price <= 0) next.price = 'Price must be greater than zero.';
    if (!form.category) next.category = 'Pick a category.';
    if (!form.description.trim() || form.description.trim().length < 10)
      next.description = 'A short description (10+ characters) helps the listing.';
    return next;
  }

  function onSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      ...form,
      price: Number(form.price),
      rating: Number(form.rating),
      reviews: Number(form.reviews),
      colors: form.colors
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      tag: form.tag || null,
    };

    upsertProduct(payload);
    setSaved(true);
    setTimeout(() => navigate('/admin/products'), 700);
  }

  function onDelete() {
    if (!isEdit) return;
    const ok = window.confirm(`Delete "${form.name}"? This cannot be undone.`);
    if (!ok) return;
    deleteProduct(id);
    navigate('/admin/products');
  }

  return (
    <AdminPage
      title={isEdit ? 'Edit Product' : 'New Product'}
      description={
        isEdit
          ? 'Update the details below. Changes show up on the website right away.'
          : 'Add a new product. It will show up on the website as soon as you save.'
      }
      actions={
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-royale text-taupe-500 transition-colors hover:text-charcoal-900"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to list
        </Link>
      }
    >
      <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-3">
        {/* Left: main fields */}
        <div className="space-y-6 lg:col-span-2">
          <Card title="Essentials">
            <Field
              label="Product ID"
              value={form.id}
              onChange={(v) => update('id', v)}
              hint="Used in the URL and inventory. Auto-generated for new products — only change this if you know what you're doing."
            />
            <Field
              label="Name"
              required
              value={form.name}
              onChange={(v) => update('name', v)}
              placeholder="e.g. Aurelia Velvet Sofa"
              error={errors.name}
            />
            <Field
              label="Description"
              as="textarea"
              rows={4}
              required
              value={form.description}
              onChange={(v) => update('description', v)}
              placeholder="One or two sentences. What makes this product special?"
              error={errors.description}
            />
          </Card>

          <Card title="Pricing & Stock">
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Price (BDT)"
                type="number"
                required
                min={0}
                step={500}
                value={form.price}
                onChange={(v) => update('price', v)}
                error={errors.price}
                hint={form.price > 0 ? `Shown as ${tBDT(form.price)}` : null}
              />
              <Field
                label="Reviews count"
                type="number"
                min={0}
                value={form.reviews}
                onChange={(v) => update('reviews', v)}
              />
              <Field
                label="Rating"
                type="number"
                min={0}
                max={5}
                step={0.1}
                value={form.rating}
                onChange={(v) => update('rating', v)}
              />
              <div>
                <label className="block text-[11px] uppercase tracking-royale text-taupe-500">
                  Tag
                </label>
                <select
                  value={form.tag}
                  onChange={(e) => update('tag', e.target.value)}
                  className="mt-2 w-full border border-charcoal-900/20 bg-cream px-3 py-2.5 text-sm text-charcoal-900 focus:border-charcoal-900 focus:outline-none"
                >
                  {TAGS.map((t) => (
                    <option key={t} value={t}>
                      {t || '—'}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          <Card title="Details">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-[11px] uppercase tracking-royale text-taupe-500">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => update('category', e.target.value)}
                  className="mt-2 w-full border border-charcoal-900/20 bg-cream px-3 py-2.5 text-sm text-charcoal-900 focus:border-charcoal-900 focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <Field
                label="Material"
                value={form.material}
                onChange={(v) => update('material', v)}
                placeholder="Walnut · Brass · Linen"
                hint="Separate each material with a middle dot (·) so filters work properly."
              />
              <Field
                label="Colours"
                value={form.colors}
                onChange={(v) => update('colors', v)}
                placeholder="Bone, Charcoal, Olive"
                hint="Comma-separated list."
                className="md:col-span-2"
              />
              <div className="md:col-span-2">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={form.trending}
                    onChange={(e) => update('trending', e.target.checked)}
                    className="h-4 w-4 accent-charcoal-900"
                  />
                  <span className="text-sm text-charcoal-900">
                    Show on the homepage <em className="text-taupe-500">(trending)</em>
                  </span>
                </label>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: image + actions */}
        <div className="space-y-6">
          <Card title="Image">
            <Field
              label="Image URL"
              required
              value={form.image}
              onChange={(v) => update('image', v)}
              placeholder="https://…"
              error={errors.image}
              hint="Paste any direct image link here."
            />
            <div className="mt-4 aspect-square w-full overflow-hidden bg-beige-100">
              {form.image ? (
                <img
                  src={form.image}
                  alt="Product preview"
                  className="h-full w-full object-cover"
                  onError={(e) => (e.currentTarget.style.opacity = '0.3')}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-taupe-500">
                  Preview will appear here
                </div>
              )}
            </div>
          </Card>

          <Card title="Actions">
            <div className="space-y-3">
              <button
                type="submit"
                disabled={saved}
                className="inline-flex w-full items-center justify-center gap-2 bg-charcoal-900 px-5 py-3 text-[11px] uppercase tracking-royale text-cream transition-colors hover:bg-charcoal-700 disabled:opacity-60"
              >
                {saved ? (
                  <>
                    <Check size={14} strokeWidth={1.5} />
                    Saved
                  </>
                ) : (
                  <>
                    <Save size={14} strokeWidth={1.5} />
                    {isEdit ? 'Save Changes' : 'Add Product'}
                  </>
                )}
              </button>

              {isEdit && (
                <button
                  type="button"
                  onClick={onDelete}
                  className="inline-flex w-full items-center justify-center gap-2 border border-red-200 px-5 py-3 text-[11px] uppercase tracking-royale text-red-700 transition-colors hover:bg-red-50"
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                  Delete Product
                </button>
              )}

              <Link
                to="/admin/products"
                className="inline-flex w-full items-center justify-center gap-2 border border-charcoal-900/20 px-5 py-3 text-[11px] uppercase tracking-royale text-charcoal-900 transition-colors hover:border-charcoal-900"
              >
                Cancel
              </Link>
            </div>
          </Card>
        </div>
      </form>

      {/* Saved toast */}
      {saved && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-charcoal-900 px-5 py-3 text-sm text-cream shadow-card"
        >
          <Check size={16} strokeWidth={2} className="text-brass-300" />
          Saved. Redirecting…
        </motion.div>
      )}
    </AdminPage>
  );
}

/* -------------------------------------------------------------------------- */

function Card({ title, children }) {
  return (
    <section className="border border-charcoal-900/10 bg-cream p-6 md:p-8">
      <h2 className="mb-5 font-display text-lg text-charcoal-900">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  error,
  required,
  value,
  onChange,
  as = 'input',
  className = '',
  ...rest
}) {
  const Tag = as;
  return (
    <div className={className}>
      <label className="block text-[11px] uppercase tracking-royale text-taupe-500">
        {label}
        {required && <span className="ml-1 text-red-700">*</span>}
      </label>
      <Tag
        value={value ?? ''}
        onChange={(e) =>
          onChange(rest.type === 'number' ? Number(e.target.value) : e.target.value)
        }
        className={`mt-2 w-full border bg-cream px-3 py-2.5 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:outline-none ${
          error
            ? 'border-red-300 focus:border-red-700'
            : 'border-charcoal-900/20 focus:border-charcoal-900'
        }`}
        {...rest}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-red-700">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-taupe-500">{hint}</p>
      )}
    </div>
  );
}
