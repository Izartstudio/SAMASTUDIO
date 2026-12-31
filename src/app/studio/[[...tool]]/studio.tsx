'use client';

import dynamic from 'next/dynamic';

const Studio = dynamic(async () => {
  const [{ Studio }, { default: config }] = await Promise.all([
    import('sanity'),
    import('../../../../sanity.config'),
  ]);
  return function SanityStudio() { return <Studio config={config} />; };
}, { ssr: false, loading: () => <p>Loading Sanity Studio…</p> });

export default Studio;
