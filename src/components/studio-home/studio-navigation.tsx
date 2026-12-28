/* eslint-disable @next/next/no-img-element */
import { moveWithinControls } from '@/lib/keyboard-navigation';
import Link from 'next/link';
import { memo } from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Destination } from './scroll-story';
import s from './studio-home.module.css';

export const sections = { introduction: 'introduction', philosophy: 'philosophy', projects: 'select work', expertise: 'expertise', people: 'people', contact: 'contact' };
const targets = ['introduction', 'philosophy', 'projects', 'expertise', 'people', 'contact'] as const;
export const facadeTargets = ['introduction', 'people', 'philosophy', 'expertise', 'projects'] as const;

function StudioNavigation({ scroll, goTo, light = false, numbered = false, facade = false }: { scroll: number; goTo: (destination: Destination) => void; light?: boolean; numbered?: boolean; facade?: boolean }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const index = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const active = scroll >= 1930 ? 5 : scroll >= 1610 ? 4 : scroll >= 1010 ? 3 : scroll >= 295 ? 2 : scroll >= 150 ? 1 : 0;
  useLayoutEffect(() => {
    const nav = index.current;
    const marker = dot.current;
    if (numbered || facade || !nav || !marker) return;
    let mounted = true;
    const position = () => {
      if (!mounted) return;
      const button = nav.querySelector<HTMLButtonElement>('button[aria-current]');
      if (!button) return;
      const gap = parseFloat(getComputedStyle(nav).getPropertyValue('--dot-gap')) || 10;
      marker.style.transform = `translate3d(${button.offsetLeft + button.offsetWidth / 2 - marker.offsetWidth / 2}px,${button.offsetTop - gap}px,0)`;
      marker.style.visibility = 'visible';
    };
    position();
    const frame = requestAnimationFrame(() => { marker.dataset.ready = 'true'; });
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    nav.querySelectorAll('button').forEach(button => observer.observe(button));
    void document.fonts.ready.then(position);
    return () => { mounted = false; cancelAnimationFrame(frame); observer.disconnect(); };
  }, [active, numbered, facade]);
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
    {!facade && <header ref={header} className={`${s.header} ${open ? s.menuOpen : ''} ${facade ? s.facadeHeader : ''}`}>
      <a href="#introduction" className={s.wordmark} aria-label="SAMA studio — introduction" onClick={event => { event.preventDefault(); navigate('introduction'); }}><img src="/studio/wordmark.svg" alt="SAMA studio" width="105" height="16" /></a>
      <button data-quiet={facade && scroll >= 35 && !open} ref={toggle} type="button" className={s.menuToggle} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="studio-menu" onClick={() => setOpen(!open)}><i>+</i><i>+</i></button>
      {open && <nav id="studio-menu" className={s.menu} aria-label="Studio navigation">
        <button onClick={() => navigate('projects')}><span className={s.lineCta}>Work</span></button>
        <button onClick={() => navigate('expertise')}><span className={s.lineCta}>Expertise</span></button>
        <button onClick={() => navigate('people')}><span className={s.lineCta}>Studio</span></button>
        <a className={s.startProject} href="mailto:hello@sa-ma.in"><span><span className={s.lineCta}>Start a project</span></span><b aria-hidden="true">++</b></a>
      </nav>}
    </header>}
    <nav ref={index} className={`${s.index} ${light ? s.indexLight : ''} ${numbered ? '' : s.labelIndex} ${facade ? s.facadeIndex : ''}`} aria-label="Section index" onKeyDown={moveWithinControls}>
      {!numbered && <span ref={dot} className={s.activeDot} aria-hidden="true" />}
      {(facade ? facadeTargets : targets).map((target, i) => {
        const current = target === targets[active];
        return <button key={target} onClick={() => navigate(target)} className={current ? s.active : undefined} aria-current={current ? 'step' : undefined}>{numbered && <b>0{i + 1}</b>}<span>{sections[target]}</span></button>;
      })}
      {facade && <>
        <Link className={s.indexLink} href="/media-and-publications">media &amp; publications</Link>
        <Link className={s.indexLink} href="/blogs">blogs</Link>
      </>}
    </nav>
  </>;
}

export default memo(StudioNavigation);
