import { memo, type CSSProperties } from 'react';
import { overviewBottom, overviewSweep, philosophyRail } from './landing-grid';
import { mix, phase } from './scroll-story';
import s from './studio-home.module.css';

function Philosophy({ scroll, facade = false, viewportTop = 0 }: { scroll: number; facade?: boolean; viewportTop?: number }) {
  const leave = phase(scroll, 235, 35);
  const label = phase(scroll, 160, 25) * (1 - leave);
  const rail = philosophyRail(scroll, 465, 245);
  const compactRail = philosophyRail(scroll, 52, 25);
  const sweep = overviewSweep(scroll);
  const revealEnd = viewportTop + (900 - 2 * viewportTop) * overviewBottom[0] / 100;
  return <section className={`${s.philosophy} ${facade ? s.facadePhilosophy : ''}`} aria-label="Philosophy" aria-hidden={scroll < 160 || scroll >= (facade ? 300 : 270)} style={{
    opacity: facade ? 1 : 1 - leave,
    '--philosophy-rail': `${mix(rail, revealEnd, sweep)}px`,
    '--compact-philosophy-rail': `calc(${compactRail * (1 - sweep)}% + var(--overview-bottom) * ${sweep})`,
  } as CSSProperties}>
    <p className={s.philosophyLabel} style={{ opacity: label }}>PHILOSOPHY{!facade && ' +'}</p>
    <div className={facade ? s.philosophyReveal : undefined}><h2 className={s.statement}>{['design should feel', 'inherent to a place,', 'not applied to it.'].map((line, i) => {
      const reveal = phase(scroll, 165 + i * 12, 35);
      return <span key={line}><span style={{ transform: `translateY(${(1 - reveal - (facade ? 0 : leave)) * 115}%)` }}>{line}</span></span>;
    })}</h2></div>
  </section>;
}

export default memo(Philosophy);
