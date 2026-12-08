'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type SupportedAccent = 'emerald' | 'cobalt';

type AccentColorContextValue = {
  accentColor: SupportedAccent;
  setAccentColor: (accent: SupportedAccent) => void;
  toggleAccentColor: () => void;
};

const STORAGE_KEY = 'portfolio-accent';
const LEGACY_ACCENT_MAP: Record<string, SupportedAccent> = {
  emerald: 'emerald',
  cobalt: 'cobalt',
  green: 'emerald',
  blue: 'cobalt',
};

const AccentColorContext = createContext<AccentColorContextValue | undefined>(undefined);

export const useAccentColor = () => {
  const context = useContext(AccentColorContext);
  if (!context) {
    throw new Error('useAccentColor must be used within an AccentColorProvider');
  }
  return context;
};

export const AccentColorProvider = ({ children }: { children: React.ReactNode }) => {
  const [accentColor, setAccentColorState] = useState<SupportedAccent>('emerald');

  useEffect(() => {
    try {
      const savedAccent = localStorage.getItem(STORAGE_KEY);
      if (savedAccent && savedAccent in LEGACY_ACCENT_MAP) {
        const mapped = LEGACY_ACCENT_MAP[savedAccent];
        setAccentColorState(mapped);
        if (savedAccent !== mapped) {
          localStorage.setItem(STORAGE_KEY, mapped);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.body.classList.remove(
      'accent-green',
      'accent-blue',
      'accent-emerald',
      'accent-cobalt'
    );
    document.body.classList.add(`accent-${accentColor}`);
  }, [accentColor]);

  const setAccentColor = useCallback((accent: SupportedAccent) => {
    setAccentColorState(accent);
    try {
      localStorage.setItem(STORAGE_KEY, accent);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleAccentColor = useCallback(() => {
    setAccentColorState((prev) => {
      const next: SupportedAccent = prev === 'emerald' ? 'cobalt' : 'emerald';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const value: AccentColorContextValue = {
    accentColor,
    setAccentColor,
    toggleAccentColor,
  };

  return (
    <AccentColorContext.Provider value={value}>
      {children}
    </AccentColorContext.Provider>
  );
};
