// sloop.js — the enemy CRIMSON SLOOP: two red triangular sails, dark red and
// bright red, split by the mast, over a low dark hull bar.
import { PALETTE, FONT_BODY } from './tokens.js';

export function drawEnemySloop(ctx, centerX, baseY, scale, heelDegrees) {
  ctx.save();
  ctx.translate(centerX, baseY);
  // The sloop heels with the same wind as the player's ship.
  ctx.rotate((((heelDegrees || 0) * Math.PI) / 180));
  ctx.scale(scale, scale);
  // Dark red sail to port, bright red sail to starboard, mast between them.
  ctx.fillStyle = PALETTE.enemyDark;
  ctx.beginPath();
  ctx.moveTo(-8, -118);
  ctx.lineTo(-96, 0);
  ctx.lineTo(-8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.enemyBright;
  ctx.beginPath();
  ctx.moveTo(8, -118);
  ctx.lineTo(96, 0);
  ctx.lineTo(8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.mast;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, -122);
  ctx.lineTo(0, 0);
  ctx.stroke();
  ctx.fillStyle = PALETTE.hullDark;
  ctx.fillRect(-104, 0, 208, 14);
  ctx.restore();
}

export function drawSloopLabel(ctx, centerX, baselineY) {
  ctx.font = `bold 20px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CRIMSON SLOOP', centerX, baselineY);
}
