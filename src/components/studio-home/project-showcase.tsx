/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { projectPhase } from './project-frame';
import { projectStudies, showcaseScene } from './showcase-scene';
import { minimizedProject } from './project-exit';
import s from './studio-home.module.css';

function ProjectShowcase({ scroll }: { scroll: number }) {
  const scene = showcaseScene(scroll);
  const preview = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    // Warm the decoded image cache while the introduction is on screen so
    // arriving projects never trigger a first-use decode in the scroll loop.
    const decode = () => {
      for (const project of projectStudies) {
        const image = new window.Image();
        image.decoding = 'async';
        image.src = project.image;
        void image.decode().catch(() => {});
      }
    };
    if ('requestIdleCallback' in window) {
      const task = window.requestIdleCallback(decode, { timeout: 1000 });
      return () => window.cancelIdleCallback(task);
    }
    const task = setTimeout(decode, 100);
    return () => clearTimeout(task);
  }, []);
  const current = Math.round(scene.travel);
  const cardReveal = projectPhase(scroll, 394, 26);
  const reveal = projectPhase(scroll, 258, 47);
  const openProject = (index: number) => { setSelected(index); preview.current?.showModal(); };

  return <section className={s.showcase} aria-label="Selected projects" aria-hidden={scroll < 258 || scene.expertise.exit === 1} inert={scroll < 258 || scene.expertise.exit === 1}>
    {projectStudies.map((project, index) => {
      const image = scene.images[index];
      const plane = image.plane;
      const minimized = minimizedProject(scroll, image);
      const cardForm = index === 0 ? cardReveal : projectPhase(scene.travel, index - .9, .65);
      const contentReveal = index === 0 ? projectPhase(scroll, 408, 26) : projectPhase(scene.travel, index - .5, .5);
      const mobileX = (index - scene.travel) * 108;
      const imageStyle = {
        left: 0, top: 0, width: plane.width, height: plane.height,
        '--scene-x': `${plane.x}px`, '--scene-y': `${plane.y}px`,
        '--scene-scale': index === 3 ? minimized.scale : 1,
        '--mobile-scene-x': `${mobileX}vw`,
        '--expansion': scene.expansion,
        clipPath: index === 0 ? `inset(0 ${(1 - reveal) * 100}% ${(1 - reveal) * 100}% 0)` : undefined,
        visibility: image.visible ? 'visible' : 'hidden',
        transform: `translate3d(${plane.x}px,${plane.y}px,0) scale(${index === 3 ? minimized.scale : 1})`,
        transformOrigin: 'center',
      } as CSSProperties;
      return <article key={project.name} aria-label={project.name} className={s.projectScene} aria-hidden={scroll < 362 || index !== current} style={{
        display: image.visible ? undefined : 'none',
        transform: `translate3d(0,0,${plane.z}px)`,
        '--mobile-project-offset': `${[0, -6, 5, -3][index]}%`,
        '--mobile-project-width': `${[0, -7, -12, -4][index]}%`,
        '--mobile-card-offset': `${[0, 1, -4, -1][index]}%`,
      } as CSSProperties}>
        <div className={s.sceneImage} style={imageStyle}>
          <img src={project.image} alt={project.alt} width="1200" height="800" loading="eager" decoding="async" style={{
            transformOrigin: scene.expansion === 0 ? 'top left' : 'center',
            transform: `translate3d(${image.imageShift}%,${image.imageVerticalShift}px,0) scale(${image.imageScale + .18 * (1 - reveal)})`,
            filter: `brightness(${image.brightness})`,
          }} />
          <span className={s.sceneLighting} aria-hidden="true" style={{ opacity: image.edgeShade, background: 'linear-gradient(to left,#000,transparent 70%)' }} />
        </div>
        <div className={s.sceneCard} style={{
          left: 0, top: 0, width: plane.card.width, height: plane.card.height,
          '--card-exit-y': `${16 * scene.expertise.cardExit}px`,
          opacity: cardForm > 0 ? 1 - scene.expertise.cardExit : 0, '--mobile-scene-x': `${mobileX}vw`,
          '--card-form': cardForm,
          transform: `translate3d(${plane.card.x}px,${plane.card.y + 16 * scene.expertise.cardExit}px,0)`,
        } as CSSProperties} inert={contentReveal < 1 || index !== current || scene.expertise.cardExit > 0}>
          <svg className={s.cardDrawing} viewBox={`0 0 ${plane.card.width} ${plane.card.height}`} preserveAspectRatio="none" aria-hidden="true">
            <path d={`M.5 ${plane.card.height - .5} V.5 H${plane.card.width - .5} V${plane.card.height - .5} Z`} pathLength="1" fill="none" vectorEffect="non-scaling-stroke" style={{ strokeDasharray: 1, strokeDashoffset: 1 - cardForm }} />
          </svg>
          <div className={s.cardHeading} style={{ transform: `translate3d(${image.textShift}px,${(1 - contentReveal) * 16}px,0)`, opacity: image.textOpacity * contentReveal }}>
            <p className={s.projectNumber}><span>0{index + 1} /</span> 04</p>
            <h3>{project.name}</h3>
          </div>
          <div className={s.cardDetails} style={{ transform: `translate3d(${-image.textShift * .6}px,${(1 - contentReveal) * 24}px,0)`, opacity: image.textOpacity * contentReveal }}>
            <p>{project.description}</p>
            <button type="button" className={s.lineCta} onClick={() => openProject(index)}>VIEW WORK ++</button>
          </div>
        </div>
      </article>;
    })}
    <dialog ref={preview} className={s.projectPreview} aria-labelledby="project-preview-title" onClick={event => { if (event.target === event.currentTarget) preview.current?.close(); }}>
      <div className={s.previewHeader}><h3 id="project-preview-title">{projectStudies[selected].name}</h3><button type="button" className={s.lineCta} aria-label="Close project preview" onClick={() => preview.current?.close()}>Close ×</button></div>
      <img src={projectStudies[selected].image} alt={projectStudies[selected].alt} width="1200" height="800" />
    </dialog>
  </section>;
}

export default memo(ProjectShowcase);
