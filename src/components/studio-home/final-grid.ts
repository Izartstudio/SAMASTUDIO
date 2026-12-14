import { mix } from './scroll-story';
import { foundersScene } from './founders-scene';
import { contactScene } from './contact-scene';

// Zero velocity and acceleration at both ends keeps the drawing continuous.
function smoothRange(scroll: number, start: number, duration: number) {
  const t = Math.max(0, Math.min(1, (scroll - start) / duration));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function finalGrid(scroll: number, frame: { x: number; y: number; width: number; height: number }) {
  // Preserve the drawing while the photo minimizes independently inside it.
  // Its existing rails open directly into expertise without ever collapsing.
  const morph = smoothRange(scroll, 960, 110);
  const left = mix(frame.x, 12, morph);
  const right = mix(frame.x + frame.width, 1428, morph);
  const top = mix(frame.y, 147, morph);
  const bottom = mix(frame.y + frame.height, 700, morph);
  const extension = smoothRange(scroll, 1030, 40);
  const founders = foundersScene(scroll);
  const contact = contactScene(scroll);
  return {
    left: mix(mix(left, 309, founders.grid), 139, contact.grid),
    right: mix(mix(right, 1131, founders.grid), 1278, contact.grid),
    top: mix(top, 187, founders.grid),
    bottom: mix(bottom, 712, founders.grid),
    middle: mix(mix(bottom, 498, founders.middle), 575, contact.grid),
    middleStart: mix(720, 0, founders.middle),
    middleEnd: mix(720, 1440, founders.middle),
    middleOpacity: founders.middle,
    verticalStart: 0,
    verticalEnd: 900,
    start: mix(frame.x - 120, 0, morph),
    end: mix(frame.x + frame.width + 120, 1440, morph),
    branches: [366, 720, 1074].map((target, index) => {
      const grow = smoothRange(scroll, 968 + index * 7, 75);
      return {
        x: mix(mix(mix(frame.x + frame.width * (index + 1) / 4, target, morph), [710, 730, 1131][index], founders.grid), [603, 884, 1278][index], contact.grid),
        top: mix(top, 0, extension),
        bottom: mix(top, mix(bottom, 900, extension), grow),
        opacity: grow * (index === 2 ? 1 - founders.grid : 1),
      };
    }),
  };
}
