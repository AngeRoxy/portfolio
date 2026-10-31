'use client';

import { useEffect } from 'react';

export const LOCALE_STORAGE_KEY = 'tde:locale';

export function LanguageRedirect() {
  useEffect(() => {
    let locale = 'fr';
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') locale = saved;
      else if (!navigator.language.toLowerCase().startsWith('fr')) locale = 'en';
    } catch {
      if (!navigator.language.toLowerCase().startsWith('fr')) locale = 'en';
    }
    window.location.replace(`/${locale}${window.location.search}`);
  }, []);
  return null;
}
