/* eslint-disable @next/next/no-img-element */
import { moveWithinControls } from '@/lib/keyboard-navigation';
import { memo, useState, type CSSProperties } from 'react';
import { editorialFoundersHandoff } from './founders-scene';
import { expertiseHandoff } from './project-frame';
import { phase } from './scroll-story';
import s from './editorial-sections.module.css';
import layout from './post-projects.module.css';

const steps = [
  { title: 'read the room', label: 'SITE & LISTENING', copy: 'we start with the site and the routines a home needs to hold.', image: '/studio/hero.jpg', alt: 'Light falling into a timber-lined corridor' },
  { title: 'test the material', label: 'MATERIAL & LIGHT', copy: 'samples come into the light of the room. grain, texture and colour guide the palette.', image: '/studio/earthy-extent.jpg', alt: 'Ochre plaster, walnut joinery and sheer curtains' },
  { title: 'draw the joint', label: 'DETAIL & RESOLUTION', copy: 'we work out how surfaces meet, how doors turn and where the hand lands.', image: '/studio/house-of-ruya.jpg', alt: 'A slatted timber ceiling meeting soft white walls' },
  { title: 'build on site', label: 'MAKING & FOLLOW-THROUGH', copy: 'we follow drawings into fabrication and resolve details with the makers.', image: '/studio/kashi-nivas.jpg', alt: 'Timber screens and planted terraces at Kashi Nivas' },
];

function EditorialExpertise({ scroll }: { scroll: number }) {
  const arrival = phase(scroll, expertiseHandoff, 65);
  const departure = phase(scroll, editorialFoundersHandoff.start, editorialFoundersHandoff.photoClear - editorialFoundersHandoff.start);
  const [selection, setSelection] = useState<{ step: number; at: number } | null>(null);
  const scrollTravel = [1120, 1230, 1340].reduce((sum, start) => sum + phase(scroll, start, 60), 0);
  const travel = selection && Math.abs(scroll - selection.at) < 35 ? selection.step : scrollTravel;
  const current = Math.round(travel);
  const tone = Math.max(0, Math.min(1, travel - 1));
  const visible = scroll >= expertiseHandoff && departure < 1;
  return <section className={`${s.viewport} ${layout.expertise}`} data-expertise-light={visible && tone < .5} aria-label="Expertise" hidden={!visible} inert={!visible || arrival < .5 || departure > .5} style={{
    '--arrival': arrival,
    '--departure': departure,
    '--tone': tone,
  } as CSSProperties}>
    <div className={layout.expertisePhoto}>
      {steps.map((step, index) => <img key={step.title} src={step.image} alt={step.alt} aria-hidden={index !== current} style={{
        opacity: (index === 0 ? 1 : phase(travel, index - 1, 1)),
      }} />)}
    </div>
    <div className={layout.expertiseContent} style={{ opacity: phase(scroll, expertiseHandoff, 70) * (1 - departure) }}>
      <div className={layout.stepList} role="group" aria-label="Expertise steps" onKeyDown={moveWithinControls}>
        {steps.map((step, index) => <button key={step.title} type="button" aria-pressed={index === current} onClick={() => setSelection({ step: index, at: scroll })}>{step.title}<span className="sama-arrow" aria-hidden="true" /></button>)}
      </div>
      {steps.map((step, index) => {
        const opacity = 1 - phase(Math.abs(travel - index), 0, .42);
        return <div key={step.title} className={layout.stepDetails} data-step={index} aria-hidden={opacity === 0} style={{ opacity, visibility: opacity === 0 ? 'hidden' : undefined }}>
          <p className={layout.label}>{step.label}</p><p>{step.copy}</p>
        </div>;
      })}
      <p className={layout.count}>0{current + 1}/04</p>
      <div className={layout.expertiseTag}><h2 className={layout.label}>Expertise</h2><span>one practice,</span><span>from site, to build.</span></div>
    </div>
  </section>;
}

export default memo(EditorialExpertise);
