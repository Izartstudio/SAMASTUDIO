'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { defaultSettings, type SiteSettings } from './site-settings';

const SiteSettingsContext = createContext(defaultSettings);

export function SiteSettingsProvider({ value, children }: { value: SiteSettings; children: ReactNode }) {
  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
