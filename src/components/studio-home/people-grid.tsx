import { phase, mix } from './scroll-story';
import s from './people-grid.module.css';

// One drawing spans Expertise, People and Contact. Its rails never move or multiply.
export default function PeopleGrid({ scroll }: { scroll: number }) {
  if (scroll < 970) return null;
  const enter = phase(scroll, 970, 95);
  const people = phase(scroll, 1515, 70) * (1 - phase(scroll, 1800, 100));
  return <div className={s.grid} aria-hidden="true" style={{ opacity: enter * mix(.065, .15, people) }}>
    {[20,40,60,80].map(x => <i key={x} className={s.column} style={{ left: `${x}%` }} />)}
    {[100/3,200/3].map(y => <i key={y} className={s.row} style={{ top: `${y}%` }} />)}
  </div>;
}
