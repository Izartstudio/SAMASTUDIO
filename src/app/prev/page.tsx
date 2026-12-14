import type { Metadata } from 'next';
import HomeHero from '@/components/home-hero/home-hero';

export const metadata: Metadata = {
  title: 'SAMA studio — spaces for the years ahead',
  description: 'Architecture, interiors and the spaces in between. SAMA studio, New Delhi.',
};

export default function Home() { return <HomeHero />; }
