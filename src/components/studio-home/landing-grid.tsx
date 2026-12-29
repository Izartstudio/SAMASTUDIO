import { memo, type CSSProperties } from 'react';
import { editorialFoundersHandoff } from './founders-scene';
import { landingFooterMotion } from './footer-scene';
import { expertiseHandoff } from './project-frame';
import { mix, phase } from './scroll-story';
import s from './editorial-sections.module.css';
import layout from './post-projects.module.css';

type Frame = { columns: number[]; rows: number[]; railEnd?: number };
type Frames = readonly [Frame, Frame, Frame];

export const overviewBottom = [78.89, 79, 88] as const;

const overview: Frames = [
  { columns: [25, 51.18, 66.46, 75], rows: [21.78, overviewBottom[0], 65.56, 100] },
  { columns: [7, 50, 93, 100], rows: [25, overviewBottom[1], 51, 100] },
  { columns: [7, 50, 93, 100], rows: [21, overviewBottom[2], 39, 61] },
];
const firstProject: Frames = [
  { columns: [25, 50, 71.6, 100], rows: [25.11, 74.78, 50, 100] },
  { columns: [7, 22, 56, 94], rows: [27, 79, 58, 100] },
  { columns: [7, 25, 54, 93], rows: [27, 79, 61, 100] },
];
const twinHomes: Frames = [
  { columns: [25.07, 50, 71.6, 100], rows: [24.89, 74.78, 50, 100] },
  { columns: [25, 50, 71.6, 100], rows: [24.89, 74.78, 50, 100] },
  { columns: [25, 50, 100, 100], rows: [14.1, 93.6, 44.8, 100] },
];
const ruya: Frames = [
  { columns: [21.8, 50, 71.6, 100], rows: [25.11, 74.78, 50.33, 100] },
  twinHomes[1],
  twinHomes[2],
];
const finalProject: Frames = [
  { columns: [26.46, 56.1, 81, 90.55], rows: [21.11, 79, 50, 100] },
  firstProject[1],
  firstProject[2],
];
const expertise: Frames = [
  { columns: [26.46, 56.1, 64.4, 78.54], rows: [14.67, 78.8, 47, 100] },
  { columns: [6, 34, 62, 94], rows: [24, 79, 52, 100] },
  { columns: [5, 50, 55, 95], rows: [21.11, 79, 50, 100] },
];
const founders: Frames = [
  { columns: [31.32, 56.39, 61.53, 86.11], rows: [19.56, 80.44, 50, 100] },
  expertise[1],
  expertise[2],
];
const prefooter: Frames = [
  { columns: [28.33, 47.78, 65.07, 82.64], rows: [19.56, 80.44, 49.67, 110] },
  { columns: [28.33, 47.78, 65.07, 82.64], rows: [19.56, 80.44, 49.67, 110] },
  { columns: [0, 50, 100, 101], rows: [9, 87.68, 66.11, 76.18] },
];
// The prefooter middle rule rises into the footer’s top row.
const footer: Frames = [
  { columns: [28.33, 47.78, 65.07, 82.64], rows: [-1, 49.67, 19.56, 110], railEnd: 49.67 },
  { columns: [28.33, 47.78, 65.07, 82.64], rows: [-1, 49.67, 19.56, 110], railEnd: 49.67 },
  { columns: [0, 50, 100, 101], rows: [-1, 69.9, 9, 59.83], railEnd: 69.9 },
];

function blend(from: Frame, to: Frame, progress: number): Frame {
  return {
    columns: from.columns.map((value, index) => mix(value, to.columns[index], progress)),
    rows: from.rows.map((value, index) => mix(value, to.rows[index], progress)),
    railEnd: mix(from.railEnd ?? 100, to.railEnd ?? 100, progress),
  };
}

export function philosophyRail(scroll: number, framedRow: number, philosophyRow: number) {
  return mix(framedRow, philosophyRow, phase(scroll, 150, 50));
}

export function overviewSweep(scroll: number) {
  return phase(scroll, 235, 65);
}

function LandingGrid({ scroll, viewport }: { scroll: number; viewport: { left: number; top: number } }) {
  const frame = phase(scroll, 0, 35);
  const frameShift = phase(scroll, 35, 55);
  const top = mix(226.5, 234.5, frameShift);
  const bottom = mix(673, 695.5, frameShift);
  const boardX = (x: number) => 100 * (x - viewport.left) / (1440 - 2 * viewport.left);
  const boardY = (y: number) => 100 * (y - viewport.top) / (900 - 2 * viewport.top);
  const compactIntro = {
    columns: [7, 48, 86, 93],
    rows: [mix(27, 20, phase(scroll, 150, 50)), philosophyRail(scroll, 52, 25), 77, 100],
  };
  const intro: Frames = [
    {
      columns: [361, mix(720, 737, frame), mix(1080, 957, frame), 1080].map(boardX),
      rows: [mix(top, 196.5, phase(scroll, 150, 50)), philosophyRail(scroll, (top + bottom) / 2, 245), bottom, 900 - viewport.top].map(boardY),
    },
    compactIntro,
    compactIntro,
  ];
  const ending = landingFooterMotion(scroll);
  const contactArrival = phase(scroll, 1800, 220);
  const scenes = [
    { frames: overview, progress: overviewSweep(scroll) },
    { frames: firstProject, progress: phase(scroll, 362, 58) },
    { frames: twinHomes, progress: phase(scroll, 490, 65) },
    { frames: ruya, progress: phase(scroll, 635, 90) },
    { frames: finalProject, progress: phase(scroll, 780, 65) },
    { frames: expertise, progress: phase(scroll, 935, expertiseHandoff - 935) },
    { frames: founders, progress: phase(scroll, editorialFoundersHandoff.start, editorialFoundersHandoff.photoClear - editorialFoundersHandoff.start) },
    { frames: prefooter, progress: contactArrival },
    { frames: footer, progress: ending.rise },
  ];
  const frames = intro.map((initial, size) => scenes.reduce(
    (current, scene) => blend(current, scene.frames[size], scene.progress), initial,
  )).map((grid, size) => ending.join === 0 ? grid : {
    ...grid,
    railEnd: size === 2 ? ending.mobileEdge : ending.desktopEdge,
  });
  return <div className={`${s.viewport} ${layout.landingGrid}`} aria-hidden="true">
    {frames[0].columns.map((_, index) => <i key={`column-${index}`} className={layout.rail} style={Object.fromEntries(
      frames.flatMap((grid, size) => {
        const mobileDivider = size === 2 && index === 1;
        const start = mobileDivider ? ending.mobileDividerTop * contactArrival : 0;
        const end = mobileDivider ? mix(100, ending.mobileDividerBottom, contactArrival) : grid.railEnd ?? 100;
        return [[`--position-${size}`, `${grid.columns[index]}%`], [`--start-${size}`, `${start}%`], [`--length-${size}`, `${end - start}%`]];
      }),
    ) as CSSProperties} />)}
    {frames[0].rows.map((_, index) => <i key={`row-${index}`} className={layout.rule} style={Object.fromEntries(
      frames.map((grid, size) => [`--position-${size}`, `${grid.rows[index]}%`]),
    ) as CSSProperties} />)}
    <i className={`${layout.rule} ${layout.mobileRule}`} style={{
      '--position-2': `${mix(mix(101, 79, overviewSweep(scroll)), 101, phase(scroll, 362, 58))}%`,
    } as CSSProperties} />
    {[38.15, 45.38, 52.61].map(row => <i key={row} className={`${layout.rule} ${layout.mobileRule}`} style={{
      '--position-2': `${mix(-1, row, ending.rise)}%`,
    } as CSSProperties} />)}
  </div>;
}

export default memo(LandingGrid);
