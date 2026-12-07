'use client';

import { useSyncExternalStore, useCallback } from 'react';

export type PortfolioTheme = 'light' | 'dark';

const STORAGE_KEY = 'fatih-portfolio-theme';
const THEME_EVENT = 'fatih-theme-change';

function subscribe(callback: () => void) {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot(): PortfolioTheme {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'dark' ? 'dark' : 'light';
}

function getServerSnapshot(): PortfolioTheme {
  return 'light';
}

/**
 * Shared client-side theme store defaulting to Light Mode.
 * Scoped to the main portfolio route so subpages remain unaffected.
 */
export function usePortfolioTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = useCallback(() => {
    const next: PortfolioTheme = getSnapshot() === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  };
}
