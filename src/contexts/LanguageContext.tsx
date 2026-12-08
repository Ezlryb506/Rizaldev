'use client';

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';

export type SupportedLanguage = 'en' | 'id';

type LanguageContextValue = {
  language: SupportedLanguage;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

function detectClientLanguage(): SupportedLanguage {
  try {
    const url = new URL(window.location.href);
    const urlLang = url.searchParams.get('lang');
    if (urlLang === 'en' || urlLang === 'id') {
      return urlLang;
    }

    const savedLanguage = localStorage.getItem('portfolio-language') as SupportedLanguage | null;
    if (savedLanguage === 'en' || savedLanguage === 'id') {
      return savedLanguage;
    }

    const prefers =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    const prefersLower = prefers.map((l) => (l || '').toLowerCase());
    const hasID = prefersLower.some((l) => l.startsWith('id'));
    const hasEN = prefersLower.some((l) => l.startsWith('en'));

    const tz = (() => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      } catch {
        return '';
      }
    })();
    const isIDTz = ['asia/jakarta', 'asia/makassar', 'asia/jayapura'].includes(tz.toLowerCase());

    if (hasID || isIDTz) return 'id';
    if (hasEN) return 'en';
  } catch {
    // Fallback to English
  }
  return 'en';
}

type ProviderProps = { children: React.ReactNode; initialLanguage?: SupportedLanguage };

export const LanguageProvider = ({ children, initialLanguage }: ProviderProps) => {
  const [userLanguage, setUserLanguage] = useState<SupportedLanguage | null>(null);
  const clientDetectedLanguage = useSyncExternalStore(
    () => () => {},
    detectClientLanguage,
    () => 'en' as SupportedLanguage
  );

  const language: SupportedLanguage = userLanguage ?? initialLanguage ?? clientDetectedLanguage;

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    document.body.classList.remove('lang-en', 'lang-id');
    document.body.classList.add(`lang-${language}`);
  }, [language]);

  const toggleLanguage = () => {
    const newLanguage: SupportedLanguage = language === 'en' ? 'id' : 'en';
    setUserLanguage(newLanguage);
    try {
      localStorage.setItem('portfolio-language', newLanguage);
      // keep server in sync on next requests
      document.cookie = `lang=${newLanguage}; path=/; max-age=${60 * 60 * 24 * 365}`;
    } catch {}
  };

  const value: LanguageContextValue = {
    language,
    toggleLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
