/* eslint-disable @next/next/no-img-element */
import { memo, type CSSProperties } from 'react';
import { editorialFoundersHandoff } from './founders-scene';
import { phase } from './scroll-story';
import s from './editorial-founders.module.css';

function EditorialFounders({ scroll }: { scroll: number }) {
  const { photoClear } = editorialFoundersHandoff;
  const arrival = phase(scroll, photoClear, 24);
  const reveal = phase(scroll, photoClear, 70);
  const sidReveal = phase(scroll, photoClear + 14, 70);
  const sidCopy = phase(scroll, photoClear + 50, 64);
  const copy = phase(scroll, photoClear + 34, 64);
  const exit = phase(scroll, 1800, 85);
  const visible = scroll >= photoClear && scroll < 1885;
  return <section className={s.people} aria-label="Studio founders" aria-hidden={!visible} inert={!visible} style={{
    display: visible ? undefined : 'none', opacity: arrival * (1 - exit),
    '--portrait-reveal': reveal,
  } as CSSProperties}>
    <h2 className={s.title}>common ground.</h2>
    <div className={`${s.portrait} ${s.maitrayeePortrait}`}><div className={s.maitrayeeCrop}><img src="/studio/maitrayee.jpg" alt="Maitrayee Takale, co-founder of SAMA studio" width="345" height="338" /></div></div>
    <div className={`${s.portrait} ${s.sidPortrait}`} style={{ '--portrait-reveal': sidReveal, visibility: sidReveal === 0 ? 'hidden' : undefined } as CSSProperties}><div className={s.sidCrop}><img src="/studio/sid.jpg" alt="Siddharth Arora, co-founder of SAMA studio" width="343" height="419" /></div></div>
    <article className={`${s.biography} ${s.maitrayeeCopy}`} style={{ clipPath: `inset(0 0 ${(1 - copy) * 100}% 0)` }}><h3>maitrayee</h3><p className={s.role}>CO-FOUNDER</p><p>Maitrayee worked on the restoration of a haveli and on craft detailing for Parliament.</p></article>
    <article className={`${s.biography} ${s.sidCopy}`} style={{ visibility: sidCopy === 0 ? 'hidden' : undefined, clipPath: `inset(0 0 ${(1 - sidCopy) * 100}% 0)` }}><h3>sid</h3><p className={s.role}>CO-FOUNDER</p><p>Sid spent years working on museums and public art, including a museum in Doha and the arrival sculpture at Noida airport.</p></article>
  </section>;
}

export default memo(EditorialFounders);
