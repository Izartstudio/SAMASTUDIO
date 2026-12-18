/* eslint-disable @next/next/no-img-element */
import { memo, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import OriginalProjectShowcase from './project-showcase';
import { projectStudies } from './showcase-scene';
import { mix, phase } from './scroll-story';
import s from './editorial-sections.module.css';

// One pinned frame carries the photograph and negative space between projects.
const changeovers = [490, 635, 780];
const changeoverDurations = [65, 90, 65];
export const projectTravel = (scroll: number) => changeovers.reduce((value, start, index) => value + phase(scroll, start, changeoverDurations[index]), 0);

function EditorialProjects({ scroll }: { scroll: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sourceFrame = useRef<HTMLButtonElement>(null);
  const imageFrame = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | null>(null);
  const photoMotions = useRef<Animation[]>([]);
  const closing = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const [preview, setPreview] = useState<{ index: number; travel: number; origin: { left: number; top: number; width: number; height: number; clipPath: string } } | null>(null);
  const selected = preview?.index ?? 0;

  useLayoutEffect(() => {
    const overlay = dialog.current;
    const image = imageFrame.current;
    if (!preview || !overlay || !image) return;
    const html = document.documentElement;
    const pagePosition = { left: window.scrollX, top: window.scrollY };
    // Cancel any remaining native smooth scroll before opening the image.
    window.scrollTo({ ...pagePosition, behavior: 'instant' });
    const previousOverflow = html.style.overflow;
    const previousGutter = html.style.scrollbarGutter;
    html.style.scrollbarGutter = 'stable';
    html.style.overflow = 'hidden';
    closing.current = false;
    overlay.dataset.state = 'opening';
    overlay.showModal();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation = image.animate([
      { left: `${preview.origin.left}px`, top: `${preview.origin.top}px`, width: `${preview.origin.width}px`, height: `${preview.origin.height}px`, clipPath: preview.origin.clipPath },
      { left: '0px', top: '0px', width: `${overlay.clientWidth}px`, height: `${overlay.clientHeight}px`, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
    ], { duration: reduce ? 0 : 720, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
    motion.current = animation;
    photoMotions.current = [...image.querySelectorAll('img')].map((photo, index) => photo.animate([
      { transform: `translate3d(${(index - preview.travel) * 100}%,0,0)` },
      { transform: `translate3d(${(index - preview.index) * 100}%,0,0)` },
    ], { duration: reduce ? 0 : 720, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }));
    void animation.finished.then(() => { if (!closing.current) overlay.dataset.state = 'expanded'; }).catch(() => {});
    return () => {
      motion.current?.cancel();
      photoMotions.current.forEach(animation => animation.cancel());
      photoMotions.current = [];
      motion.current = null;
      overlay.close();
      html.style.overflow = previousOverflow;
      html.style.scrollbarGutter = previousGutter;
      opener.current?.focus({ preventScroll: true });
      window.scrollTo({ ...pagePosition, behavior: 'instant' });
    };
  }, [preview]);
  const expansion = phase(scroll, 362, 58);
  const travel = projectTravel(scroll);
  const current = Math.round(travel);
  const spreadStyle = (index: number): CSSProperties => {
    const incoming = index === 0 ? 1 : phase(scroll, changeovers[index - 1], changeoverDurations[index - 1]);
    const outgoing = index === 3 ? 0 : phase(scroll, changeovers[index], changeoverDurations[index]);
    return {
      zIndex: index,
      opacity: incoming * (1 - outgoing),
      visibility: incoming === 0 || outgoing === 1 ? 'hidden' : 'visible',
      '--content': (index === 0 ? phase(expansion, .8, .2) : phase(incoming, .45, .55)) * (1 - phase(outgoing, 0, .45)),
    } as CSSProperties;
  };
  // The second spread leaves the right half open. The third carries that
  // same open area downward into its caption cutout as the photograph grows.
  const frame = phase(travel, 0, 1) * (1 - phase(travel, 1, 1));
  const third = phase(travel, 1, 1);
  const paper = Math.round(mix(13, 245, frame));
  const openSpace = phase(travel, 0, 1);
  const closeSpace = phase(travel, 2, 1);
  const voidLeft = travel <= 1 ? mix(100, 52, openSpace) : mix(52, 100, closeSpace);
  const voidTop = mix(0, 57, third);
  const mobileVoidLeft = travel <= 1 ? mix(100, 70, openSpace) : mix(mix(70, 26, third), 100, closeSpace);
  const handoff = phase(scroll, 925, 45);
  const visible = scroll >= 362 && scroll < 980;
  const open = (index: number) => {
    const source = sourceFrame.current;
    if (!source || preview) return;
    const rect = source.getBoundingClientRect();
    opener.current = document.activeElement as HTMLElement | null;
    setPreview({ index, travel, origin: { left: rect.left, top: rect.top, width: rect.width, height: rect.height, clipPath: getComputedStyle(source).clipPath } });
  };
  const close = () => {
    const overlay = dialog.current;
    const image = imageFrame.current;
    if (!preview || !overlay || !image || closing.current) return;
    closing.current = true;
    overlay.dataset.state = 'closing';
    // Capture the current frame first so Escape also reverses a partial opening.
    const from = image.getBoundingClientRect();
    const fromClip = getComputedStyle(image).clipPath;
    const source = sourceFrame.current;
    const target = source?.getBoundingClientRect() ?? preview.origin;
    const targetClip = source ? getComputedStyle(source).clipPath : preview.origin.clipPath;
    const photos = [...image.querySelectorAll('img')];
    const photoPositions = photos.map(photo => getComputedStyle(photo).transform);
    const destinations = source?.querySelectorAll('img');
    motion.current?.cancel();
    photoMotions.current.forEach(animation => animation.cancel());
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation = image.animate([
      { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, clipPath: fromClip },
      { left: `${target.left}px`, top: `${target.top}px`, width: `${target.width}px`, height: `${target.height}px`, clipPath: targetClip },
    ], { duration: reduce ? 0 : 580, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
    motion.current = animation;
    photoMotions.current = photos.map((photo, index) => photo.animate([
      { transform: photoPositions[index] },
      { transform: destinations?.[index]?.style.transform ?? `translate3d(${(index - preview.index) * 100}%,0,0)` },
    ], { duration: reduce ? 0 : 580, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }));
    void animation.finished.then(() => setPreview(null)).catch(() => {});
  };
  const renderCaption = (index: number) => <div className={s.projectCaption}>
    <p className={s.mono}>0{index + 1} / 04 <span>{index === 3 ? 'ARCHITECTURE' : 'INTERIORS'}</span></p>
    <button type="button" onClick={() => open(index)}><h3>{projectStudies[index].name}</h3><span aria-hidden="true">↗</span></button>
    <p className={s.description}>{projectStudies[index].description}</p>
    <button type="button" className={s.viewWork} onClick={() => open(index)}>VIEW WORK ++</button>
  </div>;
  return <>
    {scroll >= 258 && scroll < 420 && <OriginalProjectShowcase scroll={Math.min(scroll, 362)} />}
    <section className={`${s.viewport} ${s.projectPortal}`} aria-label="Selected projects" aria-hidden={!visible} inert={!visible} style={{
      '--open': expansion,
      display: visible ? undefined : 'none',
      '--handoff': handoff,
      '--frame': frame,
      '--third': third,
      '--void-left': `${voidLeft}%`,
      '--void-top': `${voidTop}%`,
      '--mobile-void-left': `${mobileVoidLeft}%`,
      '--void-opacity': openSpace,
      '--project-surface': `rgb(${paper} ${paper} ${paper - Math.round(frame * 5)})`,
    } as CSSProperties}>
      <button ref={sourceFrame} type="button" className={s.sharedProjectFrame} aria-label={`Explore ${projectStudies[current].name}`} onClick={() => open(current)}>
        {projectStudies.map((project, index) => <img key={project.name} src={project.image} alt="" width="1200" height="800" style={{
          transform: `translate3d(${(index - travel) * 100}%,0,0)`,
          visibility: Math.abs(index - travel) <= 1 ? 'visible' : 'hidden',
        }} />)}
        <span className={s.frameHoverCue}>EXPLORE WORK <span aria-hidden="true">↗</span></span>
      </button>
      <div className={s.sharedProjectVoid} aria-hidden="true" />
      <div className={s.projectFlow}>
        <article className={`${s.spread} ${s.fullBleed} ${s.earthy}`} aria-label={`Earthy extent — ${projectStudies[0].alt}`} aria-hidden={current !== 0} inert={current !== 0} style={spreadStyle(0)}>
          <div className={s.photoShade} />
          <div className={s.photoGrid} aria-hidden="true"><i /><i /><i /></div>
          <p className={`${s.mono} ${s.spreadLabel}`}>SELECTED SPACES / 01—04</p>
          {renderCaption(0)}
          <p className={s.edgeNote}>ochre / timber / light</p>
        </article>
        <article className={`${s.spread} ${s.paperSpread}`} aria-label={`Twin homes — ${projectStudies[1].alt}`} aria-hidden={current !== 1} inert={current !== 1} style={spreadStyle(1)}>
          <div className={s.paperGrid} aria-hidden="true"><i /><i /><i /></div>
          <p className={`${s.mono} ${s.spreadLabel}`}>02 / THE SPACES IN BETWEEN</p>
          <h2 className={s.editorialTitle}>room for<br /><span>the rituals.</span></h2>

          {renderCaption(1)}
          <span className={s.surveyCross} aria-hidden="true">+</span>
        </article>
        <article className={`${s.spread} ${s.fullBleed} ${s.ruya}`} aria-label={`House of ruya — ${projectStudies[2].alt}`} aria-hidden={current !== 2} inert={current !== 2} style={spreadStyle(2)}>
          <div className={s.photoShade} />
          <p className={`${s.mono} ${s.spreadLabel}`}>03 / A STUDY IN LIGHT</p>
          <h2 className={s.ruyaTitle}>a little room<br />for light.</h2>
          <div className={s.ruyaNotch}>{renderCaption(2)}</div>
          <div className={s.ruyaRule} aria-hidden="true" />
        </article>
        <article className={`${s.spread} ${s.fullBleed} ${s.kashi}`} aria-label={`Kashi nivas — ${projectStudies[3].alt}`} aria-hidden={current !== 3} inert={current !== 3} style={spreadStyle(3)}>
          <div className={s.photoShade} />
          <div className={s.photoGrid} aria-hidden="true"><i /><i /><i /></div>
          <div className={s.kashiContent} style={{ opacity: 1 - handoff, transform: `translateY(${-handoff * 24}px)` }}><p className={`${s.mono} ${s.spreadLabel}`}>04 / FROM PLACE TO PRACTICE</p>{renderCaption(3)}<p className={s.nextChapter}>behind every space,<br /><span>a way of making.</span><b aria-hidden="true">↓</b></p></div>
        </article>
      </div>
      <div className={`${s.projectIndex} ${current === 1 ? s.projectIndexLight : ''}`} aria-label={`Project ${current + 1} of 4`}>
        <span className={s.numberWindow}><span className={s.numberRoll} style={{ transform: `translate3d(0,${-travel * 16}px,0)` }}>{projectStudies.map((project, index) => <span key={project.name}>0{index + 1}</span>)}</span></span><span>/ 04</span>
      </div>
    </section>
    <dialog ref={dialog} className={s.preview} aria-labelledby="showcase-preview-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className={s.previewTop}><p className={s.mono}>SELECTED WORK / 0{selected + 1}</p><button type="button" aria-label="Close project preview" onClick={close}>Close ×</button></div>
      <div ref={imageFrame} className={s.previewImage}>{projectStudies.map((project, index) => <img key={project.name} src={project.image} alt={index === selected ? project.alt : ''} aria-hidden={index !== selected} width="1200" height="800" style={{ transform: `translate3d(${(index - selected) * 100}%,0,0)` }} />)}</div>
      <div className={s.previewCaption}><h2 id="showcase-preview-title">{projectStudies[selected].name}</h2><p>{projectStudies[selected].description}</p></div>
    </dialog>
  </>;
}

export default memo(EditorialProjects);
