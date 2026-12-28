import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'SAMA — design research', description: 'An isolated visual language playground for SAMA studio.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><a className="site-skip" href="#site-content">Skip to content</a>{children}</body></html>; }
