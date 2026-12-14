/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import { useEffect, useRef, useState } from 'react';
import { mix, phase, type Destination } from './scroll-story';
import s from './studio-home.module.css';

const sections = ['introduction', 'philosophy', 'select work', 'expertise', 'people', 'contact'];
const targets: Destination[] = ['introduction', 'philosophy', 'projects', 'expertise', 'people', 'contact'];

function StudioNavigation({ scroll, goTo }: { scroll: number; goTo: (destination: Destination) => void }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = scroll >= 1930 ? 5 : scroll >= 1610 ? 4 : scroll >= 1010 ? 3 : scroll >= 295 ? 2 : scroll >= 150 ? 1 : 0;
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [open]);
  const navigate = (destination: Destination) => { setOpen(false); goTo(destination); };
  return <>
    <header ref={header} className={`${s.header} ${open ? s.menuOpen : ''}`}>
      <a href="#introduction" className={s.wordmark} aria-label="SAMA studio — introduction" onClick={event => { event.preventDefault(); navigate('introduction'); }}><img src={open ? '/studio/wordmark-accent.svg' : '/studio/wordmark.svg'} alt="SAMA studio" width="105" height="16" /></a>
      <button ref={toggle} type="button" className={s.menuToggle} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="studio-menu" onClick={() => setOpen(!open)}><i>+</i><i>+</i></button>
      {open && <nav id="studio-menu" className={s.menu} aria-label="Studio navigation">
        <button onClick={() => navigate('projects')}><span className={s.lineCta}>Work</span></button>
        <button onClick={() => navigate('expertise')}><span className={s.lineCta}>Expertise</span></button>
        <button onClick={() => navigate('people')}><span className={s.lineCta}>Studio</span></button>
        <a className={s.startProject} href="mailto:hello@sa-ma.in"><span><span className={s.lineCta}>Start a project</span></span><b aria-hidden="true">++</b></a>
      </nav>}
    </header>
    <nav className={s.index} aria-label="Section index">
      <div className={s.progress} style={{ transform: `scaleX(${(scroll > 1800 ? mix(1280, 1440, phase(scroll, 1800, 260)) : scroll > 1480 ? mix(1049, 1280, phase(scroll, 1480, 265)) : scroll > 935 ? mix(810, 1049, phase(scroll, 935, 495)) : scroll <= 240 ? mix(40, 504, phase(scroll, 0, 240)) : (scroll <= 348 ? mix(504, 621, phase(scroll, 240, 108)) : scroll <= 420 ? mix(621, 740, phase(scroll, 348, 72)) : mix(740, 810, phase(scroll, 420, 455)))) / 1440})` }} />
      {sections.map((section, i) => {
        const content = <><b>0{i + 1}</b><span>{section}</span></>;
        return i < 6 ? <button key={section} onClick={() => navigate(targets[i])} className={(i === active) ? s.active : undefined} aria-current={(i === active) ? 'step' : undefined}>{content}</button> : <span key={section} className={s.futureSection} aria-disabled="true" title="Section to follow">{content}</span>;
      })}
    </nav>
  </>;
}

export default memo(StudioNavigation);
