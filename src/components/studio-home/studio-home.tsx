'use client';

import FacadeIntroduction, { facadeImage } from './facade-introduction';
import Philosophy from './philosophy';
import Expertise from './editorial-expertise';
import Founders from './editorial-founders';
import { editorialFoundersHandoff } from './founders-scene';
import ExpertiseFoundersGrid from './expertise-founders-grid';
import StudioEnding from './studio-ending';
import ProjectShowcase from './editorial-projects';
import { expertiseHandoff } from './project-frame';
import StudioNavigation from './studio-navigation';
import StudioMenu from './studio-menu';
import { useScrollStory } from './scroll-story';
import { useEntrance } from './use-entrance';
import StudioPreloader from './studio-preloader';
import s from './studio-home.module.css';
import layout from './post-projects.module.css';

const within = (value: number, start: number, end: number) => Math.max(start, Math.min(end, value));

export default function StudioHome() {
  const { story, scroll, goTo, viewport } = useScrollStory(true);
  const entrance = useEntrance(3900, facadeImage);
  return <main ref={story} className={`${s.story} ${s.facadeStory}`} style={{ height: '2190svh' }} id="introduction" data-entrance={entrance} data-preloader="editorial">
    <a href="#philosophy" className={s.skip} onClick={event => { event.preventDefault(); goTo('philosophy'); }}>Skip to philosophy</a>
    <div className={s.stage} data-story-stage>
            <div className={`${s.board} ${layout.chapterLayout}`} data-facade="true">
        <FacadeIntroduction scroll={within(scroll, 0, 270)} viewport={viewport} />
        <Philosophy scroll={within(scroll, 150, 270)} facade />
        <ProjectShowcase scroll={within(scroll, 235, expertiseHandoff)} goTo={goTo} />
        <Expertise scroll={within(scroll, 0, editorialFoundersHandoff.photoClear)} />
        <Founders scroll={within(scroll, 1480, 1885)} />
        {scroll >= expertiseHandoff && <ExpertiseFoundersGrid scroll={Math.min(scroll, expertiseHandoff + 40)} />}
        <StudioEnding scroll={within(scroll, 1800, 2260)} goTo={goTo} />
        <StudioNavigation facade scroll={within(scroll, 0, 2060)} goTo={goTo} light={scroll >= 680 && scroll < 812.5} />
        <StudioMenu goTo={goTo} />
        <StudioPreloader entrance={entrance} />
      </div>
    </div>
    <div id="philosophy" className={s.philosophyAnchor} />
    <div id="projects" className={s.projectsAnchor} />
    <div id="expertise" className={s.expertiseAnchor} />
    <div id="people" className={s.foundersAnchor} />
    <div id="contact" className={s.contactAnchor} style={{ top: '1850svh' }} />
  </main>;
}
