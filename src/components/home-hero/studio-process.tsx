'use client';

import { useEffect, useRef } from 'react';
import s from './studio-process.module.css';

const steps = [
  ['read the room', 'We start with the site and the routines a home needs to hold.'],
  ['test the material', 'Samples come into the light of the room. Grain, texture and colour guide the palette.'],
  ['draw the joint', 'We work out how surfaces meet, how doors turn and where the hand lands.'],
  ['build on site', 'We follow the drawings into fabrication and resolve the details with the people making them.'],
];

export default function StudioProcess() {
  const track = useRef<HTMLElement>(null);
  const road = useRef<SVGPathElement>(null);
  const sample = useRef<SVGGElement>(null);
  useEffect(() => {
    const section = track.current;
    const stone = sample.current;
    if (!section || !stone) return;
    let frame = 0;
    function draw() {
      frame = 0;
      if (!section || !stone) return;
      const bounds = section.getBoundingClientRect();
      const travel = bounds.height - section.firstElementChild!.clientHeight;
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, travel)));
      const clamp = (n: number) => Math.min(1, Math.max(0, n));
      const heights = [1, .67, .51, .4].map(initial =>
        initial * clamp(progress / .34) + (1 - initial) * clamp((progress - .34) / .52)
      );
      heights.forEach((height, index) => section.style.setProperty(`--cut-${index}`, (100 - height * 100) + '%'));
      const roll = clamp((progress - .28) / .72);
      const x = -54 + roll * 1310;
      const amplitude = 17 * (1 - roll);
      const surface = (at: number) => 116 + amplitude * (1 - Math.cos(at * Math.PI / 58));
      const points = Array.from({ length: 301 }, (_, i) =>
        (i ? 'L' : 'M') + (i * 4) + ' ' + surface(i * 4).toFixed(2));
      road.current?.setAttribute('d', points.join(' '));
      const angle = roll * 1120;
      const radians = angle * Math.PI / 180;
      const contact = Math.hypot(46 * Math.sin(radians), 32 * Math.cos(radians));
      stone.setAttribute('transform', `translate(${x} ${surface(x) - contact}) rotate(${angle})`);
      section.style.setProperty('--drawing', String(clamp((progress - .20) / .12)));
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, []);
  return <section id="process" ref={track} className={s.track} aria-labelledby="studio-process">
    <div className={s.stage}><h2 id="studio-process">our process</h2>
      <div className={s.steps}>
        {steps.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        <svg className={s.drawing} aria-hidden="true" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path ref={road} fill="none" stroke="currentColor" strokeWidth="1.2"/>
          <g ref={sample}>
            <svg x="-46" y="-32" width="92" height="64" viewBox="224 110 295 206">
              <image href="/home/stone.png" width="740" height="415" />
            </svg>
          </g>
        </svg>
      </div>
    </div>
  </section>;
}
