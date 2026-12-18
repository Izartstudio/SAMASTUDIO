'use client';

import type { CSSProperties } from 'react';
import { projectFrame, projectPhase } from './project-frame';
import ArchitecturalGrid from './architectural-grid';
import Introduction from './introduction';
import Philosophy from './philosophy';
import Projects from './projects';
import Expertise from './expertise';
import Founders from './founders';
import Contact from './contact';
import StudioFooter from './studio-footer';
import { footerScene } from './footer-scene';
import ProjectShowcase from './project-showcase';
import StudioNavigation from './studio-navigation';
import { phase, useScrollStory } from './scroll-story';
import { useEntrance } from './use-entrance';
import StudioLoader from './studio-loader';
import s from './studio-home.module.css';

const within = (value: number, start: number, end: number) => Math.max(start, Math.min(end, value));

export default function StudioHome() {
  const { story, scroll, goTo, viewport } = useScrollStory();
  const entrance = useEntrance();
  const projectProgress = projectFrame(scroll).progress;
  const showcaseExpansion = projectPhase(scroll, 362, 58);
  const gridScroll = scroll >= 1070 && scroll < 1480 ? 1070 : scroll >= 1745 && scroll < 1800 ? 1745 : scroll;
  const cue = phase(scroll, 5, 30);
  const footer = footerScene(scroll);
  return <main ref={story} className={s.story} id="introduction" data-entrance={entrance}>
    <a href="#philosophy" className={s.skip} onClick={event => { event.preventDefault(); goTo('philosophy'); }}>Skip to philosophy</a>
    <div className={s.stage} data-story-stage>
      <div className={s.storyScene} inert={footer.progress >= .98} style={{ transform: `translate3d(0,${footer.sceneShift}px,0)` }}>
      <div className={s.board} style={{
        '--mobile-grid-middle': `${50 + 32 * projectProgress}%`,
        '--mobile-grid-right': `${82 + 11 * projectProgress}%`,
        '--mobile-grid-top': `${27 + 2 * projectProgress}%`,
        '--showcase-expansion': showcaseExpansion,
      } as CSSProperties}>
        <ArchitecturalGrid scroll={within(gridScroll, 0, 2060)} viewport={viewport} />
        <Introduction scroll={within(scroll, 0, 270)} />
        <Philosophy scroll={within(scroll, 150, 270)} />
        <ProjectShowcase scroll={within(scroll, 245, 1040)} />
        <Projects scroll={within(scroll, 245, 378)} goTo={goTo} />
        <Expertise scroll={within(scroll, 940, 1565)} />
        <Founders scroll={within(scroll, 1480, 1885)} />
        <Contact scroll={within(scroll, 1800, 2060)} />
        <div className={s.cue} aria-hidden="true">
          <span className={s.explore} style={{ opacity: 1 - cue }}>scroll to explore<svg width="12" height="7" viewBox="0 0 12 7" fill="none"><path d="m1 1 5 5 5-5" stroke="currentColor" /></svg></span>
          <span className={s.keepScrolling} style={{ opacity: Math.max(cue * (1 - phase(scroll, 350, 35)), phase(scroll, 900, 40)) * (1 - phase(scroll, 1850, 60)) }}>keep scrolling<i><b /><b /></i></span>
        </div>
        <StudioNavigation scroll={within(scroll, 0, 2060)} goTo={goTo} numbered />
        <StudioLoader />
      </div>
      </div>
      <StudioFooter scroll={within(scroll, 2120, 2260)} goTo={goTo} />
    </div>
    <div id="philosophy" className={s.philosophyAnchor} />
    <div id="projects" className={s.projectsAnchor} />
    <div id="expertise" className={s.expertiseAnchor} />
    <div id="people" className={s.foundersAnchor} />
    <div id="contact" className={s.contactAnchor} />
  </main>;
}
