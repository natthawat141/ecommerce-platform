'use client';

import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import type { Locale, LocalizedText } from '@vmi/contracts';
import { dictionary } from './dictionary';

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (typeof dictionary)[Locale];
  pick: (text: LocalizedText) => string;
  languageOverlayOpen: boolean;
  setLanguageOverlayOpen: (open: boolean) => void;
}

const LOCALE_STORAGE_KEY = 'vmi_locale';
const LOCALE_EVENT = 'vmi-locale-change';

function subscribeLocale(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === 'th' ? 'th' : 'en';
  } catch {
    return 'en';
  }
}

function getServerLocaleSnapshot(): Locale {
  return 'en';
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [languageOverlayOpen, setLanguageOverlayOpen] = useState(false);

  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // ignore
    }
  };

  const pick = (text: LocalizedText) => text[locale];

  return (
    <I18nContext.Provider
      value={{
        locale,
        setLocale,
        t: dictionary[locale],
        pick,
        languageOverlayOpen,
        setLanguageOverlayOpen,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
