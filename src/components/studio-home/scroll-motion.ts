export function dampScroll(current: number, target: number, elapsed: number, reducedMotion = false) {
  if (reducedMotion) return target;
  const next = current + (target - current) * (1 - Math.exp(-Math.max(0, elapsed) / 90));
  return Math.abs(target - next) < .001 ? target : next;
}
