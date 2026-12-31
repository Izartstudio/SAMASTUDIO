/* eslint-disable @next/next/no-img-element */
import { ProjectOpeningLink } from '@/components/project-story/project-opening';
import { memo, type CSSProperties } from 'react';
import { projectStudies } from './showcase-scene';
import { expertiseHandoff } from './project-frame';
import type { Destination } from './scroll-story';
import layout from './selected-projects.module.css';
import { phase } from './scroll-story';
import { overviewSweep } from './landing-grid';
import s from './editorial-sections.module.css';

// One pinned frame carries the photograph and negative space between projects.
const photographs = [
  { ...projectStudies[0], image: '/studio/earthy-bedroom.webp', alt: 'An ochre bedroom framed by timber screens' },
  ...projectStudies.slice(1),
];

const changeovers = [490, 635, 780];
const changeoverDurations = [65, 90, 65];
const projectTravel = (scroll: number) => changeovers.reduce((value, start, index) => value + phase(scroll, start, changeoverDurations[index]), 0);

function EditorialProjects({ scroll, goTo, projectLinks }: { scroll: number; goTo: (destination: Destination) => void; projectLinks: Record<string, string> }) {
  const expansion = phase(scroll, 362, 58);
  const travel = projectTravel(scroll);
  const current = Math.round(travel);
  const arrival = overviewSweep(scroll);
  const paperEntry = phase(scroll, changeovers[0], changeoverDurations[0]);
  const paperShift = phase(scroll, changeovers[1], changeoverDurations[1]);
  const paperExpand = phase(scroll, changeovers[2], changeoverDurations[2]);
  const exit = phase(scroll, 935, expertiseHandoff - 935);
  const captionExit = phase(scroll, 935, (expertiseHandoff - 935) * .38);
  const cut = phase(scroll, 875, 45);
  const overviewVisible = arrival > 0 && expansion < 1;
  const visible = scroll >= 362 && exit < 1;
  return <>
    <section className={`${s.viewport} ${layout.overview}`} aria-label="Projects" hidden={!overviewVisible} inert={!overviewVisible || arrival === 0 || expansion > 0} style={{ '--overview-rise': arrival, opacity: 1 - expansion } as CSSProperties}>
      <p className={layout.overviewLabel}>Projects</p>
      <img className={layout.overviewPhoto} src="/studio/projects-overview.webp" alt="A timber chair beside a curtained bedroom window" width="376" height="394" />
      <div className={layout.overviewText}>
        <h2>selected spaces,<br /> shaped by their site.</h2>
        <p className={layout.overviewCopy}>every project starts with where it stands: its light, its climate and the way people live there. the design follows from that.</p>
      </div>
      <img className={layout.overviewBedroom} src={photographs[0].image} alt={photographs[0].alt} width="360" height="394" />
      <button type="button" className={layout.overviewLink} onClick={() => goTo('showcase')}>view selected work <span className="sama-arrow" aria-hidden="true" /></button>
    </section>
    <section className={`${s.viewport} ${layout.showcase}`} aria-label="Selected projects" hidden={!visible} inert={!visible || exit > .5} style={{
      '--expand': expansion,
      '--cut': cut,
      '--paper-cover': exit,
      '--paper-entry': paperEntry,
      '--shared-card': paperEntry * (1 - paperExpand),
      '--paper-shift': paperShift,
      '--paper-expand': paperExpand,
    } as CSSProperties}>
      <div className={layout.photographs}>
        {photographs.map((project, index) => <div key={project.name} className={layout.projectPhoto} aria-hidden={index !== current} style={{
          transform: `translate3d(${(index - travel) * 100}%,0,0)`,
          visibility: Math.abs(index - travel) <= 1 ? 'visible' : 'hidden',
        }}>
          <img src={project.image} alt={index === current ? project.alt : ''} width="1200" height="800" />
        </div>)}
      </div>
      <div className={layout.projectPaper} hidden={paperEntry === 0} aria-hidden="true" />
      {photographs.map((project, index) => {
        const distance = Math.abs(travel - index);
        const arrival = phase(expansion, .65, .35);
        const captionOpacity = (1 - phase(distance, 0, .42)) * arrival * (1 - captionExit);
        const slug = projectLinks[project.slug];
        return <article key={project.name} className={layout.spread} data-project={index} aria-label={project.name} aria-hidden={captionOpacity === 0} inert={captionOpacity === 0}>
          <div className={layout.caption} style={{ opacity: captionOpacity, visibility: captionOpacity === 0 ? 'hidden' : undefined }}>
            <p className={layout.projectCount}>0{index + 1}/04</p>
            {index < 3 && <p className={layout.projectLabel}>Interiors</p>}
            <h2 className={layout.projectHeading}>
              {slug ? <ProjectOpeningLink className={layout.projectLink} href={`/projects/${slug}`} showcase>
                {project.name}{'\u00a0'}<span className="sama-arrow" aria-hidden="true" />
              </ProjectOpeningLink> : project.name}
            </h2>
            <p className={layout.projectDescription}>{project.description}</p>
          </div>
        </article>;
      })}
    </section>
  </>;
}

export default memo(EditorialProjects);
