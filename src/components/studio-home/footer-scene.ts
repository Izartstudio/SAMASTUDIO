import { calmPhase } from './founders-scene';

export const footerTiming = { start: 2120, complete: 2260, end: 2300 };

export function footerScene(scroll: number) {
  const progress = calmPhase(scroll, footerTiming.start, footerTiming.complete - footerTiming.start);
  return {
    progress,
    sceneShift: -180 * progress,
    contentShift: 40 * (1 - progress),
    wordmarkShift: 130 * (1 - progress),
  };
}
