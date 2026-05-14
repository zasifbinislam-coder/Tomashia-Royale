import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Footer — four-column editorial layout, fully bilingual.
 */
export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="relative mt-16 bg-charcoal-900 text-cream/80">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brass-400/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/brand/logo.jpg"
                alt=""
                aria-hidden
                className="h-12 w-12 rounded-full object-cover ring-1 ring-brass-400/40"
              />
              <span className="flex flex-col leading-tight">
                <span lang="en" className="font-display text-xl text-cream">
                  {t('brand.name')}
                </span>
                <span className="text-[10px] uppercase tracking-royale text-brass-300">
                  {t('footer.taglineShort')}
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60">
              {t('footer.blurb')}
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 max-w-md"
              aria-label={t('footer.newsletterEyebrow')}
            >
              <label htmlFor="newsletter" className="eyebrow text-brass-300">
                {t('footer.newsletterEyebrow')}
              </label>
              <div className="mt-3 flex items-center gap-0 border-b border-cream/20 focus-within:border-brass-400">
                <input
                  id="newsletter"
                  type="email"
                  required
                  placeholder={t('footer.newsletterPlaceholder')}
                  className="w-full bg-transparent py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
                />
                <motion.button
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  type="submit"
                  aria-label={t('footer.newsletterCta')}
                  className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center text-brass-300 transition-colors hover:text-brass-400"
                >
                  <ArrowRight size={18} strokeWidth={1.5} />
                </motion.button>
              </div>
              <p className="mt-3 text-xs text-cream/40">
                {t('footer.newsletterNote')}
              </p>
            </form>
          </div>

          <FooterColumn title={t('footer.colDiscover')} className="md:col-span-2">
            <FooterLink to="/shop">{t('footer.links.shopAll')}</FooterLink>
            <FooterLink to="/shop">{t('footer.links.livingRoom')}</FooterLink>
            <FooterLink to="/shop">{t('footer.links.bedroom')}</FooterLink>
            <FooterLink to="/shop">{t('footer.links.dining')}</FooterLink>
            <FooterLink to="/shop">{t('footer.links.office')}</FooterLink>
          </FooterColumn>

          <FooterColumn title={t('footer.colHouse')} className="md:col-span-2">
            <FooterLink to="/about">{t('footer.links.ourStory')}</FooterLink>
            <FooterLink to="/about">{t('footer.links.craftsmanship')}</FooterLink>
            <FooterLink to="/about">{t('footer.links.materials')}</FooterLink>
            <FooterLink to="/contact">{t('footer.links.tradeProgram')}</FooterLink>
            <FooterLink to="/contact">{t('footer.links.press')}</FooterLink>
          </FooterColumn>

          <div className="md:col-span-3">
            <h4 className="eyebrow text-brass-300">{t('footer.colVisit')}</h4>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex items-start gap-3">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass-300" />
                <span>
                  <span lang="en">{t('footer.atelierName')}</span>
                  <br />
                  {t('footer.address')}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} strokeWidth={1.5} className="shrink-0 text-brass-300" />
                <span className="flex flex-col gap-1">
                  <a
                    href="tel:+8801775601766"
                    className="transition-colors hover:text-cream"
                  >
                    01775-601766
                  </a>
                  <a
                    href="tel:+8801719101459"
                    className="transition-colors hover:text-cream"
                  >
                    01719-101459
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} strokeWidth={1.5} className="shrink-0 text-brass-300" />
                <a
                  href="mailto:hello@tomashiaroyale.com"
                  className="transition-colors hover:text-cream"
                >
                  hello@tomashiaroyale.com
                </a>
              </li>
            </ul>

            <div className="mt-7 flex items-center gap-3">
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
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} <span lang="en">{t('brand.name')}</span>. {t('footer.bottom.rights')}
          </p>
          <ul className="flex flex-wrap items-center gap-6">
            <li>
              <a href="#" className="transition-colors hover:text-cream">{t('footer.bottom.privacy')}</a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-cream">{t('footer.bottom.terms')}</a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-cream">{t('footer.bottom.shipping')}</a>
            </li>
            <li>
              <Link to="/admin" className="transition-colors hover:text-cream">
                {t('footer.bottom.adminLink')}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children, className = '' }) {
  return (
    <div className={className}>
      <h4 className="eyebrow text-brass-300">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm text-cream/70">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="inline-block transition-colors duration-300 hover:text-cream">
        {children}
      </Link>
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
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-500 ease-silk hover:border-brass-400 hover:text-brass-300"
    >
      {icon}
    </a>
  );
}
