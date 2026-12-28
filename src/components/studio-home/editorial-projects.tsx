/* eslint-disable @next/next/no-img-element */
import { memo, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { projectStudies } from './showcase-scene';
import { expertiseHandoff } from './project-frame';
import type { Destination } from './scroll-story';
import layout from './selected-projects.module.css';
import { phase } from './scroll-story';
import s from './editorial-sections.module.css';

// One pinned frame carries the photograph and negative space between projects.
const photographs = [
  { ...projectStudies[0], image: '/studio/earthy-bedroom.webp', alt: 'An ochre bedroom framed by timber screens' },
  ...projectStudies.slice(1),
];

const changeovers = [490, 635, 780];
const changeoverDurations = [65, 90, 65];
const projectTravel = (scroll: number) => changeovers.reduce((value, start, index) => value + phase(scroll, start, changeoverDurations[index]), 0);

function EditorialProjects({ scroll, goTo }: { scroll: number; goTo: (destination: Destination) => void }) {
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
  const arrival = phase(scroll, 235, 65);
  const paperEntry = phase(scroll, changeovers[0], changeoverDurations[0]);
  const paperShift = phase(scroll, changeovers[1], changeoverDurations[1]);
  const paperExpand = phase(scroll, changeovers[2], changeoverDurations[2]);
  const exit = phase(scroll, 935, expertiseHandoff - 935);
  const captionExit = phase(scroll, 935, (expertiseHandoff - 935) * .38);
  const cut = phase(scroll, 875, 45);
  const overviewVisible = scroll >= 235 && expansion < 1;
  const visible = scroll >= 362 && exit < 1;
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
  return <>
    <section className={`${s.viewport} ${layout.overview}`} aria-label="Projects" hidden={!overviewVisible} inert={!overviewVisible || arrival === 0 || expansion > 0} style={{ '--overview-rise': arrival, opacity: 1 - expansion } as CSSProperties}>
      <div className={layout.overviewGrid} aria-hidden="true" />
      <p className={layout.overviewLabel}>Projects</p>
      <img className={layout.overviewPhoto} src="/studio/projects-overview.webp" alt="A timber chair beside a curtained bedroom window" width="376" height="394" />
      <img className={layout.overviewBedroom} src={photographs[0].image} alt={photographs[0].alt} width="360" height="394" />
      <h2>selected spaces,<br /> shaped by their site.</h2>
      <p className={layout.overviewCopy}>every project starts with where it stands: its light, its climate and the way people live there. the design follows from that.</p>
      <button type="button" className={layout.overviewLink} onClick={() => goTo('showcase')}>view selected work <span className="sama-arrow" aria-hidden="true" /></button>
    </section>
    <section className={`${s.viewport} ${layout.showcase}`} aria-label="Selected projects" hidden={!visible} inert={!visible || exit > .5} style={{
      '--expand': expansion,
      '--cut': cut,
      '--paper-cover': exit,
      '--paper-entry': paperEntry,
      '--paper-shift': paperShift,
      '--paper-expand': paperExpand,
    } as CSSProperties}>
      <button ref={sourceFrame} type="button" className={layout.photographs} aria-label={`Explore ${photographs[current].name}`} onClick={() => open(current)}>
        {photographs.map((project, index) => <img key={project.name} src={project.image} alt="" width="1200" height="800" style={{
          transform: `translate3d(${(index - travel) * 100}%,0,0)`,
          visibility: Math.abs(index - travel) <= 1 ? 'visible' : 'hidden',
        }} />)}
      </button>
      <div className={layout.projectPaper} aria-hidden="true" />
      {photographs.map((project, index) => {
        const distance = Math.abs(travel - index);
        const arrival = phase(expansion, .65, .35);
        const captionOpacity = (1 - phase(distance, 0, .42)) * arrival * (1 - captionExit);
        return <article key={project.name} className={layout.spread} data-project={index} aria-label={project.name} aria-hidden={captionOpacity === 0} inert={captionOpacity === 0}>
          <div className={layout.projectGrid} aria-hidden="true" style={{ opacity: Math.max(0, 1 - distance) * arrival * (1 - exit) }} />
          <div className={layout.caption} style={{ opacity: captionOpacity, visibility: captionOpacity === 0 ? 'hidden' : undefined }}>
            <p className={layout.projectCount}>0{index + 1}/04</p>
            {index < 3 && <p className={layout.projectLabel}>Interiors</p>}
            <h2 className={layout.projectHeading}><button type="button" onClick={() => open(index)}>{project.name}<span className="sama-arrow" aria-hidden="true" /></button></h2>
            <p className={layout.projectDescription}>{project.description}</p>
          </div>
        </article>;
      })}
    </section>
    <dialog ref={dialog} className={s.preview} aria-labelledby="showcase-preview-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className={s.previewTop}><p className={s.mono}>SELECTED WORK / 0{selected + 1}</p><button type="button" aria-label="Close project preview" onClick={close}>Close ×</button></div>
      <div ref={imageFrame} className={s.previewImage}>{photographs.map((project, index) => <img key={project.name} src={project.image} alt={index === selected ? project.alt : ''} aria-hidden={index !== selected} width="1200" height="800" style={{ transform: `translate3d(${(index - selected) * 100}%,0,0)` }} />)}</div>
      <div className={s.previewCaption}><h2 id="showcase-preview-title">{photographs[selected].name}</h2><p>{photographs[selected].description}</p></div>
    </dialog>
  </>;
}

export default memo(EditorialProjects);
