import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { LANGS, translations } from './translations.js';

/**
 * LanguageContext — bilingual storefront state.
 *
 * Exposes:
 *   - lang        : 'en' | 'bn'
 *   - setLang     : (next) => void   (also persists to localStorage)
 *   - t           : (path, fallback?) => string | string[]
 *   - tNumber     : (n) => string    (Latin or Bengali numerals)
 *   - tBDT        : (n) => string    (price with Tk./৳ prefix)
 *
 * Persistence:
 *   - Stored under `trf.lang` in localStorage so refreshes preserve choice.
 *   - The <html lang="…"> attribute is updated so screen readers and the
 *     browser know which language the page is in.
 */
const KEY = 'trf.lang';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
  tNumber: (n) => String(n),
  tBDT: (n) => `Tk. ${n}`,
});

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/** Convert "1,85,000" → "১,৮৫,০০০"  (digits only, leaves punctuation as-is). */
function toBengaliNumerals(input) {
  return String(input).replace(/[0-9]/g, (d) => BN_DIGITS[+d]);
}

/** Walk a dotted path through a nested object. Returns undefined if missing. */
function readPath(obj, path) {
  if (!obj) return undefined;
  let cur = obj;
  for (const part of path.split('.')) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored && translations[stored]) return stored;
    } catch {
      /* localStorage unavailable */
    }
    return 'en';
  });

  // Sync <html lang> so screen readers know which language the page is in
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
  }, [lang]);

  const setLang = useCallback((next) => {
    if (!translations[next]) return;
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  /**
   * t(path[, fallback]) — main translation function.
   *
   * Lookup order: current language → English fallback → provided `fallback`
   * argument → the path itself (so missing keys are obvious during dev).
   */
  const t = useCallback(
    (path, fallback) => {
      const fromCurrent = readPath(translations[lang], path);
      if (fromCurrent !== undefined) return fromCurrent;
      const fromEn = readPath(translations.en, path);
      if (fromEn !== undefined) return fromEn;
      return fallback ?? path;
    },
    [lang]
  );

  /** Format a number with the current language's numeral system. */
  const tNumber = useCallback(
    (n) => {
      const grouped = new Intl.NumberFormat('en-IN', {
        maximumFractionDigits: 0,
      }).format(n);
      return lang === 'bn' ? toBengaliNumerals(grouped) : grouped;
    },
    [lang]
  );

  /** Format a BDT price with the right prefix in the current language. */
  const tBDT = useCallback(
    (n) => {
      const prefix = lang === 'bn' ? '৳' : 'Tk.';
      return `${prefix} ${tNumber(n)}`;
    },
    [lang, tNumber]
  );

  const value = useMemo(
    () => ({ lang, setLang, t, tNumber, tBDT }),
    [lang, setLang, t, tNumber, tBDT]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}

export { LANGS };
