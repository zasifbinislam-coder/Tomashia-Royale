import { forwardRef, useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button — three visual variants for the luxury palette.
 *
 *  primary   — solid charcoal with brass accent on hover (the workhorse CTA)
 *  ghost     — transparent with hairline border; reads as restrained / editorial
 *  light     — for use atop dark hero imagery
 *
 * Implementation note:
 *   `motion(Component)` MUST be created outside of render — calling it inside
 *   the component body creates a new motion component on every render, which
 *   breaks refs, defeats memoization, and silently degrades performance.
 *   We cache the wrapped component per `as` value via a module-scoped map.
 */

// Module-scoped cache of motion-wrapped element types. Created once,
// reused forever — so we don't re-wrap on each render.
const motionCache = new WeakMap();
const stringMotionCache = new Map();

function getMotionComponent(As) {
  if (typeof As === 'string') {
    // motion exposes ready-made primitives for strings (motion.button, motion.a, …)
    // — prefer those so we get the framer-native fast path.
    if (motion[As]) return motion[As];
    if (!stringMotionCache.has(As)) {
      stringMotionCache.set(As, motion.create ? motion.create(As) : motion(As));
    }
    return stringMotionCache.get(As);
  }

  if (!motionCache.has(As)) {
    motionCache.set(As, motion.create ? motion.create(As) : motion(As));
  }
  return motionCache.get(As);
}

const Button = forwardRef(function Button(
  { as: As = 'button', variant = 'primary', size = 'md', children, className = '', ...rest },
  ref
) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden ' +
    'font-sans text-[12px] uppercase tracking-royale transition-colors duration-500 ease-silk';

  const sizes = {
    sm: 'px-5 py-2.5',
    md: 'px-7 py-3.5',
    lg: 'px-9 py-4',
  };

  const variants = {
    primary:
      'bg-charcoal-900 text-cream hover:bg-charcoal-700 ' +
      'border border-charcoal-900 hover:border-charcoal-700',
    ghost:
      'bg-transparent text-charcoal-900 border border-charcoal-900/30 ' +
      'hover:border-charcoal-900 hover:text-charcoal-900',
    light:
      'bg-cream text-charcoal-900 border border-cream ' +
      'hover:bg-transparent hover:text-cream',
    'ghost-light':
      'bg-transparent text-cream border border-cream/40 hover:border-cream',
  };

  const MotionEl = useMemo(() => getMotionComponent(As), [As]);

  return (
    <MotionEl
      ref={ref}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {/* Brass underline that sweeps in on hover — a subtle royal flourish */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brass-400 transition-transform duration-700 ease-silk group-hover:scale-x-100"
      />
    </MotionEl>
  );
});

export default Button;
