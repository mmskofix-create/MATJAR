import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { dictionaries, type Dictionary } from '../i18n/translations';
import type { Language, LocalizedText } from '../types/matjar';

const STORAGE_KEY = 'matjar_language';

interface LanguageContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Language) => void;
  t: Dictionary;
  pickText: (obj?: LocalizedText | null) => string;
  hasText: (obj?: LocalizedText | null, targetLang?: Language) => boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ml' || saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
    return 'en';
  });

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang, dir]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  // Strict per-language lookup: never silently mixes languages when a translation is empty
  const pickText = (obj?: LocalizedText | null): string => {
    if (!obj) return '';
    return (obj[lang] || '').trim();
  };

  const hasText = (obj?: LocalizedText | null, targetLang?: Language): boolean => {
    if (!obj) return false;
    const key = targetLang ?? lang;
    return Boolean(obj[key] && obj[key].trim().length > 0);
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang, t: dictionaries[lang], pickText, hasText }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
