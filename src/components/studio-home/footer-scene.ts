import { calmPhase } from './founders-scene';
import { mix, phase } from './scroll-story';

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

export function landingFooterMotion(scroll: number) {
  const join = phase(scroll, footerTiming.start, 24);
  const rise = phase(scroll, footerTiming.start + 24, footerTiming.complete - footerTiming.start - 24);
  const prefooterRule = 80.44;
  const desktopRule = mix(prefooterRule, 49.67, rise);
  const mobileRule = mix(87.68, 69.9, rise);
  const mobilePrefooterTop = mix(66.11, 9, rise);
  const mobileContactSplit = mix(76.18, 59.83, rise);
  const mobileDividerHandoff = phase(rise, 0, .45);
  return {
    join,
    rise,
    desktopRule,
    mobileRule,
    mobilePrefooterTop,
    mobileContactSplit,
    mobileDividerTop: mix(mobilePrefooterTop, mobileContactSplit, mobileDividerHandoff),
    mobileDividerBottom: mix(mobileContactSplit, mobileRule, mobileDividerHandoff),
    desktopEdge: mix(100, desktopRule, join),
    mobileEdge: mix(100, mobileRule, join),
  };
}
