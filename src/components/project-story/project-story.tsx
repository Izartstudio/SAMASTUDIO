/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from 'react';
import StudioMenu from '@/components/studio-home/studio-menu';
import type { Project } from '@/sanity/content';
import type { StoryImage, StoryRoom, StorySection } from '@/sanity/project-story';
import { ProjectArrival, ProjectCloseLink, ProjectOpeningLink } from './project-opening';
import s from './project-story.module.css';

function Photo({ image, eager = false }: { image: StoryImage; eager?: boolean }) {
  return <img
    src={image.url.startsWith('/') ? image.url : `${image.url}?auto=format&w=2000`}
    alt={image.alt}
    loading={eager ? 'eager' : 'lazy'}
    style={image.hotspot ? { objectPosition: `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%` } : undefined}
  />;
}

function RoomCopy({ room }: { room: StoryRoom }) {
  return <div className={s.roomCopy}>
    <h2>{room.title}</h2>
    {(room.label || room.description) && <div className={s.roomDetails}>
      {room.label && <p className={s.label}>{room.label}</p>}
      {room.description && <p>{room.description}</p>}
    </div>}
  </div>;
}

function Transition({ before, after }: { before: StoryRoom; after: StoryRoom }) {
  return <section className={s.sequence} aria-label="Room transition">
    <div className={s.stage}>
      <article className={`${s.room} ${s.before}`}>
        <RoomCopy room={before} />
        <div className={s.roomPhoto}><Photo image={before.image} /></div>
      </article>
      <article className={`${s.room} ${s.after}`}>
        <RoomCopy room={after} />
        <div className={s.roomPhoto}><Photo image={after.image} /></div>
      </article>
      <div className={s.wipeGuide} aria-hidden="true"><span /></div>
    </div>
  </section>;
}

function StoryBlock({ section }: { section: StorySection }) {
  return <section className={s.block} data-layout={section.layout} data-paired={Boolean(section.secondaryImage)}>
    <div className={s.primaryPhoto}><Photo image={section.image} /></div>
    <RoomCopy room={section} />
    {section.layout !== 'full' && section.secondaryImage &&
      <div className={s.secondaryPhoto}><Photo image={section.secondaryImage} /></div>}
  </section>;
}

function projectHero(project: Project): StoryImage {
  return project.heroImage ?? { url: project.image, alt: project.alt, hotspot: project.hotspot };
}

function count(value: number) {
  return String(value).padStart(2, '0');
}

function NextProject({ next, total }: { next: { project: Project; index: number }; total: number }) {
  const { project, index } = next;
  return <section className={s.next} aria-label="Next project">
    <div className={s.nextPhoto}><Photo image={{ ...projectHero(project), alt: '' }} /></div>
    <div className={s.nextPanel}>
      <p className={s.nextMeta}><span>Next project</span><span>{count(index)}/{count(total)}</span></p>
      <ProjectOpeningLink href={`/projects/${project.slug}`} className={s.nextCard}>
        {project.category && <span className={s.label}>{project.category}</span>}
        <div className={s.nextCopy}>
          {project.description && <p>{project.description}</p>}
          <h2><span>{project.title}</span><span aria-hidden="true" className="sama-arrow" /></h2>
        </div>
      </ProjectOpeningLink>
    </div>
  </section>;
}

export default function ProjectStory({ project, index, total, next }: {
  project: Project;
  index: number;
  total: number;
  next?: { project: Project; index: number };
}) {
  const facts = [['Type', project.category], ['Location', project.location], ['Year', project.year]].filter(([, value]) => value);

  return <div className={s.story}>
    <ProjectCloseLink />
    <div className={s.hero}>
      <ProjectArrival slug={project.slug} />
      <div className={s.menu}><StudioMenu /></div>
      <div className={s.heroPhoto} data-project-hero-photo><Photo image={projectHero(project)} eager /></div>
      <p className={s.heroIndex} aria-label={`Project ${index} of ${total}`}>{count(index)}/{count(total)}</p>
      <div className={s.heroCopy}>
        {project.category && <p className={s.label}>{project.category}</p>}
        {project.description && <p>{project.description}</p>}
      </div>
      <h1 style={{ '--hero-title-units': project.title.length * .5 } as CSSProperties}>{project.title}</h1>
    </div>
    {(facts.length > 0 || project.introduction) && <section className={s.introduction} aria-label="Project overview">
      {facts.length > 0 && <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      {project.introduction && <p>{project.introduction}</p>}
    </section>}
    {(project.transition || project.sections?.length || next) ? <div className={s.night}>
      {project.transition && <Transition {...project.transition} />}
      {project.sections?.length ? <div className={s.sections}>
        {project.sections.map(section => <StoryBlock key={section._key} section={section} />)}
      </div> : null}
      {next && <NextProject next={next} total={total} />}
    </div> : null}
  </div>;
}
