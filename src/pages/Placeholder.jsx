import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Placeholder — used for 404 / unknown routes. Bilingual.
 */
export default function Placeholder({ title }) {
  const { t } = useLang();
  // If the caller passes the English string "Page not found", show the
  // translated version. Anything else, show as-is (caller controls).
  const displayTitle =
    title === 'Page not found' ? t('placeholder.notFound') : title;

  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 pt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="rule" />
          <span className="eyebrow">{t('placeholder.eyebrow')}</span>
          <span className="rule" />
        </div>
        <h1 className="font-display text-4xl text-charcoal-900 sm:text-5xl">
          {displayTitle}
        </h1>
        <p className="mt-5 text-taupe-600">{t('placeholder.body')}</p>
        <div className="mt-10 flex justify-center">
          <Button as={Link} to="/" variant="primary">
            {t('placeholder.cta')}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
