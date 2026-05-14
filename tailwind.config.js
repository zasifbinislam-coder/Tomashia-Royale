/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ------------------------------------------------------------------
           Theme rebased on the Tomashia Royale logo:
             - Deep navy / near-black marble background
             - Warm royal gold ornamentation
             - Tiny ruby red accent (from the crown jewels)

           We kept the legacy class names `charcoal-*` and `brass-*` so the
           rest of the codebase doesn't need a rename — but the values are
           now the logo's navy and gold. The cream/ivory/taupe/beige tones
           still serve as the warm light backdrops the storefront sits on.
        */
        cream: '#F8F5F0',
        ivory: '#FBF8F3',
        beige: {
          50: '#F5EFE6',
          100: '#EBE2D3',
          200: '#D9C9B0',
          300: '#C2AC8A',
        },
        taupe: {
          400: '#A89684',
          500: '#8C7B6B',
          600: '#6E6052',
        },

        /* Royal navy — the marble background of the logo */
        charcoal: {
          700: '#1F2440',
          800: '#131830',
          900: '#0A0E1F',
        },

        /* Royal gold — the metalwork of the logo */
        brass: {
          300: '#E6C766', // light gold highlight
          400: '#D4AF37', // true gold
          500: '#B8941F', // deep gold (hover)
        },

        /* Ruby — the crown jewel accent, used sparingly */
        ruby: {
          500: '#9B1B30',
          600: '#7B1424',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Serif Bengali"', 'serif'],
        sans: ['Inter', '"Hind Siliguri"', 'Lato', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        royale: '0.18em',
      },
      boxShadow: {
        soft: '0 10px 40px -15px rgba(10, 14, 31, 0.30)',
        card: '0 20px 50px -20px rgba(10, 14, 31, 0.40)',
        gold: '0 10px 30px -15px rgba(212, 175, 55, 0.45)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 38s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
