import { memo } from 'react';
import type { CSSProperties } from 'react';
import { projectPhase } from './project-frame';
import { expertiseProgress, expertiseTiming } from './expertise-timeline';
import { calmPhase, foundersScene } from './founders-scene';
import s from './studio-home.module.css';

const steps = [
  { title: 'read the room', copy: 'we start with the site and the routines a home needs to hold.', top: 318 },
  { title: 'test the material', copy: 'samples come into the light of the room. grain, texture and colour guide the palette.', top: 368 },
  { title: 'draw the joint', copy: 'we work out how surfaces meet, how doors turn and where the hand lands.', top: 418 },
  { title: 'build on site', copy: 'we follow drawings into fabrication and resolve details with the makers.', top: 470 },
];
const lengths = [404, 404, 406, 354];
const total = lengths.reduce((sum, length) => sum + length, 0);

function Expertise({ scroll }: { scroll: number }) {
  const progress = expertiseProgress(scroll);
  const founders = foundersScene(scroll);
  const drawn = lengths.reduce((sum, length, index) => sum + length * progress.steps[index], 0) / total * (1 - founders.retract);
  const visible = scroll > expertiseTiming.exit && scroll < 1565;
  return <section className={s.expertise} aria-label="Expertise" aria-hidden={!visible} inert={!visible}>
    <p className={s.expertiseLabel} style={{ opacity: progress.intro * (1 - founders.departure) }}>EXPERTISE +</p>
    <h2 className={s.expertiseTitle} style={{ opacity: 1 - founders.departure }}>{['one practice,', 'from site to build.'].map((line, index) => <span key={line}><span style={{ transform: `translateY(${(1 - projectPhase(scroll, 1015 + index * 10, 40)) * 110}%)` }}>{line}</span></span>)}</h2>
    {steps.map((step, index) => {
      const departure = calmPhase(scroll, 1480 + index * 5, 50);
      const reveal = progress.text[index] * (1 - departure);
      return <article key={step.title} className={s.expertiseStep} aria-label={`0${index + 1} ${step.title}`} style={{
        left: 12 + index * 354, top: step.top, height: 700 - step.top,
        '--step-fill': progress.steps[index] * (1 - founders.retract),
        '--step-guide': projectPhase(scroll, 1030 + index * 12, 50) * (1 - founders.departure),
        '--mobile-step-left': `${7 + index % 2 * 43}%`,
        '--mobile-step-top': `${[31, 35, 59, 63][index]}%`,
        '--mobile-step-bottom': `${index < 2 ? 55 : 83}%`,
      } as CSSProperties}>
        <div className={s.expertiseHatch} aria-hidden="true" />
        <span className={s.expertiseNumber} style={{ opacity: reveal, transform: `translateY(${19 * (1 - reveal)}px)` }}>0{index + 1}</span>
        <div className={s.expertiseCopy} style={{ opacity: reveal, transform: `translateY(${12 * (1 - reveal)}px)` }}>
          <h3>{step.title}</h3><p style={index === 0 ? { maxWidth: 223 } : undefined}>{step.copy}</p>
        </div>
      </article>;
    })}
    <svg className={s.expertiseTrace} style={{ opacity: 1 - founders.departure }} viewBox="0 0 1440 900" aria-hidden="true"><path d="M12 318 H366 V368 H720 V418 H1074 V470 H1428" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - drawn} /></svg>
  </section>;
}

export default memo(Expertise);
