/* eslint-disable @next/next/no-img-element */
import { memo, type CSSProperties } from 'react';
import { phase } from './scroll-story';
import s from './editorial-founders.module.css';

function EditorialFounders({ scroll }: { scroll: number }) {
  const arrival = phase(scroll, 1515, 70);
  const reveal = phase(scroll, 1515, 90);
  const copy = phase(scroll, 1560, 85);
  const exit = phase(scroll, 1800, 85);
  const visible = scroll > 1515 && scroll < 1885;
  return <section className={s.people} aria-label="Studio founders" aria-hidden={!visible} inert={!visible} style={{
    display: visible ? undefined : 'none', clipPath: `inset(0 0 ${Math.min(100, (1 - arrival + exit) * 100)}% 0)`,
    '--portrait-reveal': reveal,
  } as CSSProperties}>
    <h2 className={s.title}>common ground.</h2>
    <p className={s.label}>04 / PEOPLE & PRACTICE</p>
    <div className={`${s.portrait} ${s.maitrayeePortrait}`}><img src="/studio/maitrayee.jpg" alt="Maitrayee Takale, co-founder of SAMA studio" width="345" height="338" /></div>
    <div className={`${s.portrait} ${s.sidPortrait}`}><img src="/studio/sid.jpg" alt="Siddharth Arora, co-founder of SAMA studio" width="343" height="419" /></div>
    <article className={`${s.biography} ${s.maitrayeeCopy}`} style={{ clipPath: `inset(0 0 ${(1 - copy) * 100}% 0)` }}><p className={s.role}>CO-FOUNDER</p><h3>maitrayee.</h3><p>Maitrayee worked on the restoration of a haveli and on craft detailing for Parliament.</p></article>
    <article className={`${s.biography} ${s.sidCopy}`} style={{ clipPath: `inset(0 0 ${(1 - copy) * 100}% 0)` }}><p className={s.role}>CO-FOUNDER</p><h3>sid.</h3><p>Sid spent years working on museums and public art, including a museum in Doha and the arrival sculpture at Noida airport.</p></article>
  </section>;
}

export default memo(EditorialFounders);
