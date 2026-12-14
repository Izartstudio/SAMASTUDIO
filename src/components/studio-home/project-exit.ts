import { calmPhase } from './founders-scene';

export function minimizedProject(scroll: number, frame: { x: number; y: number; width: number; height: number }) {
  const progress = calmPhase(scroll, 960, 40);
  const scale = 1 - progress;
  return {
    progress, scale,
    x: frame.x + frame.width * progress / 2,
    y: frame.y + frame.height * progress / 2,
    width: frame.width * scale,
    height: frame.height * scale,
    centerY: frame.y + frame.height / 2,
  };
}
