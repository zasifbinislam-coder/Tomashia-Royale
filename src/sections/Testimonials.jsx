import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * Testimonials — bilingual editorial quotes.
 * Quote text is fully translated; names and places too.
 */
export default function Testimonials() {
  const { t } = useLang();
  const quotes = t('testimonials.quotes');

  return (
    <section className="bg-beige-50">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {(Array.isArray(quotes) ? quotes : []).map((q, i) => (
            <motion.figure
              key={q.name + i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col bg-cream p-8 md:p-10"
            >
              <Quote size={28} strokeWidth={1.2} className="text-brass-400" aria-hidden />
              <blockquote className="mt-5 font-display text-xl leading-snug text-charcoal-900 md:text-2xl">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-charcoal-900/10 pt-5 text-sm">
                <span className="font-medium text-charcoal-900">{q.name}</span>
                <span className="text-taupe-500">·</span>
                <span className="text-taupe-500">{q.place}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
