/* eslint-disable @next/next/no-img-element */
import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectOpeningLink, WorkArrival } from '@/components/project-story/project-opening';
import { getProjects, getSiteSettings } from '@/sanity/content';
import s from './projects.module.css';
import WorkFrame from './work-frame';

export const metadata: Metadata = { title: 'Work | SAMA studio' };

export default function ProjectsPage() {
  return <WorkFrame><main id="site-content" tabIndex={-1} className={s.main}>
    <Suspense fallback={<p className={s.intro} role="status">Loading work…</p>}>
      <ProjectsContent />
    </Suspense>
  </main></WorkFrame>;
}

async function ProjectsContent() {
  const [projects, settings] = await Promise.all([getProjects(), getSiteSettings()]);
  return <>
    <WorkArrival />
    <header className={s.intro}>
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Work</span></nav>
      <h1>{settings.workHeading}</h1>
    </header>
    {projects.length === 0 ? <p className={s.empty}>No projects are currently listed.</p> :
      <ul className={s.grid}>
        {projects.map(({ slug, title, image, hotspot }, index) => (
          <li key={slug}>
            <ProjectOpeningLink className={s.card} href={`/projects/${slug}`}>
              <span className={s.cover}>
                <img src={image.startsWith('/') ? image : `${image}?auto=format&w=1440`} alt="" width="675" height="479"
                  loading={index < 2 ? 'eager' : 'lazy'}
                  style={hotspot ? { objectPosition: `${hotspot.x * 100}% ${hotspot.y * 100}%` } : undefined} />
              </span>
              <span className={s.caption}><span>{title}</span><span className="sama-arrow" aria-hidden="true" /></span>
            </ProjectOpeningLink>
          </li>
        ))}
      </ul>}
  </>;
}
