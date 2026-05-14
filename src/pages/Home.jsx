import Hero from '../sections/Hero.jsx';
import Marquee from '../sections/Marquee.jsx';
import FeaturedCategories from '../sections/FeaturedCategories.jsx';
import TrendingProducts from '../sections/TrendingProducts.jsx';
import Craftsmanship from '../sections/Craftsmanship.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import VisitAtelier from '../sections/VisitAtelier.jsx';

/**
 * Home page composition.
 *
 * Order is deliberate:
 *   1. Hero            — anchor the brand and CTA
 *   2. Marquee         — quiet transition; reinforces craft language
 *   3. Categories      — let the visitor self-select a room
 *   4. Trending        — let them browse curated bestsellers
 *   5. Craftsmanship   — earn trust with the story
 *   6. Testimonials    — third-party validation
 *   7. Visit Atelier   — closing CTA before the footer
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedCategories />
      <TrendingProducts />
      <Craftsmanship />
      <Testimonials />
      <VisitAtelier />
    </>
  );
}
