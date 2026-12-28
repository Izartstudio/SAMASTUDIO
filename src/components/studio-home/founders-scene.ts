export const editorialFoundersHandoff = { start: 1515, photoClear: 1585 };

export const foundersTiming = { start: 1480, grid: 1510, portraits: 1595, complete: 1745, end: 1800 };

export function calmPhase(scroll: number, start: number, duration: number) {
  const t = Math.max(0, Math.min(1, (scroll - start) / duration));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function foundersScene(scroll: number, connected = false) {
  return {
    departure: calmPhase(scroll, foundersTiming.start, 65),
    retract: calmPhase(scroll, foundersTiming.start + 10, 75),
    grid: calmPhase(scroll, foundersTiming.grid, 120),
    middle: calmPhase(scroll, foundersTiming.grid + 15, 105),
    maitrayee: calmPhase(scroll, connected ? 1515 : foundersTiming.portraits, 90) * (1 - calmPhase(scroll, 1800, 75)),
    sid: calmPhase(scroll, connected ? 1515 : foundersTiming.portraits + 25, 90) * (1 - calmPhase(scroll, 1810, 75)),
    maitrayeeText: calmPhase(scroll, connected ? 1580 : 1665, 65) * (1 - calmPhase(scroll, 1800, 55)),
    sidText: calmPhase(scroll, connected ? 1580 : 1680, 65) * (1 - calmPhase(scroll, 1810, 55)),
  };
}

export const founderShapes = {
  maitrayee: 'M113 0H401V310H370V251H214V310H0Z',
  sid: 'M0 0H30V95H186V0H401L288 310H0Z',
};
