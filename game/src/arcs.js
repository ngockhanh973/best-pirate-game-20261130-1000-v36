// arcs.js — the cannon arcs: red dashed miss arc to the X, thin gold hit arc into
// the rings, the three range rings, and the red X that touches GULLREST.
import { PALETTE, FONT_BODY } from './tokens.js';
import { quadPoint } from './geometry.js';

export const RINGS_CENTER = { x: 655, y: 365 };
export const RINGS_RADII = [55, 95, 135];
export const X_MARK = { x: 748, y: 118 };

// Red arc control: bows left of the rings, ends exactly on the X.
export function redArcPath(gun) {
  return { start: gun, control: { x: 430, y: 150 }, end: { x: X_MARK.x, y: X_MARK.y } };
}

// Gold arc: 6px thin, long and bowed, hooks up into the rings' centre.
// Bowed RIGHT of the ship (control down-right of the chord): a left bow must
// cross the sails' right edge (apex left of it, rings right of it), so the
// arc sweeps wide of the ship instead and stays >=25px clear of every sail.
export function goldArcPath(gun) {
  const end = { x: RINGS_CENTER.x - 7, y: RINGS_CENTER.y + 7 };
  const midX = (gun.x + end.x) / 2;
  const midY = (gun.y + end.y) / 2;
  return {
    start: gun,
    control: { x: midX + 180, y: midY + 104 },
    end,
  };
}

export function drawRings(ctx) {
  ctx.save();
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.9;
  for (const radius of RINGS_RADII) {
    ctx.beginPath();
    ctx.arc(RINGS_CENTER.x, RINGS_CENTER.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawRedArc(ctx, gun) {
  const path = redArcPath(gun);
  ctx.save();
  ctx.strokeStyle = PALETTE.redArc;
  ctx.lineWidth = 5;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.moveTo(path.start.x, path.start.y);
  ctx.quadraticCurveTo(path.control.x, path.control.y, path.end.x, path.end.y);
  ctx.stroke();
  ctx.restore();
}

export function drawGoldArc(ctx, gun) {
  const path = goldArcPath(gun);
  ctx.save();
  ctx.strokeStyle = PALETTE.goldArc;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(path.start.x, path.start.y);
  ctx.quadraticCurveTo(path.control.x, path.control.y, path.end.x, path.end.y);
  ctx.stroke();
  ctx.restore();
}

export function drawXMark(ctx) {
  ctx.save();
  ctx.strokeStyle = PALETTE.redArc;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(X_MARK.x, X_MARK.y, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(X_MARK.x - 10, X_MARK.y - 10);
  ctx.lineTo(X_MARK.x + 10, X_MARK.y + 10);
  ctx.moveTo(X_MARK.x + 10, X_MARK.y - 10);
  ctx.lineTo(X_MARK.x - 10, X_MARK.y + 10);
  ctx.stroke();
  ctx.restore();
}

// GULLREST label right-aligned so its final T touches the X ring (gap ~0).
export function drawGullrestLabel(ctx) {
  ctx.font = `bold 17px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('GULLREST', X_MARK.x - 18, X_MARK.y + 6);
}

export function drawCenterDot(ctx) {
  ctx.fillStyle = PALETTE.redArc;
  ctx.beginPath();
  ctx.arc(RINGS_CENTER.x, RINGS_CENTER.y, 7, 0, Math.PI * 2);
  ctx.fill();
}

export function drawMinusTwentyNine(ctx) {
  ctx.font = `bold 26px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.redBright;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('−29', RINGS_CENTER.x, RINGS_CENTER.y + 93);
}

export function arcPointAt(path, t) {
  return quadPoint(path.start, path.control, path.end, t);
}
