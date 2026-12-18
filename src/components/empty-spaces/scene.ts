export type Frame = [number, number, number, number];
export type Panel = { frame: Frame; mobile: Frame; opacity: number };
export type Scene = { key: string; image: string; alt: string; frame: Frame; mobile: Frame; dark: number; panels: Panel[] };
const panel = (frame: Frame, mobile: Frame, opacity = 1): Panel => ({ frame, mobile, opacity });
const none = () => panel([0, 0, 1, 1], [0, 0, 1, 1], 0);
const hero = '/studio/hero.jpg';

// All coordinates are cells in the same permanent grid: 5 × 3 / 3 × 4.
export const scenes: Scene[] = [
  { key: 'introduction', image: hero, alt: 'A timber-lined corridor and ochre walls in a SAMA residence', frame: [1, 0, 2, 3], mobile: [1, 0, 2, 3], dark: 0, panels: [none(), none(), none()] },
  { key: 'philosophy', image: hero, alt: 'Light, timber and plaster in a quiet corridor', frame: [1, 0, 1, 3], mobile: [0, 1, 1, 3], dark: 0, panels: [none(), none(), none()] },
  { key: 'earthy', image: '/studio/earthy-extent.jpg', alt: 'Ochre plaster, timber screens and walnut joinery at Earthy Extent', frame: [0, 0, 5, 3], mobile: [0, 0, 3, 4], dark: 1, panels: [panel([1, 0, 1, 1], [1, 0, 1, 1]), panel([2, 1, 1, 1], [0, 2, 1, 1]), panel([3, 2, 1, 1], [2, 3, 1, 1])] },
  { key: 'twin', image: '/studio/twin-homes.jpg', alt: 'A prayer room framed by amber glass blocks at Twin Homes', frame: [0, 1, 3, 2], mobile: [0, 1, 2, 2], dark: 0, panels: [none(), none(), none()] },
  { key: 'ruya', image: '/studio/house-of-ruya.jpg', alt: 'A slatted timber ceiling and a soft white living room at House of Ruya', frame: [2, 0, 3, 3], mobile: [1, 0, 2, 4], dark: 0, panels: [panel([3, 2, 1, 1], [2, 3, 1, 1]), none(), none()] },
  { key: 'kashi', image: '/studio/kashi-nivas.jpg', alt: 'Timber screens and green terraces at Kashi Nivas in Varanasi', frame: [0, 0, 5, 3], mobile: [0, 0, 3, 4], dark: 1, panels: [panel([0, 1, 1, 1], [0, 1, 1, 1]), panel([2, 0, 1, 1], [1, 0, 1, 1]), panel([4, 2, 1, 1], [2, 3, 1, 1])] },
  { key: 'read', image: hero, alt: 'Natural light entering a SAMA residence', frame: [3, 0, 2, 3], mobile: [1, 0, 2, 2], dark: 1, panels: [none(), none(), none()] },
  { key: 'material', image: '/studio/earthy-extent.jpg', alt: 'Warm plaster and timber forming a material palette', frame: [3, 0, 2, 3], mobile: [1, 0, 2, 2], dark: 1, panels: [none(), none(), none()] },
  { key: 'joint', image: '/studio/house-of-ruya.jpg', alt: 'The meeting of a timber ceiling and white walls', frame: [3, 0, 2, 3], mobile: [1, 0, 2, 2], dark: 1, panels: [none(), none(), none()] },
  { key: 'build', image: '/studio/kashi-nivas.jpg', alt: 'Screens and terraces taking shape at Kashi Nivas', frame: [3, 0, 2, 3], mobile: [1, 0, 2, 2], dark: 1, panels: [none(), none(), none()] },
  { key: 'people', image: '/studio/maitrayee.jpg', alt: 'Maitrayee Takale, co-founder of SAMA studio', frame: [1, 1, 1, 1], mobile: [0, 1, 1, 1], dark: 0, panels: [none(), none(), none()] },
  { key: 'contact', image: hero, alt: 'A corridor opening toward the light', frame: [3, 0, 2, 2], mobile: [1, 0, 2, 2], dark: 1, panels: [panel([1, 2, 1, 1], [0, 3, 1, 1]), none(), none()] },
];
export const stops = [0, 1.35, 2.7, 4.05, 5.4, 6.75, 8.2, 9.2, 10.2, 11.2, 12.55, 14.1];
export const duration = 15.4;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (value: number) => { const t = Math.max(0, Math.min(1, value)); return t * t * t * (t * (t * 6 - 15) + 10); };
export const blendFrame = (a: Frame, b: Frame, t: number): Frame => a.map((value, index) => mix(value, b[index], t)) as Frame;
export function sceneAt(progress: number) {
  let from = 0;
  while (from < stops.length - 1 && progress >= stops[from + 1]) from++;
  const to = Math.min(scenes.length - 1, from + 1);
  const length = (stops[to] - stops[from]) || 1;
  const blend = from === to ? 0 : smooth(((progress - stops[from]) / length - .38) / .62);
  return { from, to, blend, current: blend < .5 ? from : to };
}
