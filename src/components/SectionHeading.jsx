import { motion } from 'framer-motion';

/**
 * SectionHeading — editorial-style heading used at the top of every section.
 * Renders an eyebrow label, a serif title, and an optional subtitle, with a
 * brass hairline beneath the eyebrow.
 *
 * Animation: fades up on scroll into view (one-shot).
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <div className="mb-5 flex items-center gap-3">
          <span className="rule" />
          <span className="eyebrow">{eyebrow}</span>
          <span className="rule" />
        </div>
      )}

      <h2 className="font-display text-3xl leading-[1.1] text-charcoal-900 sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-taupe-600 md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.header>
  );
}
