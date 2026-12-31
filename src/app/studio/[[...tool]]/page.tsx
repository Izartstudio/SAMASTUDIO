import type { Metadata } from 'next';
import { projectId } from '@/sanity/env';
import Studio from './studio';

export const metadata: Metadata = {
  title: 'Sanity Studio | SAMA',
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <main id="site-content">
    {projectId ? <Studio /> : <p>Set NEXT_PUBLIC_SANITY_PROJECT_ID and restart the site to open Sanity Studio.</p>}
  </main>;
}
