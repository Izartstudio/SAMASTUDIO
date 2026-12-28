import { memo } from 'react';
import { expertiseHandoff } from './project-frame';
import { phase } from './scroll-story';
import s from './editorial-sections.module.css';
import layout from './post-projects.module.css';

function ExpertiseFoundersGrid({ scroll, className = '' }: { scroll: number; className?: string }) {
  const arrival = phase(scroll, expertiseHandoff, 40);
  return <div className={`${s.viewport} ${layout.chapterGrid} ${className}`} aria-hidden="true" style={{
    opacity: arrival,
  }} />;
}

export default memo(ExpertiseFoundersGrid);
