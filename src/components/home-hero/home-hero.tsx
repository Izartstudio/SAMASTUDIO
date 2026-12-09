'use client';

/* Native images allow the same decoded assets to be shared by the strip and index. */
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import s from './home-hero.module.css';
import SectionTimeline from './section-timeline';
import SelectedWorks from './selected-works';
import StudioProcess from './studio-process';
import PerceptionFlow from './perception-flow';

type GlyphStyle = import('react').CSSProperties & { '--delay': number };

type Phase = 'loading' | 'opening' | 'ready';
const views = [
  { label: 'a sense of arrival', image: '/home/exterior-study.webp', alt: 'A pale residential facade with planted terraces and a blue sky', note: 'outside, looking in.', kind: 'architecture' },
  { label: 'room to gather', image: '/home/interior-study.webp', alt: 'A warm interior with timber cabinetry, a dining table and a view through to greenery', note: 'space to come together.', kind: 'interiors' },
  { label: 'the everyday, considered', image: '/home/interior-study.webp', alt: 'A closer crop of the interior, showing the relationship between the dining and living spaces', note: 'the details that stay.', kind: 'material & detail' },
] as const;

function Parenthesis({ right = false, className = '' }: { right?: boolean; className?: string }) {
  return <svg aria-hidden="true" className={`${s.parenthesis} ${right ? s.rightParenthesis : ''} ${className}`} viewBox="0 0 620 800" preserveAspectRatio="none"><path d="M610 12C164 12 22 106 22 400S164 788 610 788V752C235 752 100 659 100 400S235 48 610 48Z" /></svg>;
}
function Cross({ className = '' }: { className?: string }) { return <span aria-hidden="true" className={`${s.cross} ${className}`} />; }

function Letters({ word }: { word: string }) {
  return <>{Array.from(word, (letter, i) =>
    <i key={i} className={s.glyph} style={{ '--delay': (word.length - 1 - i) * .045 } as GlyphStyle}>{letter === ' ' ? '\u00a0' : letter}</i>
  )}</>;
}

function PerspectiveGrid() {
  // Parallel bays share a vanishing point in the open space behind the title.
  const bays = [-270, 90, 450, 810, 1170, 1530];
  const routes = bays.map(x => {
    const far = 710 + (x - 710) * .77;
    return `M ${far} -10 V 223 L ${x} 266 V 635 L ${far} 507`;
  });
  const traces = bays.slice(1, 5).map((x, i) => {
    const next = bays[i + 2];
    const far = 710 + (x - 710) * .77;
    const nextFar = 710 + (next - 710) * .77;
    return `M ${far} -10 V 223 L ${x} 266 H ${next} V 635 L ${nextFar} 507 H ${far} V 810`;
  });
  return <svg className={s.depthGrid} viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
    <g className={s.gridLines}>
      {[223, 266, 507, 635].map(y => <path key={y} d={`M -10 ${y} H 1450`} />)}
      {routes.map(path => <path key={path} d={path} />)}
      {bays.map(x => <path key={x} d={`M ${x} -10 V 810 M ${710 + (x - 710) * .77} 223 V 810`} opacity=".46" />)}
    </g>
    {traces.map((path, i) =>
      <path className={s.gridTrace} key={path} d={path} pathLength="100" style={{ animationDelay: `${-2.7 * i}s` }} />
    )}
  </svg>;
}

function LinkedHeadline({ reverse = false }: { reverse?: boolean }) {
  return <>
    <span className={s.leadWords}>spaces for the</span><br />
    <span className={s.lastLine}><span className={s.leadWords}>years </span><span className={s.pivot}>{reverse ? <Letters word="ahead" /> : 'ahead'}{reverse && <span className={s.followWords}><Letters word="of the" /><br /><Letters word="everyday" /></span>}</span></span>
  </>;
}

export default function HomeHero() {
  const [phase, setPhase] = useState<Phase>('loading');
  const [active, setActive] = useState(0);
  const [dialog, setDialog] = useState<'index' | 'studio' | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const complete = () => { if (!cancelled) setPhase('ready'); };
    if (reduced.matches) { timers.push(setTimeout(complete, 0)); return () => { cancelled = true; timers.forEach(clearTimeout); }; }
    const assetsReady = Promise.allSettled([
      document.fonts.ready,
      ...['/home/exterior-study.webp', '/home/interior-study.webp'].map(src => {
        const image = new window.Image(); image.src = src; return image.decode();
      }),
    ]);
    // A bounded welcome, never a fabricated percentage or an indefinite loading gate.
    const minimum = new Promise(resolve => timers.push(setTimeout(resolve, 650)));
    const fallback = new Promise(resolve => timers.push(setTimeout(resolve, 1500)));
    void Promise.all([Promise.race([assetsReady, fallback]), minimum]).then(() => {
      if (cancelled) return;
      setPhase(current => current === 'ready' ? current : 'opening');
      timers.push(setTimeout(complete, 1500));
    });
    const onMotionChange = (event: MediaQueryListEvent) => { if (event.matches) complete(); };
    reduced.addEventListener('change', onMotionChange);
    return () => { cancelled = true; timers.forEach(clearTimeout); reduced.removeEventListener('change', onMotionChange); };
  }, []);

  useEffect(() => {
    const element = dialogRef.current;
    if (dialog && element && !element.open) element.showModal();
    if (!dialog && element?.open) element.close();
  }, [dialog]);

  const openDialog = (kind: 'index' | 'studio', trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setPhase('ready');
    setDialog(kind);
  };
  const closeDialog = useCallback(() => { setDialog(null); triggerRef.current?.focus(); }, []);
  const select = (index: number) => { setActive(index); };

  return <div className={s.home} data-phase={phase}>
    <a className={s.skipLink} href="#home-content" onClick={() => setPhase('ready')}>skip to content</a>
    <SectionTimeline />
    <PerceptionFlow>
    <header className={s.header}>
      <Link href="/" className={s.wordmark} aria-label="SAMA studio home"><img src="/home/Wordmark.svg" width="1082" height="162" alt="SAMA studio" /></Link>
      <button className={s.spaceIndex} onClick={e => openDialog('index', e.currentTarget)} aria-haspopup="dialog">space index <Cross /></button>
    </header>

    <main id="home-content" tabIndex={-1} className={s.main}>
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={s.frame} aria-hidden="true"><Parenthesis /><Parenthesis right /></div>
        <div className={s.heroEyebrow}><span>architecture & interiors</span><i /><span>new delhi, india</span></div>
        <div className={s.editorialRow}>
          <div className={`${s.imageRail} ${s.leftRail}`} aria-label="Architectural image studies">
            {[0, 1, 2].map((_, i) => { const viewIndex = (active + i) % 3; const view = views[viewIndex]; return <button className={`${s.imageButton} ${s[`imagePosition${i}`]}`} key={i} onClick={() => select(viewIndex)} aria-label={`Select ${view.label}`}><span className={s.imageViewport}>{views.map((v, j) => <img key={v.label} src={v.image} alt={j === viewIndex ? view.alt : ''} aria-hidden={j !== viewIndex} className={`${j === viewIndex ? s.visibleImage : s.hiddenImage} ${j === 2 ? s.detailImage : ''}`} width="158" height="117" />)}</span><span className={s.imageOrdinal}>{String(i + 1).padStart(2, '0')} <span>{view.kind}</span></span></button>; })}
          </div>
          <div className={s.titleBlock}><h1 id="hero-title" aria-label="spaces for the years ahead. ahead of the everyday."><LinkedHeadline /></h1><span className={s.titleRule} aria-hidden="true" /></div>
          <div className={`${s.imageRail} ${s.rightRail}`} aria-label="Interior image studies">
            {[0, 1, 2].map((_, i) => { const viewIndex = (active + i + 1) % 3; const view = views[viewIndex]; return <button className={`${s.imageButton} ${s[`imagePosition${i + 3}`]}`} key={i} onClick={() => select(viewIndex)} aria-label={`Look at ${view.label}`}><span className={s.imageViewport}>{views.map((v, j) => <img key={v.label} src={v.image} alt={j === viewIndex ? view.alt : ''} aria-hidden={j !== viewIndex} className={`${j === viewIndex ? s.visibleImage : s.hiddenImage} ${j === 2 ? s.detailImage : ''}`} width="158" height="117" />)}</span><span className={s.imageOrdinal}>{String(i + 4).padStart(2, '0')} <span>{view.kind}</span></span></button>; })}
          </div>
        </div>
      </section>


    </main>
    <div className={s.blueWipe} aria-hidden="true"><PerspectiveGrid /><div className={s.reverseTitle}><LinkedHeadline reverse /></div></div>
    <section className={s.founders} aria-label="Studio founders">
      {[
        { name: 'sid', image: 'sid.png', practice: 'museum & public art', bio: 'Sid spent years working on museums and public art, including a museum in Doha and the arrival sculpture at Noida airport.' },
        { name: 'maitrayee', image: 'maitrayee.png', practice: 'restoration & craft', bio: 'Maitrayee worked on the restoration of a haveli and on craft detailing for Parliament.' },
      ].map((founder, index) => <div key={founder.name}>
        <div className={s.portraitCrop}><img src={`/home/${founder.image}`} alt={`Portrait of ${founder.name}`} /></div>
        <article className={s.founderCard}>
          <svg className={s.cardOutline} aria-hidden="true" focusable="false" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 V0 H100 V100" pathLength="1" />
          </svg>
          <header>0{index + 1} / co-founder</header>
          <h2>{founder.name}</h2>
          <p>{founder.bio}</p>
          <footer>{founder.practice}</footer>
        </article>
      </div>)}
    </section>
    </PerceptionFlow>
    <p className={s.foundersNote}>That work taught us to care about how things get built. We bring that to homes.</p>
    <StudioProcess />
    <SelectedWorks />


    {phase !== 'ready' && <button className={s.skipIntro} onClick={() => setPhase('ready')}>skip opening ↗</button>}

    <dialog ref={dialogRef} className={s.dialog} aria-labelledby="dialog-title" onCancel={closeDialog} onClose={() => { if (dialog) closeDialog(); }} onClick={e => { if (e.target === e.currentTarget) closeDialog(); }}>
      <div className={s.dialogHeader}><span>sama studio / {dialog === 'studio' ? 'a note' : 'space index'}</span><button onClick={closeDialog} aria-label="Close dialog">close ×</button></div>
      {dialog === 'studio' ? <div className={s.studioNote}><span className={s.tinyLabel}>( space, made inherent )</span><h2 id="dialog-title">a considered way<br />of making space.</h2><p>SAMA works end-to-end, from concept development and material research to detailing, fabrication and on-site execution.</p><p>Form, function and material in balance.</p></div> : <div className={s.indexContent}><h2 id="dialog-title">different views.<br />one way of thinking.</h2><div className={s.indexGrid}>{views.map((view, i) => <button key={view.label} onClick={() => { select(i); closeDialog(); }}><span className={s.indexImage}><img src={view.image} alt={view.alt} width="158" height="117" className={i === 2 ? s.detailImage : ''} /></span><span className={s.indexItemLabel}>{String(i + 1).padStart(2, '0')} / {view.label} ↗</span></button>)}</div></div>}
    </dialog>
  </div>;
}
