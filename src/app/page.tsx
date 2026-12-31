import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getProjects } from '@/sanity/content';
import StudioHome from '@/components/studio-home/studio-home';

export const metadata: Metadata = {
  title: 'SAMA studio — spaces for the years ahead',
  description: 'Architecture, interiors and the spaces in between. SAMA studio, New Delhi.',
};

export default function Home() {
  return <Suspense fallback={null}><HomeContent /></Suspense>;
}

async function HomeContent() {
  const projects = await getProjects();
  const projectLinks: Record<string, string> = {};
  for (const { homepageFeature, slug } of projects) {
    const slot = homepageFeature || slug;
    if (!Object.prototype.hasOwnProperty.call(projectLinks, slot)) projectLinks[slot] = slug;
  }
  return <StudioHome projectLinks={projectLinks} />;
}
