'use client';

import { useEffect, useRef, useState } from 'react';
import s from './home-hero.module.css';

const chapters = [
  ['spaces', 'spaces'], ['philosophy', 'philosophy'], ['founders', 'founders'],
  ['process', 'our process'], ['selected-works', 'selected works'],
];

export default function SectionTimeline() {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const anchors = chapters.map(([id]) => document.getElementById(id)!);
    let frame = 0;
    function measure() {
      frame = 0;
      const tops = anchors.map(anchor => anchor.getBoundingClientRect().top);
      let index = 0;
      for (let i = 1; i < tops.length; i++) if (tops[i] <= 2) index = i;
      const end = tops[index + 1] ?? document.documentElement.scrollHeight - scrollY - innerHeight;
      const fraction = Math.max(0, Math.min(1, -tops[index] / Math.max(1, end - tops[index])));
      setActive(index);
      nav.current?.style.setProperty('--completion', String(index + fraction));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    measure();
    window.addEventListener('scroll', schedule, { passive:true });
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, []);
  return <nav ref={nav} className={s.sectionTimeline} aria-label="Page timeline">
    {chapters.map(([id,label],i) => <a key={id} href={'#'+id} aria-current={active === i ? 'location' : undefined}><small>0{i+1}</small>{label}</a>)}
    <i aria-hidden="true" />
  </nav>;
}
