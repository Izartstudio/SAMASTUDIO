export function dampScroll(current: number, target: number, elapsed: number, reducedMotion = false, response = 90) {
  if (reducedMotion) return target;
  const next = current + (target - current) * (1 - Math.exp(-Math.max(0, elapsed) / response));
  return Math.abs(target - next) < .018 ? target : next;
}

const compactStart = 1745;
const compactEnd = 1850;
const ramp = 15;
const extraTravel = 210;

// Integrate a smooth speed ramp at both ends of the compressed chapter.
export function compactStoryPosition(position: number) {
  const distance = Math.max(0, Math.min(compactEnd - compactStart, position - compactStart));
  const smoothRampArea = (value: number) => {
    const t = Math.max(0, Math.min(1, value / ramp));
    return ramp * t ** 3 * (1 - t / 2) + Math.max(0, value - ramp);
  };
  const weighted = smoothRampArea(distance) - smoothRampArea(distance - (compactEnd - compactStart - ramp));
  return position + extraTravel * weighted / (compactEnd - compactStart - ramp);
}

// Navigation and scrolling share the same curve so links land on the intended frame.
export function compactScrollPosition(position: number) {
  if (position <= compactStart) return position;
  if (position >= compactEnd + extraTravel) return position - extraTravel;
  let left = compactStart;
  let right = compactEnd;
  for (let step = 0; step < 24; step++) {
    const middle = (left + right) / 2;
    if (compactStoryPosition(middle) < position) left = middle;
    else right = middle;
  }
  return (left + right) / 2;
}
