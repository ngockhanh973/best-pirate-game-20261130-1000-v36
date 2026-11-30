// geometry.js — small curve helpers shared by arcs, charts and the ship.
export function lerp(from, to, t) {
  return from + (to - from) * t;
}

export function quadPoint(start, control, end, t) {
  const u = 1 - t;
  return {
    x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
    y: u * u * start.y + 2 * u * t * control.y + t * t * end.y,
  };
}

export function quadSamples(start, control, end, count) {
  const points = [];
  for (let i = 0; i <= count; i += 1) points.push(quadPoint(start, control, end, i / count));
  return points;
}

export function polylineLength(points) {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return total;
}

// Distance from a point to the straight chord between start and end.
export function distanceToChord(point, start, end) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const len = Math.hypot(dx, dy) || 1;
  return Math.abs((point.x - start.x) * dy - (point.y - start.y) * dx) / len;
}

// Sagitta: the deepest the curve bows away from its chord.
export function quadSagitta(start, control, end) {
  const samples = quadSamples(start, control, end, 60);
  let deepest = 0;
  for (const point of samples) deepest = Math.max(deepest, distanceToChord(point, start, end));
  return deepest;
}

// Bearing in degrees, 0 = east, measured clockwise like a compass rose.
export function bearingDegrees(from, to) {
  return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
}

export function degreesToRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function clampNumber(value, low, high) {
  return Math.min(high, Math.max(low, value));
}
