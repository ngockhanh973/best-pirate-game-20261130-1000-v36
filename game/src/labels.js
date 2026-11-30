// labels.js — the red delta numbers and the enemy-distance pill text.
import { PALETTE, FONT_BODY } from './tokens.js';

export function drawMinusSixtyNine(ctx) {
  ctx.font = `bold 26px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.redBright;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('−69', 62, 348);
}

export function drawEnemyDistance(ctx, x, y, width, text) {
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, 40, 20);
  ctx.fill();
  ctx.stroke();
  ctx.font = `bold 19px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + 21);
  ctx.restore();
}
