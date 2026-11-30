// compass.js — the helm compass: rose, cardinal letters, needle pointing the
// true wind direction (NW on the sail, W in the battle).
import { PALETTE, FONT_BODY } from './tokens.js';

export const COMPASS_CENTER = { x: 985, y: 420 };
export const COMPASS_RADIUS = 58;

const CARDINALS = [
  { letter: 'N', x: 0, y: -78 },
  { letter: 'E', x: 78, y: 0 },
  { letter: 'S', x: 0, y: 82 },
  { letter: 'W', x: -78, y: 0 },
];

export function drawCompass(ctx, needleDegrees) {
  const at = COMPASS_CENTER;
  ctx.save();
  ctx.fillStyle = '#1E130A';
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(at.x, at.y, COMPASS_RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(at.x, at.y, COMPASS_RADIUS - 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = `bold 16px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const mark of CARDINALS) {
    ctx.fillText(mark.letter, at.x + mark.x, at.y + mark.y);
  }
  // Needle: long pale point toward the wind, short red tail behind.
  const angle = ((needleDegrees - 90) * Math.PI) / 180;
  const tip = { x: at.x + Math.cos(angle) * 44, y: at.y + Math.sin(angle) * 44 };
  const tail = { x: at.x - Math.cos(angle) * 22, y: at.y - Math.sin(angle) * 22 };
  const left = { x: at.x + Math.cos(angle + Math.PI / 2) * 7, y: at.y + Math.sin(angle + Math.PI / 2) * 7 };
  const right = { x: at.x + Math.cos(angle - Math.PI / 2) * 7, y: at.y + Math.sin(angle - Math.PI / 2) * 7 };
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.lineTo(left.x, left.y);
  ctx.lineTo(right.x, right.y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.redBright;
  ctx.beginPath();
  ctx.moveTo(tail.x, tail.y);
  ctx.lineTo(left.x, left.y);
  ctx.lineTo(right.x, right.y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.redBright;
  ctx.beginPath();
  ctx.arc(at.x, at.y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
