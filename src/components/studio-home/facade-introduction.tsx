/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import type { CSSProperties } from 'react';
import { mix, phase } from './scroll-story';
import s from './studio-home.module.css';

export const facadeImage = '/studio/facade.png';

function FacadeIntroduction({ scroll, viewport }: { scroll: number; viewport: { left: number; right: number } }) {
  const frame = phase(scroll, 0, 35);
  const turn = phase(scroll, 35, 145);
  const cutout = phase(frame, .45, .55);
  const copyOpacity = 1 - phase(frame, 0, .32) + phase(frame, .75, .25);
  const surveyReveal = phase(frame, .88, .12);
  const angle = turn * Math.PI / 2;
  const philosophy = phase(scroll, 160, 40);
  const handoff = phase(scroll, 235, 35);
  const frameShift = phase(scroll, 35, 55);
  const top = mix(226.5, 234.5, frameShift);
  const bottom = mix(673, 695.5, frameShift);
  // Intersect a single rotating ray with the photo's top and right edges.
  const run = Math.sin(angle);
  const rise = Math.cos(angle);
  const rayLength = Math.min((1080 - 361) / run, (bottom - top) / rise);
  const cutX = Math.min(100, rayLength * run / (1080 - 361) * 100);
  const cutY = Math.max(0, 100 - rayLength * rise / (bottom - top) * 100);
  const guideLength = bottom * (1 - turn);
  const radius = 78;
  const arcOpacity = phase(turn, 0, .15) * (1 - phase(turn, .72, .28));
  const textExit = phase(turn, .18, .55);

  return <section aria-label="Introduction" aria-hidden={scroll >= 270} className={s.facadeIntro} style={{
    '--frame': frame,
    '--copy-travel': phase(frame, .32, .43),
    '--frame-top': top + 'px',
    '--frame-bottom': bottom + 'px',
  } as CSSProperties}>
    <div className={s.facadePhoto} style={{
      clipPath: `polygon(${cutX}% ${cutY}%, 100% ${cutY}%, 100% 100%, 0 100%)`,
      visibility: turn === 1 ? 'hidden' : undefined,
    }}>
      <img src={facadeImage} width="1439" height="900" alt="A pale minimalist façade rising against a clear blue sky" fetchPriority="high" />
    </div>
    <div className={s.facadeGrid} style={{ opacity: 1 - handoff }} aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none" stroke="white" strokeWidth=".7">
        {[361, mix(720, 737, frame), mix(1080, 957, frame), 1080].map((x, i) =>
          <path key={i} d={`M${x} 0V900`} opacity={i === 2 ? frame * .16 : .16} />)}
        {[mix(top, 196.5, philosophy), 245, (top + bottom) / 2, bottom].map((y, i) =>
          <path key={i} d={`M${viewport.left} ${y}H${viewport.right}`} opacity={(i === 1 ? philosophy : i === 2 ? 1 - philosophy : 1) * .16} />)}
        <path d={`M361 ${bottom}l${run * guideLength} ${-rise * guideLength}`} opacity={arcOpacity * .18} />
        <path d={`M361 ${bottom - radius}a${radius} ${radius} 0 0 1 ${radius * run} ${radius * (1 - rise)}`} stroke="#7bc77e" opacity={arcOpacity * .75} />
        <text x={361 + (radius + 7) * Math.sin(angle / 2)} y={bottom - (radius + 7) * Math.cos(angle / 2)} textAnchor="middle" className={s.facadeAngle} opacity={arcOpacity}>{(turn * 90).toFixed(1)}°</text>
      </svg>
    </div>
    <h1 className={s.facadeHeadline} style={{ opacity: 1 - textExit }}><span className={s.headlineReveal}>spaces for the years ahead.</span></h1>
    <div className={s.facadeDoor} aria-hidden="true" style={{ clipPath: `inset(0 ${100 * (1 - cutout)}% 0 0)` }} />
    <p className={s.facadeCopy} style={{ opacity: copyOpacity * (1 - handoff) }}><span className={s.introReveal}>architecture, interiors<br className={s.facadeLineBreak} /> and considered spatial<br className={s.facadeLineBreak} /> products, designed to<br className={s.facadeLineBreak} /> feel inherent to a place<br className={s.facadeLineBreak} /> rather than applied to it.</span></p>
    <div className={`${s.survey} ${s.facadeSurvey}`}>
      <p className={s.facadeCoordinates} style={{ opacity: surveyReveal * (1 - textExit) }}>NEW DELHI 28.61° N, 77.21° E</p>
      <div className={`${s.scale} ${s.facadeScale}`} style={{ opacity: surveyReveal * (1 - turn) }} aria-label="Architectural scale, zero to five metres"><i /><span>00</span><span>01</span><span>02</span><span>5M</span></div>
    </div>
    <p className={s.facadeCue} style={{ opacity: 1 - phase(scroll, 2, 22) }} aria-hidden="true">Scroll to explore</p>
  </section>;
}

export default memo(FacadeIntroduction);
