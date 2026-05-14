import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trees, Hammer, Award, Leaf, ChevronRight } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Button from '../components/Button.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';

/**
 * About — bilingual brand-story page. All copy comes from translations.
 */
const VALUE_ICONS = [
  <Trees size={22} strokeWidth={1.5} key="i1" />,
  <Hammer size={22} strokeWidth={1.5} key="i2" />,
  <Award size={22} strokeWidth={1.5} key="i3" />,
  <Leaf size={22} strokeWidth={1.5} key="i4" />,
];

const MATERIAL_IMAGES = [
  'https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1604061986761-d9d0cc41b0d1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
];

export default function About() {
  const { t } = useLang();
  const process = t('aboutPage.process');
  const materials = t('aboutPage.materials');
  const values = t('aboutPage.values');
  const manifestoBody = t('aboutPage.manifestoBody');

  return (
    <>
      <PageHero
        crumbs={[{ label: t('aboutPage.crumbHome'), to: '/' }, { label: t('aboutPage.crumbAbout') }]}
        eyebrow={t('aboutPage.eyebrow')}
        title={t('aboutPage.title')}
        subtitle={t('aboutPage.subtitle')}
        image="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=2000&q=80"
        tone="dark"
      />

      {/* Manifesto */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <span className="eyebrow">{t('aboutPage.manifestoEyebrow')}</span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-charcoal-900 md:text-4xl">
              {t('aboutPage.manifestoTitle')}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 text-base leading-relaxed text-taupe-600 md:col-span-8 md:text-lg"
          >
            {(Array.isArray(manifestoBody) ? manifestoBody : []).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <SectionHeading
            eyebrow={t('aboutPage.processEyebrow')}
            title={t('aboutPage.processTitle')}
            subtitle={t('aboutPage.processSubtitle')}
            align="center"
            className="mx-auto"
          />

          <div className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            {(Array.isArray(process) ? process : []).map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="font-display text-5xl text-brass-400 md:text-6xl">
                  {p.step}
                </div>
                <h3 className="mt-4 font-display text-xl text-charcoal-900">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe-600">{p.body}</p>

                {i < (Array.isArray(process) ? process.length : 0) - 1 && (
                  <ChevronRight
                    size={16}
                    strokeWidth={1.5}
                    className="absolute -right-3 top-6 hidden text-charcoal-900/20 md:block"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <SectionHeading
            eyebrow={t('aboutPage.materialsEyebrow')}
            title={t('aboutPage.materialsTitle')}
            subtitle={t('aboutPage.materialsSubtitle')}
            align="center"
            className="mx-auto"
          />

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {(Array.isArray(materials) ? materials : []).map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden"
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={MATERIAL_IMAGES[i] ?? MATERIAL_IMAGES[0]}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.05]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent p-5">
                  <p className="font-display text-lg text-cream">{m.name}</p>
                  <p className="mt-1 text-xs text-cream/70">{m.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values rail */}
      <section className="bg-beige-50">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <SectionHeading
            eyebrow={t('aboutPage.valuesEyebrow')}
            title={t('aboutPage.valuesTitle')}
            align="center"
            className="mx-auto"
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(Array.isArray(values) ? values : []).map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-cream p-8"
              >
                <span className="text-brass-500">{VALUE_ICONS[i] ?? VALUE_ICONS[0]}</span>
                <h3 className="mt-5 font-display text-xl text-charcoal-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe-600">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Atelier strip */}
      <section className="relative isolate overflow-hidden bg-charcoal-900 text-cream">
        <div className="absolute inset-0 -z-10 opacity-50">
          <img
            src="https://images.unsplash.com/photo-1568871391746-b46d59cf8a08?auto=format&fit=crop&w=2000&q=80"
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/80 to-charcoal-900/30" />
        </div>

        <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <span className="eyebrow text-brass-300">{t('aboutPage.atelierEyebrow')}</span>
          <h2 className="mt-5 font-display text-3xl text-cream sm:text-4xl md:text-5xl">
            {t('aboutPage.atelierTitle')}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-cream/70">{t('aboutPage.atelierBody')}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button as={Link} to="/contact" variant="light">
              {t('aboutPage.atelierBook')}
            </Button>
            <Button as={Link} to="/shop" variant="ghost-light">
              {t('aboutPage.atelierBrowse')}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
