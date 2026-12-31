'use client';

import FacadeIntroduction from './facade-introduction';
import Philosophy from './philosophy';
import Expertise from './editorial-expertise';
import Founders from './editorial-founders';
import { editorialFoundersHandoff } from './founders-scene';
import type { CSSProperties } from 'react';
import LandingGrid, { overviewBottom } from './landing-grid';
import StudioEnding from './studio-ending';
import ProjectShowcase from './editorial-projects';
import { footerTiming } from './footer-scene';
import { expertiseHandoff } from './project-frame';
import StudioNavigation from './studio-navigation';
import StudioMenu from './studio-menu';
import { destinations, useScrollStory } from './scroll-story';
import s from './studio-home.module.css';
import layout from './post-projects.module.css';

const within = (value: number, start: number, end: number) => Math.max(start, Math.min(end, value));

const keyboardStops = [
  destinations.introduction, 35, destinations.philosophy,
  destinations.projects, destinations.showcase, 555, 725, 845,
  destinations.expertise, 1180, 1290, 1400,
  destinations.people, destinations.contact, footerTiming.complete,
] as const;

export default function StudioHome({ projectLinks = {} }: { projectLinks?: Record<string, string> }) {
  const { story, scroll, goTo, viewport } = useScrollStory(true, keyboardStops);
  return <main ref={story} className={`${s.story} ${s.facadeStory}`} style={{ height: '2190svh' }} id="introduction">
    <a href="#philosophy" className={s.skip} onClick={event => { event.preventDefault(); goTo('philosophy'); }}>Skip to philosophy</a>
    <div id="site-content" tabIndex={-1} className={s.stage} data-story-stage>
      <div className={`${s.board} ${layout.chapterLayout}`} data-facade="true" style={{
        '--overview-bottom-desktop': `${overviewBottom[0]}%`,
        '--overview-bottom-tablet': `${overviewBottom[1]}%`,
        '--overview-bottom-mobile': `${overviewBottom[2]}%`,
      } as CSSProperties} data-quiet-menu={scroll >= editorialFoundersHandoff.photoClear}>
        <FacadeIntroduction scroll={within(scroll, 0, 270)} viewport={viewport} />
        <Philosophy scroll={within(scroll, 150, 300)} facade viewportTop={viewport.top} />
        <ProjectShowcase scroll={within(scroll, 235, expertiseHandoff)} goTo={goTo} projectLinks={projectLinks} />
        <Expertise scroll={within(scroll, 0, editorialFoundersHandoff.photoClear)} />
        <Founders scroll={within(scroll, 1480, 1885)} />
        <LandingGrid scroll={scroll} viewport={viewport} />
        <StudioEnding scroll={within(scroll, 1800, 2260)} goTo={goTo} />
        <StudioNavigation facade scroll={within(scroll, 0, 2060)} goTo={goTo} light={scroll >= 680 && scroll < 812.5} />
        <StudioMenu goTo={goTo} />
      </div>
    </div>
    <div id="philosophy" className={s.philosophyAnchor} />
    <div id="projects" className={s.projectsAnchor} />
    <div id="expertise" className={s.expertiseAnchor} />
    <div id="people" className={s.foundersAnchor} />
    <div id="contact" className={s.contactAnchor} style={{ top: '1850svh' }} />
  </main>;
}
