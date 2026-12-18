import type { Metadata } from 'next';
import EmptySpaces from '@/components/empty-spaces/empty-spaces';

export const metadata: Metadata = {
  title: 'SAMA studio — room for what matters',
  description: 'Architecture, interiors and the space in between. A considered practice in New Delhi.',
};

export default function EmptySpacesPage() { return <EmptySpaces />; }
