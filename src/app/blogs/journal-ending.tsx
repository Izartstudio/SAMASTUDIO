'use client';

import { useEffect, useRef, useState } from 'react';
import ExpertiseFoundersGrid from '@/components/studio-home/expertise-founders-grid';
import StudioEnding from '@/components/studio-home/studio-ending';
import { footerTiming } from '@/components/studio-home/footer-scene';
import { compactScrollPosition, compactStoryPosition, dampScroll } from '@/components/studio-home/scroll-motion';
import layout from '@/components/studio-home/post-projects.module.css';
import s from './blogs.module.css';

const start = 1800;
const from = compactScrollPosition(start);
const travel = compactScrollPosition(footerTiming.complete) - from;

export default function JournalEnding() {
  const sequence = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState(start);

  useEffect(() => {
    const section = sequence.current;
    const pinned = stage.current;
    if (!section || !pinned) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastTime = 0;
    let current = from;
    let initialized = false;

    const update = (now: number) => {
      frame = 0;
      const distance = section.offsetHeight - pinned.offsetHeight;
      if (distance <= 0) return;
      const top = section.getBoundingClientRect().top;
      const target = from + Math.min(1, Math.max(0, -top / distance)) * travel;
      current = initialized ? dampScroll(current, target, lastTime ? now - lastTime : 1000 / 60, reduced.matches, 64) : target;
      initialized = true;
      setScroll(compactStoryPosition(current));
      lastTime = current === target ? 0 : now;
      if (lastTime) frame = requestAnimationFrame(update);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(pinned);
    window.addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return <div ref={sequence} className={s.ending} style={{ height: `${100 + travel}svh` }}>
    <div ref={stage} className={`${s.endingStage} ${layout.chapterLayout}`}>
      <ExpertiseFoundersGrid scroll={start} className={s.endingGrid} />
      <StudioEnding scroll={scroll} />
    </div>
  </div>;
}
