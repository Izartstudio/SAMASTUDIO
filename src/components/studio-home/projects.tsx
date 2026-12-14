import { memo } from 'react';
import { projectPhase as phase } from './project-frame';
import type { Destination } from './scroll-story';
import s from './studio-home.module.css';

function Projects({ scroll, goTo }: { scroll: number; goTo: (destination: Destination) => void }) {
  const leave = phase(scroll, 350, 28);
  const visible = scroll >= 258 && leave < 1;
  return <section className={s.projects} aria-label="Projects" aria-hidden={!visible} inert={!visible}>
    <p className={s.projectsLabel} style={{ opacity: phase(scroll, 295, 30) * (1 - leave) }}>PROJECTS +</p>
    <h2 className={s.projectsTitle}>{['selected spaces,', 'shaped by their site.'].map((line, index) => <span key={line}><span style={{ transform: `translateY(${(1 - phase(scroll, 298 + index * 10, 32) - leave) * 110}%)` }}>{line}</span></span>)}</h2>
    <p className={s.projectsCopy} style={{ opacity: phase(scroll, 308, 30) * (1 - leave), transform: `translateY(${12 * (1 - phase(scroll, 308, 40)) - leave * 12}px)` }}>every project starts with where it stands: its light, its climate and the way people live there. the design follows from that.</p>
    <button type="button" className={`${s.projectsCta} ${s.lineCta}`} style={{ opacity: phase(scroll, 318, 30) * (1 - leave), transform: `translateY(${12 * (1 - phase(scroll, 308, 40)) - leave * 12}px)` }} onClick={() => goTo('showcase')}>View selected work <sup>++</sup></button>
  </section>;
}

export default memo(Projects);
