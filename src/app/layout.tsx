import type { Metadata } from 'next';
import './globals.css';
import { getSiteSettings } from '@/sanity/content';
import { SiteSettingsProvider } from '@/sanity/settings-provider';

export const metadata: Metadata = { title: 'SAMA — design research', description: 'An isolated visual language playground for SAMA studio.' };
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return <html lang="en"><body>
    <a className="site-skip" href="#site-content">Skip to content</a>
    <SiteSettingsProvider value={settings}>{children}</SiteSettingsProvider>
  </body></html>;
}
