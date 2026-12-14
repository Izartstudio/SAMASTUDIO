export function depthTravel(travel: number) {
  const easeIn = (t: number) => t * t * t * (6 - 8 * t + 3 * t * t);
  if (travel <= 0) return 0;
  if (travel >= 3) return 3;
  if (travel < 1) return easeIn(travel);
  if (travel > 2) return 3 - easeIn(3 - travel);
  return travel;
}

export function projectDepth(offset: number, envelope: number) {
  // Smooth for every offset: no clamped distance joins or separate arrival /
  // departure strengths. One shared curve drives the entire project plane.
  const distance = offset / Math.sqrt(1 + offset * offset);
  const depth = 1 - Math.exp(-offset * offset);
  return { distance, depth, z: depth && envelope ? -380 * depth * envelope : 0 };
}
