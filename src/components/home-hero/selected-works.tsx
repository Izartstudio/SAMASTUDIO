'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './selected-works.module.css';

const works = [
  { id: 'jubilee-hills', name: 'apartment in Jubilee Hills', location: 'Hyderabad', credit: 'Completed under Studio Lotus', category: 'Interior', photos: ['living', 'dining', 'shrine'] },
  { id: 'twin-homes', name: 'twin homes', location: 'Kolkata', credit: 'Ongoing under Studio Lotus', category: 'Architecture & interior · 15,500 sq ft', photos: ['twin-terrace', 'twin-living'] },
  { id: 'residential-tower', name: 'residential tower', location: '', credit: 'Ongoing under Studio Lotus', category: 'Architecture & interior', photos: ['tower-stair', 'tower-lounge'] },
];
const descriptions: Record<string,string> = { 'tower-stair': 'Timber staircase with a curved white balustrade beside a tall window', 'tower-lounge': 'Sitting room with a suspended glass light above a circular seating arrangement', 'twin-terrace': 'Planted pool terrace beneath a projecting glazed upper floor', 'twin-living': 'Living room with patterned armchairs, framed artwork and a blue sculpture', living: 'Curved green sofa in front of a sculptural screen', dining: 'Dining table beneath a brass pendant', shrine: 'Prayer room framed by amber glass' };

export default function SelectedWorks() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = root.current!;
    const rows = Array.from(node.querySelectorAll<HTMLElement>('nav a'));
    const cases = Array.from(node.querySelectorAll<HTMLElement>('article'));
    const photos = node.querySelectorAll<HTMLElement>('[data-photo]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function update() {
      frame = 0;
      const top = node.getBoundingClientRect().top;
      const limit = (v: number) => Math.min(1, Math.max(0,v));
      const dock = limit(-top / (innerHeight * .85));
      node.style.setProperty('--dock', String(dock));
      photos.forEach((photo, index) => {
        if (reduced.matches) return;
        const bounds = photo.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > innerHeight) return;
        const offset = (bounds.top + bounds.height / 2 - innerHeight / 2) / innerHeight;
        const progress = Math.max(-1, Math.min(1, offset * 1.6));
        photo.style.setProperty('--drift', (progress * 3.2).toFixed(2) + '%');
        photo.style.setProperty('--pitch', (progress * -12).toFixed(2) + 'deg');
        photo.style.setProperty('--zoom', String(1 + Math.abs(progress) * .16));
        photo.style.setProperty('--tilt', (progress * (index % 2 ? -9 : 9)).toFixed(2) + 'deg');
      });
      let active = -1;
      cases.forEach((item,i) => { if (item.getBoundingClientRect().top < innerHeight * .7) active = i; });
      rows.forEach((row,i) => {
        row.style.setProperty('--entry', String(limit((innerHeight - top) / innerHeight * 2 - .4 - i * .24)));
        row.dataset.muted = String(active >= 0 && active !== i);
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    node.addEventListener('load',schedule,true);
    reduced.addEventListener('change',schedule);
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return () => { node.removeEventListener('load',schedule,true); reduced.removeEventListener('change',schedule); cancelAnimationFrame(frame); window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule); };
  },[]);
  return <section ref={root} className={s.works} id="selected-works" aria-labelledby="works-title">
    <div className={s.index}><div className={s.list}>
      <h2 id="works-title">selected works</h2>
      <nav aria-label="Selected works">{works.map(work => <a key={work.id} href={'#'+work.id} aria-label={work.name}>
        {Array.from(work.name,(letter,i) => <span aria-hidden="true" key={i} style={{transitionDelay: i*12+'ms', transform: `translateY(clamp(0em, calc((1 - var(--entry,1)) * 2em - ${(work.name.length-i)*.032}em), 1.1em))`}}>{letter === ' ' ? '\u00a0' : letter}</span>)}
      </a>)}</nav>
    </div></div>
    <div className={s.cases}>{works.map(work => <article id={work.id} key={work.id}>
      <h3>{work.name}</h3><p>{[work.location,work.category].filter(Boolean).join(' / ')}</p><p>{work.credit}</p>
      {work.photos.map(photo => <div data-photo={photo} className={s.photo} key={photo}><Image src={'/home/works/'+photo+'.png'} width={960} height={800} alt={descriptions[photo]} sizes="55vw" /></div>)}
    </article>)}</div>
  </section>;
}
