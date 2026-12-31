import { mix } from './scroll-story';
import { projectFrame, projectPhase } from './project-frame';
import { expertiseProgress } from './expertise-timeline';
import { calmPhase } from './founders-scene';
import { depthTravel, projectDepth } from './project-depth';

export const projectStudies = [
  { slug: 'earthy-extent', name: 'earthy extent', image: '/studio/earthy-extent.jpg', alt: 'A living room behind timber screens, with ochre plaster and sheer curtains', description: 'a Delhi residence where surfaces work: ochre plaster, timber screens, and walnut joinery.' },
  { slug: 'twin-homes', name: 'twin homes', image: '/studio/twin-homes.jpg', alt: 'A prayer room between two walls of amber glass blocks', description: 'homes are small by design. every corner maximizes storage and light, creating a calm space.' },
  { slug: 'house-of-ruya', name: 'house of ruya', image: '/studio/house-of-ruya.jpg', alt: 'A white living room beneath a slatted timber ceiling', description: 'a 1,200 sq ft Delhi home in soft whites and warm timber, with a slatted ceiling that carries the light.' },
  { slug: 'kashi-nivas', name: 'kashi nivas', image: '/studio/kashi-nivas.jpg', alt: 'A stepped house with timber screens and planted terraces', description: 'a 10,000 sq ft home rising in Varanasi, layered with timber screens and terraces of green.' },
] as const;

const positions = [
  [[24, 236], [1275, 236], [2300, 236], [2900, 76]],
  [[-746, 236], [414, 106], [1460, 236], [2300, 76]],
  [[-1800, 236], [-600, 106], [533, 236], [1460, 76]],
  [[-2600, 236], [-1700, 106], [-438, 236], [533, 76]],
];
const cards = [
  [771, 172, 276, 300], [500, 374, 421, 228],
  [434, -114, 325, 271], [434, 361, 325, 271],
];
const compositions = [
  { top: 236, height: 472 },
  { top: 136, height: 450 },
  { top: 252, height: 446 },
  { top: 112, height: 480 },
];

export function showcaseScene(scroll: number) {
  const expansion = projectPhase(scroll, 362, 58);
  const expertise = expertiseProgress(scroll);
  // A continuous camera move: no wheel interception, snapping, or forced stops.
  const travel = Math.max(0, Math.min(3, (scroll - 470) / 135));
  const wave = 0;
  const verticalDrift = mix(0, -20, projectPhase(scroll, 470, 405));
  // Smooth each project's horizontal track with a continuous velocity at joins.
  const track = (index: number) => {
    const segment = Math.min(2, Math.floor(travel));
    const t = travel - segment;
    const a = positions[segment][index][0];
    const b = positions[segment + 1][index][0];
    const before = positions[Math.max(0, segment - 1)][index][0];
    const after = positions[Math.min(3, segment + 2)][index][0];
    const m0 = segment === 0 ? 0 : (b - before) / 2;
    const m1 = segment === 2 ? 0 : (after - a) / 2;
    return (2*t*t*t - 3*t*t + 1)*a + (t*t*t - 2*t*t + t)*m0
      + (-2*t*t*t + 3*t*t)*b + (t*t*t - t*t)*m1;
  };
  const frame = projectFrame(scroll);
  const images = projectStudies.map((_, index) => {
    let x = track(index);
    const perspective = calmPhase(scroll, 430, 40) * (1 - expertise.settle);
    const { distance, depth, z } = projectDepth(depthTravel(travel) - index, perspective);
    let y = compositions[index].top + verticalDrift;
    const baseWidth = index < 2 ? 921 : 759;
    let width = baseWidth;
    let height = compositions[index].height;
    if (index === 0 && expansion < 1) {
      x = mix(frame.left, 24, expansion);
      y = mix(frame.top, 236, expansion);
      width = mix(frame.right - frame.left, 921, expansion);
      height = mix(frame.bottom - frame.top, 472, expansion);
    }
    if (index === 1 && expansion < 1) x = mix(1500, x, expansion);
    if (index === 3) {
      x = mix(x, 321, expertise.settle);
      y = mix(y, 76, expertise.settle);
      height = mix(height, 472, expertise.settle);
    } else {
      x = mix(x, [-2600, -2600, -1500][index], expertise.settle);
    }
    const [cx, cy, cw, ch] = cards[index];
    // Keep raised/overhanging detail panels clear of the header and index.
    const cardTop = Math.max(88, Math.min(800 - ch, y + height + cy - 472));
    const card = { x: index === 3 ? mix(x + width * cx / baseWidth, 754, expertise.settle) : x + width * cx / baseWidth, y: cardTop, width: index === 3 ? mix(cw, 326, expertise.settle) : cw, height: ch };
    // Move the whole editorial plane in depth, not only the photograph's crop.
    // Project its bounds through the same camera used by CSS so every grid rail
    // remains attached to the visible image and card.
    const cameraScale = 1600 / (1600 - z);
    const project = (rect: { x: number; y: number; width: number; height: number }) => ({
      x: 720 + (rect.x - 720) * cameraScale,
      y: 450 + (rect.y - 450) * cameraScale,
      width: rect.width * cameraScale,
      height: rect.height * cameraScale,
    });
    const projected = project({ x, y, width, height });

    return {
      ...projected,
      plane: { x, y, width, height, card, z, scale: cameraScale },
      visible: scroll >= 258 && expertise.exit < 1 && (index === 0 || expansion > 0) && projected.x < 1440 && projected.x + projected.width > 0,
      // The photograph moves through a clipped architectural opening; its frame
      // stays on the drawing while the camera and type occupy different depths.
      imageShift: distance * 4,
      imageVerticalShift: distance * 8,
      edgeShade: depth * .14 * perspective,
      imageScale: 1 + .22 * expansion * (index === 3 ? 1 - expertise.settle : 1),
      brightness: 1,
      card: project(card),
      textShift: distance * 18,
      textOpacity: 1 - depth * .15,
    };
  });
  // Four persistent project tracks, with two edges each. Never filter/re-key
  // rails when an image enters or leaves the viewport.
  const columns = images.flatMap(image => [image.x, image.x + image.width]);
  const rows = images.flatMap(image => [image.y, image.y + image.height]);
  return {
    expansion, travel, wave, images, expertise,
    columns, rows,
  };
}
