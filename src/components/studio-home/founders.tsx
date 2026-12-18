/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import { foundersScene, foundersTiming } from './founders-scene';
import type { CSSProperties } from 'react';
import s from './studio-home.module.css';

function Founders({ scroll, connected = false }: { scroll: number; connected?: boolean }) {
  const scene = foundersScene(scroll, connected);
  const visible = scroll > (connected ? 1515 : foundersTiming.portraits) && scroll < 1885;
  return <section className={s.founders} aria-label="Studio founders" aria-hidden={!visible} inert={!visible} style={{ '--founder-grid': scene.grid } as CSSProperties}>
    <div className={`${s.founderPortrait} ${s.maitrayeePortrait}`}>
      <div className={s.founderReveal} style={{ clipPath: `inset(0 ${(1 - scene.maitrayee) * 100}% ${(1 - scene.maitrayee) * 100}% 0)` }}>
        <img src="/studio/maitrayee.jpg" alt="Maitrayee Takale, co-founder of SAMA studio" width="345" height="338" style={{ transform: `scale(${1 + .04 * (1 - scene.maitrayee)})` }} />
      </div>
    </div>
    <article className={`${s.founderBio} ${s.maitrayeeBio}`} style={{ opacity: scene.maitrayeeText, transform: `translateY(${12 * (1 - scene.maitrayeeText)}px)` }}>
      <h2>maitrayee</h2><p>Maitrayee worked on the restoration of a haveli and on craft detailing for Parliament.</p>
    </article>
    <div className={`${s.founderPortrait} ${s.sidPortrait}`}>
      <div className={s.founderReveal} style={{ clipPath: `inset(${(1 - scene.sid) * 100}% 0 0 ${(1 - scene.sid) * 100}%)` }}>
        <img src="/studio/sid.jpg" alt="Siddharth Arora, co-founder of SAMA studio" width="343" height="419" style={{ transform: `scale(${1 + .04 * (1 - scene.sid)})` }} />
      </div>
    </div>
    <article className={`${s.founderBio} ${s.sidBio}`} style={{ opacity: scene.sidText, transform: `translateY(${12 * (1 - scene.sidText)}px)` }}>
      <h2>sid</h2><p>Sid spent years working on museums and public art, including a museum in Doha and the arrival sculpture at Noida airport.</p>
    </article>
  </section>;
}

export default memo(Founders);
