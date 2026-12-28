/* eslint-disable @next/next/no-img-element */
'use client';

import { moveWithinControls } from '@/lib/keyboard-navigation';
import { useEffect, useRef, useState } from 'react';
import s from './editorial-home.module.css';

const projects = [
  { name: 'Earthy extent', image: '/studio/earthy-extent.jpg', alt: 'Ochre plaster, timber screens and sheer curtains in a Delhi living room', type: 'Interiors', place: 'New Delhi', note: 'A quieter kind of warmth.', description: 'A Delhi residence where surfaces work: ochre plaster, timber screens, and walnut joinery.' },
  { name: 'Twin homes', image: '/studio/twin-homes.jpg', alt: 'A prayer room framed by warm amber glass blocks', type: 'Interiors', place: 'Residential', note: 'Small spaces. Fuller lives.', description: 'Homes are small by design. Every corner maximizes storage and light, creating a calm space.' },
  { name: 'House of ruya', image: '/studio/house-of-ruya.jpg', alt: 'A white living room under a slatted timber ceiling', type: 'Interiors', place: 'New Delhi', note: 'Light, given a little room.', description: 'A 1,200 sq ft Delhi home in soft whites and warm timber, with a slatted ceiling that carries the light.' },
  { name: 'Kashi nivas', image: '/studio/kashi-nivas.jpg', alt: 'A stepped residence with timber screens and planted terraces', type: 'Architecture', place: 'Varanasi', note: 'A home that grows with you.', description: 'A 10,000 sq ft home rising in Varanasi, layered with timber screens and terraces of green.' },
];
const steps = [
  { title: 'Read the room.', label: 'Site & listening', copy: 'We start with the site and the routines a home needs to hold. The way the light moves. The things you reach for. The room life needs.', image: '/studio/hero.jpg', alt: 'Light falling along a timber-lined corridor', drawing: 'M30 150H250V30H90V230H250 M90 150V30 M170 30V150 M30 90H250' },
  { title: 'Test the material.', label: 'Palette & exploration', copy: 'Samples come into the light of the room. Grain, texture and colour guide the palette. We look for materials that belong together, and age well together.', image: '/studio/earthy-extent.jpg', alt: 'A palette of warm plaster, timber and natural light', drawing: 'M30 40H150V160H30Z M95 95H230V230H95Z M170 40H250V120H170Z M30 190H65V230H30Z' },
  { title: 'Draw the joint.', label: 'Detail & resolution', copy: 'We work out how surfaces meet, how doors turn and where the hand lands. The smallest connections are what make the whole feel considered.', image: '/studio/house-of-ruya.jpg', alt: 'Timber ceiling detailing meeting soft white walls', drawing: 'M30 30H155V155H250 M30 65H120V190H250 M65 30V230 M30 230H250 M190 30V230 M30 155H250' },
  { title: 'Build on site.', label: 'Making & follow-through', copy: 'We follow drawings into fabrication and resolve details with the makers. One practice, staying with the work from the first conversation to the final fix.', image: '/studio/kashi-nivas.jpg', alt: 'Terraces and timber screens taking shape at Kashi Nivas', drawing: 'M30 230V150H90V90H150V30H250V230Z M30 190H250 M90 150H250 M150 90H250 M190 30V230' },
];
const chapters = [['introduction', 'Introduction'], ['philosophy', 'Philosophy'], ['projects', 'Select work'], ['expertise', 'Our process'], ['people', 'People'], ['contact', 'Contact']];

export default function EditorialHome() {
  const root = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('introduction');
  const [dark, setDark] = useState(false);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.setAttribute('data-visible', 'true'); reveals.unobserve(entry.target); }
    }), { threshold: .12 });
    if (!reduced) element.querySelectorAll('[data-reveal]').forEach(target => reveals.observe(target));
    else element.querySelectorAll('[data-reveal]').forEach(target => target.setAttribute('data-visible', 'true'));
    element.setAttribute('data-ready', 'true');
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * .4;
      let current = 'introduction';
      element.querySelectorAll<HTMLElement>('[data-chapter]').forEach(section => {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
      });
      setActive(current);
      // Read the actual surface underneath the bottom text, including project interludes.
      const surface = [...element.querySelectorAll<HTMLElement>('[data-surface]')].find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= window.innerHeight - 28 && rect.bottom >= window.innerHeight - 28;
      });
      setDark(surface?.dataset.surface === 'dark');
      let currentStep = 0;
      element.querySelectorAll<HTMLElement>('[data-step]').forEach(row => {
        if (row.getBoundingClientRect().top < window.innerHeight * .55) currentStep = Number(row.dataset.step);
      });
      setStep(currentStep);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { reveals.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: PointerEvent) => { if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); } };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [menuOpen]);

  const openProject = (index: number) => { setSelected(index); dialog.current?.showModal(); };
  return <main id="site-content" tabIndex={-1} ref={root} className={s.home}>
    <a href="#projects" className={s.skip}>Skip to selected work</a>
    <header ref={menuRef} className={s.nav}>
      <div className={s.navTop}>
        <a href="#introduction" aria-label="SAMA studio home" onClick={() => setMenuOpen(false)}><img src="/studio/wordmark.svg" alt="SAMA studio" width="105" height="16" /></a>
        <button ref={menuButton} aria-expanded={menuOpen} aria-controls="editorial-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '−' : '++'}</button>
      </div>
      {menuOpen && <nav id="editorial-menu" aria-label="Main navigation" className={s.menu}>
        {chapters.slice(1).map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<span>↗</span></a>)}
        <a href="mailto:hello@sa-ma.in">Start a conversation <span>↗</span></a>
      </nav>}
    </header>

    <section id="introduction" data-chapter data-surface="light" className={`${s.hero} ${s.grid}`}>
      <div className={s.topNote}><span>Architecture, interiors<br />& the spaces in between.</span><span>Independent practice<br />New Delhi, India</span></div>
      <div className={s.heroTitle}><p className={s.eyebrow}>SAMA STUDIO / A CONSIDERED PRACTICE</p><h1>spaces for<br /><span>the years ahead.</span></h1></div>
      <figure className={s.heroImage}><img src="/studio/hero.jpg" alt="A timber-lined corridor, ochre walls and a sculptural black lamp in a SAMA residence" width="819" height="634" fetchPriority="high" /><figcaption>01 — An exercise in light, timber & quiet.</figcaption></figure>
      <div className={s.heroAside}><span className={s.cross}>+</span><p>We make spaces that feel<br />inherent to a place.<br />And to the people in it.</p><a href="#projects" className={s.textLink}>Explore our work <span>↓</span></a></div>
      <div className={s.heroFoot}><span>28.61° N / 77.21° E</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>

    <section id="philosophy" data-chapter data-surface="light" className={`${s.philosophy} ${s.grid}`}>
      <p className={s.eyebrow}>01 / OUR POINT OF VIEW</p>
      <h2 data-reveal>Less applied.<br /><span>More inherent.</span></h2>
      <div className={s.philosophyCopy} data-reveal><p>Good spaces begin with paying attention.</p><p>To the light that is already there. To the character of a material. To the everyday rituals of the people who will call it their own.</p><p>Architecture, interiors and considered spatial products. From the first sketch to the final fix on site.</p></div>
      <div className={s.sectionFoot}><span>A WAY OF SEEING</span><span>↓ A WAY OF MAKING</span></div>
    </section>

    <section id="projects" data-chapter className={s.work} aria-labelledby="work-title">
      <div data-surface="dark" className={`${s.workOpening} ${s.grid}`}>
        <div className={s.sectionTop}><span>02 / SELECTED WORK</span><span>FOUR SPACES. FOUR WAYS OF LIVING.</span></div>
        <h2 id="work-title" data-reveal>Built around<br /><span>real life.</span><sup>(04)</sup></h2>
        <p className={s.workIntro}>Different scales. A shared sensibility.<br />A selection of places we have helped shape.</p>
        <article className={s.leadProject}>
          <button className={`${s.projectImage} ${s.leadImage}`} data-reveal onClick={() => openProject(0)} aria-label="View Earthy extent"><img src={projects[0].image} alt={projects[0].alt} width="1200" height="800" /><span className={s.imageCta}>Explore space ↗</span></button>
          <div className={s.projectCaption}><span className={s.eyebrow}>01 / {projects[0].type} / {projects[0].place}</span><button onClick={() => openProject(0)}>Earthy extent <span>↗</span></button><p>{projects[0].description}</p></div>
          <p className={s.marginNote}>Material is<br />the mood.</p>
        </article>
        <article className={s.secondProject}>
          <div className={s.sideStatement} data-reveal><span className={s.eyebrow}>ON THE EVERYDAY</span><p>Room for<br />the rituals.</p></div>
          <div><button className={s.projectImage} data-reveal onClick={() => openProject(1)} aria-label="View Twin homes"><img src={projects[1].image} alt={projects[1].alt} width="1200" height="800" /><span className={s.imageCta}>Explore space ↗</span></button><div className={s.projectCaption}><span className={s.eyebrow}>02 / {projects[1].type}</span><button onClick={() => openProject(1)}>Twin homes <span>↗</span></button><p>{projects[1].description}</p></div></div>
        </article>
      </div>
      <div data-surface="light" className={`${s.workLight} ${s.grid}`}>
        <div className={s.sectionTop}><span>THE SAME PRACTICE.</span><span>A DIFFERENT LIGHT.</span></div>
        <article className={s.thirdProject}>
          <h3 data-reveal>Light, given<br /><span>a little room.</span></h3>
          <button className={s.projectImage} data-reveal onClick={() => openProject(2)} aria-label="View House of ruya"><img src={projects[2].image} alt={projects[2].alt} width="1200" height="800" /><span className={s.imageCta}>Explore space ↗</span></button>
          <div className={s.projectCaption}><span className={s.eyebrow}>03 / {projects[2].type} / {projects[2].place}</span><button onClick={() => openProject(2)}>House of ruya <span>↗</span></button><p>{projects[2].description}</p></div>
        </article>
        <article className={s.fourthProject}>
          <div className={s.projectCaption}><span className={s.eyebrow}>04 / {projects[3].type} / {projects[3].place}</span><button onClick={() => openProject(3)}>Kashi nivas <span>↗</span></button><p>{projects[3].description}</p><span className={s.smallNote}>A home that grows with you.</span></div>
          <button className={s.projectImage} data-reveal onClick={() => openProject(3)} aria-label="View Kashi nivas"><img src={projects[3].image} alt={projects[3].alt} width="1200" height="800" /><span className={s.imageCta}>Explore space ↗</span></button>
        </article>
      </div>
    </section>

    <section data-surface="light" className={`${s.bridge} ${s.grid}`} aria-label="From spaces to process"><span className={s.eyebrow}>BEHIND EVERY SPACE</span><h2 data-reveal>A thousand small<br /><span>considerations.</span></h2><div><p>The finished space is only part of the story.</p><a href="#expertise" className={s.textLink}>Here is how we get there <span>↓</span></a></div><span className={s.bridgeCross}>+</span></section>

    <section id="expertise" data-chapter data-surface="dark" className={`${s.process} ${s.grid}`} aria-labelledby="process-title">
      <div className={s.sectionTop}><span>03 / THE WAY WE WORK</span><span>FROM SITE TO BUILD</span></div>
      <div className={s.processLayout}>
        <div className={s.processSticky}><h2 id="process-title">One practice.<br /><span>All the way.</span></h2><p>A conversation between the place,<br />the drawing and the people who make it.</p>
          <div className={s.processVisual}>{steps.map((item, index) => <img key={item.title} src={item.image} alt={item.alt} width="800" height="600" loading="lazy" aria-hidden={step !== index} className={step === index ? s.currentImage : ''} />)}<svg viewBox="0 0 280 260" fill="none" aria-hidden="true"><path d={steps[step].drawing} /><path className={s.drawingGuide} d="M0 130H280M140 0V260" /></svg></div>
          <span className={s.processCounter}>0{step + 1} / 04 <span>{steps[step].label}</span></span>
        </div>
        <div className={s.steps}>{steps.map((item, index) => <article id={`step-${index + 1}`} key={item.title} data-step={index} className={`${s.step} ${step === index ? s.activeStep : ''}`}><div className={s.stepTop}><span>0{index + 1}</span><span>{item.label}</span><span>+</span></div><h3>{item.title}</h3><p>{item.copy}</p><figure className={s.stepMobileImage}><img src={item.image} alt={item.alt} width="800" height="600" loading="lazy" /></figure><span className={s.stepEnd}>SAMA / PROCESS NOTES</span></article>)}</div>
      </div>
      <div className={s.processEnd}><span className={s.eyebrow}>THOUGHT THROUGH. FOLLOWED THROUGH.</span><a href="#contact" className={s.textLink}>Let’s make something that belongs <span>↗</span></a></div>
    </section>

    <section id="people" data-chapter data-surface="light" className={`${s.people} ${s.grid}`}>
      <div className={s.sectionTop}><span>04 / PEOPLE & PRACTICE</span><span>NEW DELHI / WORKING TOGETHER</span></div>
      <h2 data-reveal>Two perspectives.<br /><span>Common ground.</span></h2>
      <div className={s.founders}>
        <article data-reveal><img src="/studio/maitrayee.jpg" alt="Maitrayee Takale, co-founder of SAMA studio" width="345" height="338" loading="lazy" /><div><span className={s.eyebrow}>CO-FOUNDER</span><h3>Maitrayee</h3><p>Maitrayee worked on the restoration of a haveli and on craft detailing for Parliament.</p></div></article>
        <article data-reveal><img src="/studio/sid.jpg" alt="Siddharth Arora, co-founder of SAMA studio" width="343" height="419" loading="lazy" /><div><span className={s.eyebrow}>CO-FOUNDER</span><h3>Sid</h3><p>Sid spent years working on museums and public art, including a museum in Doha and the arrival sculpture at Noida airport.</p></div></article>
      </div>
    </section>
    <footer id="contact" data-chapter data-surface="dark" className={`${s.footer} ${s.grid}`}>
      <div className={s.sectionTop}><span>05 / SOMETHING IN MIND?</span><a href="#introduction">BACK TO TOP ↑</a></div>
      <a className={s.contactTitle} href="mailto:hello@sa-ma.in">Let’s find<br /><span>its place.</span><b>↗</b></a>
      <div className={s.contactDetails}><p>Architecture & interiors.<br />Considered together.</p><address><a href="mailto:hello@sa-ma.in">hello@sa-ma.in</a><a href="tel:+919013783640">+91 90137 83640</a><span>New Delhi, India</span></address></div>
      <div className={s.footerBottom}><span>© 2026 SAMA STUDIO</span><span>DESIGNED TO BELONG.</span><span>SPACES FOR THE YEARS AHEAD.</span></div>
    </footer>

    <nav className={`${s.index} ${dark ? s.indexDark : ''}`} aria-label="Section index" onKeyDown={moveWithinControls}>{chapters.map(([id, label], index) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}><span>0{index + 1}</span> {label}</a>)}</nav>
    <dialog ref={dialog} className={s.projectDialog} aria-labelledby="editorial-project-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}><div className={s.dialogHeader}><span className={s.eyebrow}>SAMA / SELECTED WORK / 0{selected + 1}</span><button onClick={() => dialog.current?.close()} aria-label="Close project preview">Close ×</button></div><img src={projects[selected].image} alt={projects[selected].alt} width="1200" height="800" /><div className={s.dialogCaption}><h2 id="editorial-project-title">{projects[selected].name}</h2><p>{projects[selected].description}</p></div></dialog>
  </main>;
}
