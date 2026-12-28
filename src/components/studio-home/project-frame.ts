import { mix } from './scroll-story';

export const expertiseHandoff = 1015;

// The prototype uses a cubic ease for both the drawing and its image reveal.
export function projectPhase(scroll: number, start: number, duration: number) {
  const t = Math.max(0, Math.min(1, (scroll - start) / duration));
  return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function projectFrame(scroll: number) {
  const progress = projectPhase(scroll, 245, 60);
  const left = mix(368, 229, progress);
  const right = mix(717, 507, progress);
  const top = mix(405, 309, progress);
  const bottom = mix(557, 501, progress);
  return { progress, left, right, top, bottom, lower: mix(782, 649, progress) };
}
