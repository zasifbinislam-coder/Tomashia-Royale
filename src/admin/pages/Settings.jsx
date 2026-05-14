import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Check, RotateCcw } from 'lucide-react';
import { AdminPage } from '../AdminLayout.jsx';
import useStoreSnapshot from '../useStoreSnapshot.js';
import { getSettings, updateSettings, resetStore } from '../store.js';

/**
 * Settings — brand & contact details for the storefront.
 *
 * The storefront doesn't yet *read* these values (it still references
 * hard-coded brand strings in components), but the store and form are in
 * place so the next iteration can swap them in trivially.
 */
export default function Settings() {
  const saved = useStoreSnapshot(() => getSettings());
  const [form, setForm] = useState(saved);
  const [flash, setFlash] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    updateSettings(form);
    setFlash(true);
    setTimeout(() => setFlash(false), 1500);
  }

  function onReset() {
    const ok = window.confirm(
      'Reset all demo data (products, orders, settings) back to the start?'
    );
    if (!ok) return;
    resetStore();
    setForm(getSettings());
  }

  return (
    <AdminPage
      title="Settings"
      description="Brand details used across the website and admin."
      actions={
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 border border-charcoal-900/20 px-4 py-2 text-[11px] uppercase tracking-royale text-charcoal-900 transition-colors hover:border-charcoal-900"
        >
          <RotateCcw size={14} strokeWidth={1.5} />
          Reset Demo Data
        </button>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-2">
        <Card title="Brand">
          <Field
            label="Brand Name"
            value={form.brandName}
            onChange={(v) => update('brandName', v)}
          />
          <Field
            label="Tagline"
            value={form.tagline}
            onChange={(v) => update('tagline', v)}
          />
        </Card>

        <Card title="Contact">
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={(v) => update('email', v)}
          />
          <Field
            label="Phone"
            value={form.phone}
            onChange={(v) => update('phone', v)}
          />
          <Field
            label="Address"
            as="textarea"
            rows={2}
            value={form.address}
            onChange={(v) => update('address', v)}
          />
          <Field
            label="Hours"
            value={form.hours}
            onChange={(v) => update('hours', v)}
          />
        </Card>

        <Card title="Social">
          <Field
            label="Facebook URL"
            value={form.facebook}
            onChange={(v) => update('facebook', v)}
          />
          <Field
            label="Instagram URL"
            value={form.instagram}
            onChange={(v) => update('instagram', v)}
          />
        </Card>

        <Card title="Save">
          <p className="text-sm text-taupe-600">
            Changes are saved to your browser. To show them on the public website,
            this needs to be connected to a real backend later.
          </p>
          <button
            type="submit"
            className="mt-4 inline-flex items-center gap-2 bg-charcoal-900 px-6 py-3 text-[11px] uppercase tracking-royale text-cream transition-colors hover:bg-charcoal-700"
          >
            <Save size={14} strokeWidth={1.5} />
            Save Settings
          </button>
        </Card>
      </form>

      {flash && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-charcoal-900 px-5 py-3 text-sm text-cream shadow-card"
        >
          <Check size={16} strokeWidth={2} className="text-brass-300" />
          Settings saved
        </motion.div>
      )}
    </AdminPage>
  );
}

function Card({ title, children }) {
  return (
    <section className="border border-charcoal-900/10 bg-cream p-6 md:p-8">
      <h2 className="mb-5 font-display text-lg text-charcoal-900">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, value, onChange, as = 'input', ...rest }) {
  const Tag = as;
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-royale text-taupe-500">
        {label}
      </label>
      <Tag
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border border-charcoal-900/20 bg-cream px-3 py-2.5 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:border-charcoal-900 focus:outline-none"
        {...rest}
      />
    </div>
  );
}
