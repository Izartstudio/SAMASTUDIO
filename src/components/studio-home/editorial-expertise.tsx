/* eslint-disable @next/next/no-img-element */
import { memo, useState, type CSSProperties } from 'react';
import { mix, phase } from './scroll-story';
import s from './editorial-sections.module.css';

const steps = [
  { title: 'read the room', label: 'SITE & LISTENING', copy: 'we start with the site and the routines a home needs to hold.', image: '/studio/hero.jpg', alt: 'Light falling into a timber-lined corridor' },
  { title: 'test the material', label: 'MATERIAL & LIGHT', copy: 'samples come into the light of the room. grain, texture and colour guide the palette.', image: '/studio/earthy-extent.jpg', alt: 'Ochre plaster, walnut joinery and sheer curtains' },
  { title: 'draw the joint', label: 'DETAIL & RESOLUTION', copy: 'we work out how surfaces meet, how doors turn and where the hand lands.', image: '/studio/house-of-ruya.jpg', alt: 'A slatted timber ceiling meeting soft white walls' },
  { title: 'build on site', label: 'MAKING & FOLLOW-THROUGH', copy: 'we follow drawings into fabrication and resolve details with the makers.', image: '/studio/kashi-nivas.jpg', alt: 'Timber screens and planted terraces at Kashi Nivas' },
];

function EditorialExpertise({ scroll }: { scroll: number }) {
  const arrival = phase(scroll, 935, 30);
  const settle = phase(scroll, 970, 95);
  const [selection, setSelection] = useState<{ step: number; at: number; pinned: boolean } | null>(null);
  const previewing = selection !== null && Math.abs(scroll - selection.at) < 35;
  const scrollTravel = [1120, 1230, 1340].reduce((sum, start) => sum + phase(scroll, start, 60), 0);
  const travel = previewing ? selection.step : scrollTravel;
  const transitions = [0, 1, 2].map(index => Math.max(0, Math.min(1, travel - index)));
  const preview = (step: number, pinned = false) => setSelection({ step, at: scroll, pinned });
  const current = Math.round(travel);
  const tone = transitions[1];
  const departure = phase(scroll, 1480, 45);
  const release = phase(scroll, 1505, 60);
  const weights = steps.map((_, index) => Math.max(0, 1 - Math.abs(travel - index)));
  const paper = Math.round(mix(245, 13, tone));
  const ink = Math.round(mix(25, 247, tone));
  const visible = scroll >= 935 && scroll < 1565;
  return <section className={`${s.viewport} ${s.process}`} data-preview={previewing ? 'true' : undefined} aria-label="Our process — from site to build" aria-hidden={!visible} inert={!visible} style={{
    display: visible ? undefined : 'none', opacity: arrival * (1 - release),
    '--departure': departure,
    '--step-travel': travel,
    '--settle': settle, '--paper': `rgb(${paper} ${paper} ${paper - Math.round(5 * (1 - tone))})`,
    '--process-ink': `rgb(${ink} ${ink} ${ink})`,
    '--process-muted': `rgb(${Math.round(mix(104, 174, tone))} ${Math.round(mix(104, 174, tone))} ${Math.round(mix(99, 167, tone))})`,
    '--process-accent': tone > .5 ? '#a3b9a6' : '#2D5F46',
  } as CSSProperties}>
    <div className={s.processImage}>
      <img className={s.processPhoto} src="/studio/kashi-nivas.jpg" alt="The timber screens and terraces of Kashi Nivas" width="1200" height="800" style={{ opacity: 1 - phase(scroll, 1040, 40) }} />
      {steps.map((step, index) => <img key={step.title} className={s.processPhoto} src={step.image} alt={step.alt} width="1200" height="800" aria-hidden={index !== current} style={{
        // Keep the outgoing photograph opaque under the incoming one.
        opacity: (index === 0 ? 1 : transitions[index - 1]) * phase(scroll, 1040, 40),
        transform: `scale(${1 + .025 * (1 - weights[index])})`,
      }} />)}
      <div className={s.processShade} />
      <span className={s.imageCoordinate}>SAMA / SITE TO BUILD</span>
    </div>
    <div className={s.processHeading} style={{ opacity: settle * (1 - departure), transform: `translateY(${24 * (1 - settle)}px)` }}><p className={s.mono}>EXPERTISE +</p><h2>one practice,<br />from site to build.</h2></div>
    <div className={s.processSteps} style={{ opacity: settle * (1 - departure) }} onMouseLeave={() => setSelection(value => value?.pinned ? value : null)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setSelection(value => value?.pinned ? value : null); }}>
      {steps.map((step, index) => <article className={s.processStep} key={step.title} aria-label={`0${index + 1} ${step.title}`} onMouseEnter={() => preview(index)} style={{ '--weight': weights[index] } as CSSProperties}>
        <div className={s.stepRule} aria-hidden="true" />
        <div className={s.stepHeading}><span className={s.stepNumber}>0{index + 1}</span><h3><button type="button" aria-pressed={current === index} onFocus={() => preview(index)} onClick={() => preview(index, true)}>{step.title}</button></h3><span className={s.stepCross} aria-hidden="true">+</span></div>
        <div className={s.stepCopy} style={{ gridTemplateRows: `${weights[index]}fr` }}><div><p>{step.copy}</p><span className={s.stepLabel}>{step.label}</span></div></div>
      </article>)}
    </div>
    <div className={s.processFoot} style={{ opacity: settle * (1 - departure) }}><span className={`${s.mono} ${s.stepCounter}`} aria-label={`Step ${current + 1} of 4`}><span className={s.numberWindow}><span className={s.numberRoll} style={{ transform: `translate3d(0,${-travel * 16}px,0)` }}>{steps.map((step, index) => <span key={step.title}>0{index + 1}</span>)}</span></span><span>/ 04</span></span><p>considered on paper.<br />resolved in the making.</p><span className={s.footCross} aria-hidden="true">+</span></div>
  </section>;
}

export default memo(EditorialExpertise);
