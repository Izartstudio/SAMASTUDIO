/* eslint-disable @next/next/no-img-element */
'use client';

import { moveWithinControls } from '@/lib/keyboard-navigation';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { blendFrame, duration, mix, sceneAt, scenes, smooth, type Frame } from './scene';
import { useSpaceStory } from './use-space-story';
import s from './empty-spaces.module.css';

const projects = [
  { name: 'earthy extent', tag: 'NEW DELHI / INTERIORS', copy: 'Ochre plaster, timber screens and walnut joinery. A Delhi residence that finds its warmth in the materials themselves.' },
  { name: 'twin homes', tag: 'RESIDENTIAL / INTERIORS', copy: 'Small by design. Every corner makes room for storage and light, and the everyday rituals a home needs to hold.' },
  { name: 'house of ruya', tag: 'NEW DELHI / INTERIORS', copy: 'Soft whites and warm timber in a 1,200 sq ft home. A slatted ceiling carries the light from one room to the next.' },
  { name: 'kashi nivas', tag: 'VARANASI / ARCHITECTURE', copy: 'A 10,000 sq ft home layered with timber screens and planted terraces. A place to grow into, and a place to grow with.' },
];
const process = [
  { title: 'read the room.', label: 'SITE & LISTENING', copy: 'We start with the site and the routines a home needs to hold. Light, climate, movement. The things already there.' },
  { title: 'test the material.', label: 'PALETTE & EXPLORATION', copy: 'Samples come into the light of the room. Grain, texture and colour guide the palette. We give materials room to speak.' },
  { title: 'draw the joint.', label: 'DETAIL & RESOLUTION', copy: 'We work out how surfaces meet, how doors turn and where the hand lands. Small connections make the whole feel considered.' },
  { title: 'build on site.', label: 'MAKING & FOLLOW-THROUGH', copy: 'We follow drawings into fabrication and resolve details with the makers. From the first conversation to the final fix.' },
];
const chapterNames = ['Introduction', 'Point of view', 'Earthy extent', 'Twin homes', 'House of ruya', 'Kashi nivas', 'Read the room', 'Test the material', 'Draw the joint', 'Build on site', 'People & practice', 'Start a conversation'];
const frameStyle = (frame: Frame, mobile: Frame): CSSProperties => ({ '--x': frame[0], '--y': frame[1], '--w': frame[2], '--h': frame[3], '--mx': mobile[0], '--my': mobile[1], '--mw': mobile[2], '--mh': mobile[3] } as CSSProperties);

function ImageTitle({ as: Tag = 'h2', className, children }: { as?: 'h1' | 'h2'; className?: string; children: ReactNode }) {
  return <Tag className={`${className ?? ''} ${s.imageTitle}`}><span className={s.darkTitle}>{children}</span><span className={s.lightTitle} aria-hidden="true">{children}</span></Tag>;
}

function Detail({ index, origin, onClose }: { index: number; origin: DOMRect; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | null>(null);
  const closing = useRef(false);
  const source = scenes[index + 2];
  useLayoutEffect(() => {
    const overlay = dialog.current!;
    const frame = image.current!;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    const y = window.scrollY;
    const focused = document.activeElement as HTMLElement | null;
    window.scrollTo({ top: y, behavior: 'instant' });
    html.style.overflow = 'hidden';
    overlay.showModal();
    const animation = frame.animate([
      { left: `${origin.left}px`, top: `${origin.top}px`, width: `${origin.width}px`, height: `${origin.height}px` },
      { left: '0px', top: '0px', width: `${overlay.clientWidth}px`, height: `${overlay.clientHeight}px` },
    ], { duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
    motion.current = animation;
    void animation.finished.then(() => { if (!closing.current) overlay.dataset.ready = 'true'; }).catch(() => {});
    return () => { motion.current?.cancel(); overlay.close(); html.style.overflow = overflow; focused?.focus({ preventScroll: true }); window.scrollTo({ top: y, behavior: 'instant' }); };
  }, [origin]);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const overlay = dialog.current!;
    const frame = image.current!;
    overlay.dataset.ready = 'false';
    const current = frame.getBoundingClientRect();
    motion.current?.cancel();
    const animation = frame.animate([
      { left: `${current.left}px`, top: `${current.top}px`, width: `${current.width}px`, height: `${current.height}px` },
      { left: `${origin.left}px`, top: `${origin.top}px`, width: `${origin.width}px`, height: `${origin.height}px` },
    ], { duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
    motion.current = animation;
    void animation.finished.then(onClose).catch(() => {});
  };
  return <dialog ref={dialog} className={s.detail} aria-labelledby="empty-detail-title" onCancel={event => { event.preventDefault(); close(); }}>
    <div ref={image} className={s.detailPhoto}><img src={source.image} alt={source.alt} width="1200" height="800" /></div>
    <div className={s.detailTop}><span>SAMA / SELECTED WORK / 0{index + 1}</span><button onClick={close} aria-label="Close project">Close ×</button></div>
    <div className={s.detailCopy}><h2 id="empty-detail-title">{projects[index].name}</h2><p>{projects[index].copy}</p></div>
  </dialog>;
}

export default function EmptySpaces() {
  const { root, stage, progress, goTo } = useSpaceStory();
  const photo = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState<{ step: number; at: number } | null>(null);
  const [detail, setDetail] = useState<{ index: number; origin: DOMRect } | null>(null);
  const { from, to, blend, current } = sceneAt(progress);
  const a = scenes[from];
  const b = scenes[to];
  const surface = mix(a.dark, b.dark, blend);
  const paper = Math.round(mix(245, 15, surface));
  const inProcess = current >= 6 && current <= 9;
  const manual = inProcess && preview !== null && Math.abs(progress - preview.at) < .3;
  const step = manual ? preview.step : Math.max(0, Math.min(3, current - 6));
  const project = current >= 2 && current <= 5 ? current - 2 : null;
  const photoFrame = blendFrame(a.frame, b.frame, blend);
  const mobilePhotoFrame = blendFrame(a.mobile, b.mobile, blend);
  const photoA = manual ? scenes[preview.step + 6] : a;
  const photoB = manual ? photoA : b;
  const pictureBlend = photoA.image === photoB.image ? 0 : blend;
  const weight = (index: number) => {
    if (from === to) return index === from ? 1 : 0;
    if (index === from) return 1 - smooth(blend / .48);
    if (index === to) return smooth((blend - .48) / .52);
    return 0;
  };
  const processWeight = from >= 6 && to <= 9 ? 1 : [6, 7, 8, 9].reduce((sum, index) => sum + weight(index), 0);
  const openProject = () => { if (project !== null && photo.current) setDetail({ index: project, origin: photo.current.getBoundingClientRect() }); };
  const navigate = (index: number) => { setMenuOpen(false); setPreview(null); goTo(index); };

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (!menu.current?.contains(event.target as Node)) setMenuOpen(false); };
    window.addEventListener('keydown', escape);
    window.addEventListener('pointerdown', outside);
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('pointerdown', outside); };
  }, [menuOpen]);

  return <main id="site-content" tabIndex={-1} ref={root} className={s.story} style={{ '--story-length': duration + 1 } as CSSProperties} aria-label="SAMA studio — spaces and the space in between">
    <a href="#empty-work" className={s.skip} onClick={event => { event.preventDefault(); navigate(2); }}>Skip to selected work</a>
    <div ref={stage} className={s.stage} style={{ ...frameStyle(photoFrame, mobilePhotoFrame), '--surface': `rgb(${paper} ${paper} ${paper - Math.round((1 - surface) * 5)})`, '--ink': surface > .5 ? '#f5f4ef' : '#191b17' } as CSSProperties}>
      <div ref={photo} className={`${s.photoWindow} ${manual ? s.manualPhoto : ''}`} style={frameStyle(blendFrame(a.frame, b.frame, blend), blendFrame(a.mobile, b.mobile, blend))}>
        <img key={`${photoA.image}-from`} src={photoA.image} alt={photoA.alt} width="1400" height="1000" fetchPriority={from === 0 ? 'high' : undefined} style={{ transform: `translate3d(${-pictureBlend * 100}%,0,0)` }} />
        {pictureBlend > 0 && <img key={`${photoB.image}-to`} src={photoB.image} alt="" aria-hidden="true" width="1400" height="1000" style={{ transform: `translate3d(${(1 - pictureBlend) * 100}%,0,0)` }} />}
        {project !== null && <button className={s.photoHit} onClick={openProject} aria-label={`Explore ${projects[project].name}`}><span>VIEW SPACE <b aria-hidden="true">↗</b></span></button>}
      </div>
      <div className={s.secondaryPortrait} style={{ '--content-opacity': weight(10), display: weight(10) > 0 ? undefined : 'none' } as CSSProperties}><img src="/studio/sid.jpg" alt="Siddharth Arora, co-founder of SAMA studio" width="343" height="419" loading="lazy" /></div>
      <div className={s.panelField} aria-hidden="true">{a.panels.map((panel, index) => <div key={index} className={s.spacePanel} style={{ ...frameStyle(blendFrame(panel.frame, b.panels[index].frame, blend), blendFrame(panel.mobile, b.panels[index].mobile, blend)), opacity: mix(panel.opacity, b.panels[index].opacity, blend) }} />)}</div>

      <section className={`${s.scene} ${s.introduction}`} aria-hidden={current !== 0} inert={current !== 0} style={{ '--content-opacity': weight(0), display: weight(0) > 0 ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.introNote}`}>A CONSIDERED PRACTICE<br />ARCHITECTURE & INTERIORS</p>
        <ImageTitle as="h1" className={s.heroTitle}>spaces for<br /><span className={s.lineIndent}>the years ahead.</span></ImageTitle>
        <div className={s.introCopy}><p>Architecture, interiors<br />and the space in between.</p><button className={s.textLink} onClick={() => navigate(1)}>A way of seeing <span>↓</span></button></div>
        <span className={`${s.mono} ${s.introCoordinate}`}>NEW DELHI / 28.61° N, 77.21° E</span>
      </section>
      <section className={`${s.scene} ${s.philosophy}`} aria-hidden={current !== 1} inert={current !== 1} style={{ '--content-opacity': weight(1), display: weight(1) > 0 ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.philosophyLabel}`}>01 / A WAY OF SEEING</p><h2>inherent<br />to a place.</h2>
        <div className={s.philosophyCopy}><p>Good spaces begin with paying attention.</p><p>To the light that is already there. To the character of a material. To the everyday rituals of the people who will call it their own.</p><button className={s.textLink} onClick={() => navigate(2)}>Into the work <span>↗</span></button></div>
      </section>
      <section id="empty-work" className={`${s.scene} ${s.earthy}`} aria-hidden={current !== 2} inert={current !== 2} style={{ '--content-opacity': weight(2), display: weight(2) > 0 ? undefined : 'none' } as CSSProperties}>
        <div className={`${s.cell} ${s.earthyOne}`}><p className={s.mono}>01 / SELECTED WORK</p><p>A quieter kind<br />of warmth.</p><span className={s.cellNumber}>01</span></div>
        <div className={`${s.cell} ${s.earthyTwo}`}><p className={s.mono}>THE MATERIAL LANGUAGE</p><p>Ochre plaster.<br />Timber screens.<br />Walnut joinery.</p></div>
        <div className={`${s.cell} ${s.earthyThree}`}><p className={s.mono}>NEW DELHI / INTERIORS</p><p>A home shaped by the surfaces you live with.</p><button className={s.textLink} onClick={openProject}>View space <span>↗</span></button></div>
        <h2 className={s.earthyTitle}>earthy<br />extent.</h2>
      </section>
      <section className={`${s.scene} ${s.twin}`} aria-hidden={current !== 3} inert={current !== 3} style={{ '--content-opacity': weight(3), display: weight(3) > 0 ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.twinLabel}`}>02 / TWIN HOMES</p><ImageTitle>room for<br /><span className={s.lineIndent}>the rituals.</span></ImageTitle>
        <div className={s.twinCopy}><p className={s.mono}>RESIDENTIAL / INTERIORS</p><p>{projects[1].copy}</p><button className={s.textLink} onClick={openProject}>View space <span>↗</span></button></div>
      </section>
      <section className={`${s.scene} ${s.ruya}`} aria-hidden={current !== 4} inert={current !== 4} style={{ '--content-opacity': weight(4), display: weight(4) > 0 ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.ruyaLabel}`}>03 / HOUSE OF RUYA</p><ImageTitle>a little room<br />for light.</ImageTitle>
        <div className={s.ruyaCopy}><p className={s.mono}>NEW DELHI / INTERIORS</p><p>{projects[2].copy}</p><button className={s.textLink} onClick={openProject}>View space <span>↗</span></button></div>
        <p className={`${s.mono} ${s.ruyaNote}`}>LIGHT / TIMBER / QUIET</p>
      </section>
      <section className={`${s.scene} ${s.kashi}`} aria-hidden={current !== 5} inert={current !== 5} style={{ '--content-opacity': weight(5), display: weight(5) > 0 ? undefined : 'none' } as CSSProperties}>
        <div className={`${s.cell} ${s.kashiOne}`}><p className={s.mono}>04 / KASHI NIVAS</p><p>A place to<br />grow with.</p><span className={s.cellNumber}>04</span></div>
        <div className={`${s.cell} ${s.kashiTwo}`}><p className={s.mono}>VARANASI / ARCHITECTURE</p><p>Timber screens.<br />Planted terraces.<br />Room for life.</p></div>
        <div className={`${s.cell} ${s.kashiThree}`}><p>From the site<br />to the smallest joint.</p><button className={s.textLink} onClick={() => navigate(6)}>How we work <span>↓</span></button></div>
        <h2 className={s.kashiTitle}>kashi nivas.</h2>
      </section>
      <section className={`${s.scene} ${s.process}`} aria-label="Our process" aria-hidden={!inProcess} inert={!inProcess} style={{ '--content-opacity': manual ? 1 : processWeight, display: processWeight > 0 || manual ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.processLabel}`}>03 / FROM SITE TO BUILD</p><h2>one practice.<br /><span>all the way.</span></h2>
        <nav className={s.stepNav} aria-label="Explore our process" onKeyDown={moveWithinControls} onMouseLeave={() => setPreview(null)}>{process.map((item, index) => <button key={item.title} aria-pressed={step === index} onMouseEnter={() => setPreview({ step: index, at: progress })} onFocus={() => setPreview({ step: index, at: progress })} onClick={() => { setPreview({ step: index, at: progress }); goTo(index + 6); }}><span>0{index + 1}</span>{item.title}<b aria-hidden="true">↗</b></button>)}</nav>
        <div key={step} className={s.stepTitle}><p className={s.mono}>{process[step].label}</p><h3>{process[step].title}</h3></div><span className={s.stepNumber}>0{step + 1}</span><p className={s.stepCopy}>{process[step].copy}</p>
      </section>
      <section className={`${s.scene} ${s.people}`} aria-hidden={current !== 10} inert={current !== 10} style={{ '--content-opacity': weight(10), display: weight(10) > 0 ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.peopleLabel}`}>04 / PEOPLE & PRACTICE</p><h2>common ground.</h2>
        <div className={s.maitrayeeCopy}><p className={s.mono}>CO-FOUNDER</p><h3>maitrayee.</h3><p>Maitrayee worked on the restoration of a haveli and on craft detailing for Parliament.</p></div>
        <div className={s.sidCopy}><p className={s.mono}>CO-FOUNDER</p><h3>sid.</h3><p>Sid spent years working on museums and public art, including a museum in Doha and the arrival sculpture at Noida airport.</p></div>
      </section>
      <footer className={`${s.scene} ${s.contact}`} aria-hidden={current !== 11} inert={current !== 11} style={{ '--content-opacity': weight(11), display: weight(11) > 0 ? undefined : 'none' } as CSSProperties}>
        <p className={`${s.mono} ${s.contactLabel}`}>05 / SOMETHING IN MIND?</p><ImageTitle>let’s find<br /><span className={s.lineIndent}>its place.</span></ImageTitle>
        <div className={s.contactEmail}><p className={s.mono}>START A CONVERSATION</p><a href="mailto:hello@sa-ma.in">hello@sa-ma.in ↗</a><a href="tel:+919013783640">+91 90137 83640</a></div><p className={s.contactNote}>Architecture & interiors.<br />Considered together.<br /><span>New Delhi, India</span></p>
        <button className={s.backTop} onClick={() => navigate(0)}>Back to the beginning ↑</button>
      </footer>

      <div className={s.grid} aria-hidden="true"><svg className={s.wideGrid} viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M20 0V100M40 0V100M60 0V100M80 0V100M0 33.3333H100M0 66.6667H100" /></svg><svg className={s.smallGrid} viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M33.3333 0V100M66.6667 0V100M0 25H100M0 50H100M0 75H100" /></svg></div>
      <header ref={menu} className={s.header}>
        <button className={s.wordmark} onClick={() => navigate(0)} aria-label="SAMA studio — back to introduction"><img src="/studio/wordmark.svg" alt="SAMA studio" width="140" height="21" /></button>
        <p className={s.headerNote}>A CONSIDERED<br />PRACTICE.</p>
        <nav className={s.headerNav} aria-label="Main navigation"><button onClick={() => navigate(2)}>Work</button><button onClick={() => navigate(6)}>Process</button><button onClick={() => navigate(10)}>People</button></nav>
        <a className={s.headerContact} href="mailto:hello@sa-ma.in">LET’S TALK ↗</a>
        <button ref={menuButton} className={s.menuToggle} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="empty-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '−' : '+'}</button>
        {menuOpen && <nav id="empty-menu" className={s.mobileMenu} aria-label="Mobile navigation"><button onClick={() => navigate(2)}>Work ↗</button><button onClick={() => navigate(6)}>Process ↗</button><button onClick={() => navigate(10)}>People ↗</button><a href="mailto:hello@sa-ma.in">Let’s talk ↗</a></nav>}
      </header>
      <div className={s.pageFoot}><span className={s.mono}>SAMA / {chapterNames[current]}</span><div className={s.chapterDots} role="group" aria-label="Page chapters" onKeyDown={moveWithinControls}>{[{ name: 'Introduction', at: 0 }, { name: 'Work', at: 2 }, { name: 'Process', at: 6 }, { name: 'People', at: 10 }, { name: 'Contact', at: 11 }].map((chapter, index, list) => <button key={chapter.name} aria-label={chapter.name} aria-current={current >= chapter.at && current < (list[index + 1]?.at ?? 12) ? 'step' : undefined} onClick={() => navigate(chapter.at)} />)}</div><button className={s.next} onClick={() => navigate(Math.min(current + 1, 11))}>{current === 11 ? 'SAMA STUDIO © 2026' : 'KEEP EXPLORING ↓'}</button></div>
    </div>
    {detail && <Detail index={detail.index} origin={detail.origin} onClose={() => setDetail(null)} />}
  </main>;
}
