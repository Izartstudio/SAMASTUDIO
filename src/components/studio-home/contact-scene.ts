import { calmPhase } from './founders-scene';

export const contactTiming = { start: 1800, grid: 1830, block: 1910, complete: 2060, end: 2120 };
export const contactShape = 'M0 0H484.83L675 525H281V388H47V525H0Z';

export function contactScene(scroll: number) {
  return {
    grid: calmPhase(scroll, contactTiming.grid, 120),
    block: calmPhase(scroll, contactTiming.block, 100),
    label: calmPhase(scroll, 1930, 40),
    title: [calmPhase(scroll, 1940, 45), calmPhase(scroll, 1955, 45)],
    details: calmPhase(scroll, 1990, 50),
    action: calmPhase(scroll, 2010, 50),
  };
}
