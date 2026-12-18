/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import type { CSSProperties } from 'react';
import { mix, phase } from './scroll-story';
import s from './studio-home.module.css';

function Introduction({ scroll, continuousEntrance = false }: { scroll: number; continuousEntrance?: boolean }) {
  const straighten = phase(scroll, 15, 55);
  const lift = phase(scroll, 80, 45);
  const settle = phase(scroll, 135, 45);
  const leave = 1 - phase(scroll, 235, 35);
  const headline = phase(scroll, 15, 55);
  return <section aria-label="Introduction" className={s.introduction}>
    <h1 className={s.headline} style={{ opacity: 1 - headline, transform: `translateY(${-headline * 36}px)` }}><span className={s.headlineReveal}>{continuousEntrance ? <>{['spaces', 'for', 'the', 'years', 'ahead.'].map((word, index) => <span key={word}>{index > 0 ? ' ' : ''}<span className={s.loadingWord} style={{ '--word-index': index } as CSSProperties}><span className={s.wordMeasure}>{word}</span>{Array.from({ length: 40 }, (_, band) => <span aria-hidden="true" className={s.wordBand} key={band} style={{ '--band': band } as CSSProperties}>{word}</span>)}</span></span>)}</> : 'spaces for the years ahead.'}</span></h1>
    <div className={s.photo} style={{ clipPath: `polygon(${mix(28.15, 0, straighten)}% 0,100% 0,100% ${100 - lift * 100}%,0 ${100 - lift * 100}%)`, visibility: lift === 1 ? 'hidden' : 'visible' }}>
      <img src="/studio/hero.jpg" alt="A timber-lined corridor, ochre walls and a sculptural black lamp in a SAMA studio residence" width="819" height="634" fetchPriority="high" />
    </div>
    <div className={s.door} style={{ '--settle': `${settle * 40.4}px`, opacity: leave } as CSSProperties} />
    <p className={s.introCopy} style={{ '--settle': `${settle * 40.4}px`, opacity: leave } as CSSProperties}><span className={s.introReveal}>architecture, interiors<br />and considered spatial<br />products, designed to<br />feel inherent to a place<br />rather than applied to it.</span></p>
    <div className={s.survey} style={{ opacity: 1 - phase(scroll, 75, 35) }}>
      <p className={s.coordinates} style={{ transform: `translateX(${-181.5 * straighten}px)` }}>NEW DELHI 28.61° N, 77.21° E</p>
      <p className={s.clock} style={{ transform: `translateX(${-72 * straighten}px)` }}>14:08 IST</p>
      <div className={s.scale} aria-label="Architectural scale, zero to five metres"><i /><span>00</span><span>01</span><span>02</span><span>5M</span></div>
    </div>
  </section>;
}

export default memo(Introduction);
