import { memo } from 'react';
import { phase } from './scroll-story';
import s from './studio-home.module.css';

function Philosophy({ scroll, facade = false }: { scroll: number; facade?: boolean }) {
  const leave = phase(scroll, 235, 35);
  const label = phase(scroll, 160, 25) * (1 - leave);
  return <section className={s.philosophy} aria-label="Philosophy" aria-hidden={scroll < 160 || scroll >= 270} style={{ opacity: 1 - leave }}>
    <p className={s.philosophyLabel} style={{ opacity: label }}>PHILOSOPHY{!facade && ' +'}</p>
    <h2 className={s.statement}>{['design should feel', 'inherent to a place,', 'not applied to it.'].map((line, i) => {
      const reveal = phase(scroll, 165 + i * 12, 35);
      return <span key={line}><span style={{ transform: `translateY(${(1 - reveal - leave) * 115}%)` }}>{line}</span></span>;
    })}</h2>
  </section>;
}

export default memo(Philosophy);
