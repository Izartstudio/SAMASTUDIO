import type { Metadata } from 'next';
import StudioHome from '@/components/studio-home/studio-home-original';

export const metadata: Metadata = {
  title: 'SAMA studio — spaces for the years ahead',
  description: 'Architecture, interiors and the spaces in between. SAMA studio, New Delhi.',
};

export default function Home() { return <StudioHome />; }
