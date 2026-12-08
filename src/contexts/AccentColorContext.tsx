'use client';

import React, { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from 'react';

export type SupportedAccent = 'emerald' | 'cobalt';

type AccentColorContextValue = {
  accentColor: SupportedAccent;
  setAccentColor: (accent: SupportedAccent) => void;
  toggleAccentColor: () => void;
};

const STORAGE_KEY = 'portfolio-accent';
const ACCENT_EVENT = 'portfolio-accent-change';
const LEGACY_ACCENT_MAP: Record<string, SupportedAccent> = {
  emerald: 'emerald',
  cobalt: 'cobalt',
  green: 'emerald',
  blue: 'cobalt',
};

function readStoredAccent(): SupportedAccent {
  try {
    const savedAccent = localStorage.getItem(STORAGE_KEY);
    if (savedAccent && savedAccent in LEGACY_ACCENT_MAP) {
      return LEGACY_ACCENT_MAP[savedAccent];
    }
  } catch {
    // Ignore storage access errors
  }
  return 'emerald';
}

function subscribeAccent(callback: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(ACCENT_EVENT, callback);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(ACCENT_EVENT, callback);
  };
}

const AccentColorContext = createContext<AccentColorContextValue | undefined>(undefined);

export const useAccentColor = () => {
  const context = useContext(AccentColorContext);
  if (!context) {
    throw new Error('useAccentColor must be used within an AccentColorProvider');
  }
  return context;
};

export const AccentColorProvider = ({ children }: { children: React.ReactNode }) => {
  const accentColor = useSyncExternalStore(
    subscribeAccent,
    readStoredAccent,
    () => 'emerald' as SupportedAccent
  );

  useEffect(() => {
    try {
      const savedAccent = localStorage.getItem(STORAGE_KEY);
      if (savedAccent && savedAccent in LEGACY_ACCENT_MAP) {
        const mapped = LEGACY_ACCENT_MAP[savedAccent];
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
    try {
      localStorage.setItem(STORAGE_KEY, accent);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(ACCENT_EVENT));
  }, []);

  const toggleAccentColor = useCallback(() => {
    const next: SupportedAccent = readStoredAccent() === 'emerald' ? 'cobalt' : 'emerald';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(ACCENT_EVENT));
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
