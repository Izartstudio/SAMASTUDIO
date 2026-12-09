'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import s from './perception-flow.module.css';

export default function PerceptionFlow({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let frame = 0;
    const ramp = (x: number) => Math.max(0, Math.min(1, x));
    const draw = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const distance = Math.max(0, -rect.top);
      const available = Math.max(1, rect.height - stage.offsetHeight);
      const opening = available * 145 / 335;
      const p = ramp(distance / opening);
      const founderScroll = ramp((distance - opening) / (available - opening));
      const reveal = ramp(founderScroll / .68);
      node.style.setProperty('--card-sweep', String(1 - founderScroll));
      node.style.setProperty('--portrait-entry', (100 * (1 - ramp((reveal - .16) / .84))) + '%');
      node.style.setProperty('--portrait-drift', (-27 * (1 - founderScroll)) + '%');
      node.style.setProperty('--word-exit', String(reveal));
      const fade = ramp(p / .22);
      const growth = ramp((p - .22) / .36);
      const wipe = ramp((p - .58) / .38);
      node.style.setProperty('--lead-opacity', String(1 - ramp((p - .56) / .20)));
      node.style.setProperty('--follow-opacity', String(ramp((p - .76) / .19)));
      node.style.setProperty('--pivot-travel', String(ramp((p - .62) / .28)));
      node.style.setProperty('--surround', String(1 - fade));
      node.style.setProperty('--growth', String(1 + growth * 1.65));
      node.style.setProperty('--rise', String(growth));
      node.style.setProperty('--top', wipe * 100 + '%');
      node.style.setProperty('--bottom', (100 - wipe * 46) + '%');
      node.toggleAttribute('data-grid-active', wipe > 0 && reveal < 1);
      node.toggleAttribute('data-isolated', fade === 1);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const stage = node.firstElementChild as HTMLElement;
    const measure = () => {
      const heading = node.querySelector('h1');
      if (!heading) return;
      // offset geometry excludes both the welcome zoom and the scroll transform.
      const row = heading.parentElement?.parentElement;
      const hero = row?.parentElement;
      if (!row || !hero) return;
      const center = hero.getBoundingClientRect().top - stage.getBoundingClientRect().top
        + hero.getBoundingClientRect().height / 2
        - row.offsetHeight / 2 + heading.parentElement!.offsetTop
        + heading.offsetTop + heading.offsetHeight / 2;
      // The title and its rule share a normal-flow block. Measure the visible
      // centre after correcting for the scroll translation for subpixel alignment.
      const box = heading.getBoundingClientRect();
      const rise = Number(node.style.getPropertyValue('--rise') || 0);
      const shift = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : rise * innerHeight * .08;
      node.style.setProperty('--title-center', (box.height ? box.top + box.height / 2 - stage.getBoundingClientRect().top + shift : center) + 'px');
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    const heading = node.querySelector('h1');
    if (heading) observer.observe(heading);
    stage.addEventListener('transitionend', measure);
    draw();
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      stage.removeEventListener('transitionend', measure);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return <div ref={track} id="spaces" className={s.track}><div className={s.stage}>{children}</div><span id="philosophy" className={s.philosophyAnchor} /><span id="founders" className={s.foundersAnchor} /></div>;
}
