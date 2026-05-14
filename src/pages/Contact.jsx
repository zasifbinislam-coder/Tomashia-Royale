import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Check,
  ChevronDown,
} from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Button from '../components/Button.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Contact — bilingual: hero, info card, form, embedded map, FAQ.
 */
export default function Contact() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        crumbs={[
          { label: t('contactPage.crumbHome'), to: '/' },
          { label: t('contactPage.crumbContact') },
        ]}
        eyebrow={t('contactPage.eyebrow')}
        title={t('contactPage.title')}
        subtitle={t('contactPage.subtitle')}
        tone="light"
      />

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 md:grid-cols-12 md:gap-16 md:px-10 md:pb-32">
          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <span className="eyebrow">{t('contactPage.sideEyebrow')}</span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-charcoal-900 md:text-4xl">
              {t('contactPage.sideTitle')}
            </h2>
            <p className="mt-4 text-taupe-600">{t('contactPage.sideBody')}</p>

            <ul className="mt-10 space-y-6 text-sm">
              <InfoLine
                icon={<MapPin size={18} strokeWidth={1.5} />}
                label={t('contactPage.labels.address')}
              >
                {t('contactPage.address')
                  .split('\n')
                  .map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
              </InfoLine>

              <InfoLine
                icon={<Phone size={18} strokeWidth={1.5} />}
                label={t('contactPage.labels.phone')}
              >
                <span className="flex flex-col gap-1">
                  <a
                    href="tel:+8801775601766"
                    className="transition-colors hover:text-brass-500"
                  >
                    01775-601766
                  </a>
                  <a
                    href="tel:+8801719101459"
                    className="transition-colors hover:text-brass-500"
                  >
                    01719-101459
                  </a>
                </span>
              </InfoLine>

              <InfoLine
                icon={<Mail size={18} strokeWidth={1.5} />}
                label={t('contactPage.labels.email')}
              >
                <a
                  href="mailto:hello@tomashiaroyale.com"
                  className="transition-colors hover:text-brass-500"
                >
                  hello@tomashiaroyale.com
                </a>
              </InfoLine>

              <InfoLine
                icon={<Clock size={18} strokeWidth={1.5} />}
                label={t('contactPage.labels.hours')}
              >
                {t('contactPage.hours')
                  .split('\n')
                  .map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
              </InfoLine>
            </ul>

            <div className="mt-10 flex items-center gap-3">
              <SocialLink
                href="https://www.facebook.com/tomashiaroyalefurniture"
                label="Facebook"
                icon={<Facebook size={16} strokeWidth={1.5} />}
              />
              <SocialLink
                href="https://instagram.com/"
                label="Instagram"
                icon={<Instagram size={16} strokeWidth={1.5} />}
              />
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
          <div className="overflow-hidden border border-charcoal-900/10">
            <iframe
              title={t('contactPage.sideTitle')}
              src="https://www.openstreetmap.org/export/embed.html?bbox=91.10%2C23.94%2C91.13%2C23.98&layer=mapnik&marker=23.9571%2C91.1117"
              className="h-[420px] w-full"
              loading="lazy"
              style={{ filter: 'grayscale(0.4) contrast(0.95)' }}
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-6 py-24 md:px-10 md:py-32">
          <div className="text-center">
            <span className="eyebrow">{t('contactPage.faqEyebrow')}</span>
            <h2 className="mt-4 font-display text-3xl text-charcoal-900 md:text-4xl">
              {t('contactPage.faqTitle')}
            </h2>
          </div>

          <div className="mt-12">
            {(t('contactPage.faqs') || []).map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function InfoLine({ icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="mt-0.5 text-brass-500">{icon}</span>
      <div>
        <p className="text-[11px] uppercase tracking-royale text-taupe-500">{label}</p>
        <p className="mt-1 text-charcoal-900">{children}</p>
      </div>
    </li>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-900/15 text-charcoal-700 transition-all duration-500 ease-silk hover:border-brass-400 hover:text-brass-500"
    >
      {icon}
    </a>
  );
}

function ContactForm() {
  const { t } = useLang();
  const interests = t('contactPage.interests');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: (Array.isArray(interests) ? interests[0] : '') || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = t('contactPage.errName');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t('contactPage.errEmail');
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = t('contactPage.errMessage');
    }
    return next;
  }

  function onSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setSubmitted(true);
    }, 600);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full flex-col items-start justify-center bg-charcoal-900 p-10 text-cream md:p-14"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brass-400 text-charcoal-900">
          <Check size={22} strokeWidth={2} />
        </span>
        <h3 className="mt-6 font-display text-3xl text-cream">{t('contactPage.successTitle')}</h3>
        <p className="mt-3 max-w-md text-cream/70">
          {form.name && (
            <>
              {form.name.split(' ')[0]}
              {' — '}
            </>
          )}
          {t('contactPage.successBody')}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-ivory p-8 md:p-12" noValidate>
      <p className="eyebrow">{t('contactPage.formEyebrow')}</p>
      <h3 className="mt-2 font-display text-2xl text-charcoal-900 md:text-3xl">
        {t('contactPage.formTitle')}
      </h3>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Field
          label={t('contactPage.formName')}
          value={form.name}
          onChange={update('name')}
          error={errors.name}
          placeholder={t('contactPage.formNamePh')}
          autoComplete="name"
        />
        <Field
          label={t('contactPage.formEmail')}
          type="email"
          value={form.email}
          onChange={update('email')}
          error={errors.email}
          placeholder={t('contactPage.formEmailPh')}
          autoComplete="email"
        />
        <Field
          label={t('contactPage.formPhone')}
          type="tel"
          value={form.phone}
          onChange={update('phone')}
          placeholder={t('contactPage.formPhonePh')}
          autoComplete="tel"
        />
        <div>
          <label className="block text-[11px] uppercase tracking-royale text-taupe-500">
            {t('contactPage.formInterest')}
          </label>
          <select
            value={form.interest}
            onChange={update('interest')}
            className="mt-2 w-full border-b border-charcoal-900/20 bg-transparent py-3 text-sm text-charcoal-900 focus:border-charcoal-900 focus:outline-none"
          >
            {(Array.isArray(interests) ? interests : []).map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-[11px] uppercase tracking-royale text-taupe-500">
          {t('contactPage.formMessage')}
        </label>
        <textarea
          rows={5}
          value={form.message}
          onChange={update('message')}
          placeholder={t('contactPage.formMessagePh')}
          className={`mt-2 w-full resize-none border-b bg-transparent py-3 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:outline-none ${
            errors.message
              ? 'border-red-700/50 focus:border-red-700'
              : 'border-charcoal-900/20 focus:border-charcoal-900'
          }`}
        />
        {errors.message && <p className="mt-2 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button type="submit" variant="primary" size="lg" disabled={pending}>
          {pending ? t('contactPage.formSending') : t('contactPage.formSend')}
        </Button>
        <p className="text-xs text-taupe-500">{t('contactPage.formConsent')}</p>
      </div>
    </form>
  );
}

function Field({ label, error, ...rest }) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-royale text-taupe-500">{label}</label>
      <input
        {...rest}
        className={`mt-2 w-full border-b bg-transparent py-3 text-sm text-charcoal-900 placeholder:text-taupe-400 focus:outline-none ${
          error
            ? 'border-red-700/50 focus:border-red-700'
            : 'border-charcoal-900/20 focus:border-charcoal-900'
        }`}
      />
      {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
    </div>
  );
}

function FAQItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-charcoal-900/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-6 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-lg text-charcoal-900 md:text-xl">{q}</span>
        <ChevronDown
          size={20}
          strokeWidth={1.5}
          className={`shrink-0 text-charcoal-900 transition-transform duration-500 ease-silk ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="pb-6 pr-8 text-sm leading-relaxed text-taupe-600 md:text-base">{a}</p>
      </motion.div>
    </div>
  );
}
