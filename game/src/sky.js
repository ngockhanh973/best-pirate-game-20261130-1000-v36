// sky.js — dusk sky band, cratered moon and a scatter of early stars.
import { PALETTE } from './tokens.js';

export const SKY_HEIGHT = 100;
export const MOON_CENTER = { x: 648, y: 58 };
export const MOON_RADIUS = 54;

// Six round craters; nothing triangular, so the moon never reads as a play button.
const MOON_CRATERS = [
  { x: -22, y: -18, r: 9 },
  { x: 8, y: -26, r: 7 },
  { x: 26, y: -4, r: 11 },
  { x: -6, y: 6, r: 6 },
  { x: 18, y: 20, r: 8 },
  { x: -28, y: 16, r: 5 },
];

const STARS = [
  { x: 60, y: 22, r: 1.6 }, { x: 180, y: 44, r: 1.2 }, { x: 300, y: 18, r: 1.8 },
  { x: 420, y: 52, r: 1.2 }, { x: 540, y: 26, r: 1.5 }, { x: 760, y: 30, r: 1.4 },
  { x: 880, y: 18, r: 1.7 }, { x: 1020, y: 48, r: 1.2 }, { x: 1150, y: 24, r: 1.6 },
  { x: 1240, y: 56, r: 1.3 }, { x: 240, y: 70, r: 1.1 }, { x: 980, y: 74, r: 1.1 },
];

export function drawSkyBand(ctx, width) {
  const gradient = ctx.createLinearGradient(0, 0, 0, SKY_HEIGHT);
  gradient.addColorStop(0, PALETTE.skyTop);
  gradient.addColorStop(0.62, PALETTE.skyMid);
  gradient.addColorStop(1, PALETTE.horizon);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, SKY_HEIGHT);
  ctx.fillStyle = PALETTE.horizonGlow;
  ctx.fillRect(0, SKY_HEIGHT - 3, width, 3);
}

export function drawStars(ctx) {
  ctx.fillStyle = PALETTE.cream;
  for (const star of STARS) {
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawMoon(ctx, center, radius) {
  const at = center || MOON_CENTER;
  const size = radius || MOON_RADIUS;
  ctx.save();
  ctx.fillStyle = PALETTE.moon;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(at.x, at.y, size, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.crater;
  for (const crater of MOON_CRATERS) {
    ctx.beginPath();
    ctx.arc(at.x + crater.x, at.y + crater.y, crater.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
