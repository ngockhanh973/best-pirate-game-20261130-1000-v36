// islands.js — low oval islands with their port names kept clear of the wake.
import { PALETTE, FONT_BODY } from './tokens.js';

export function drawIsland(ctx, x, y, width, label, labelAbove) {
  ctx.save();
  ctx.fillStyle = PALETTE.parchmentDark;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x + width / 2, y + 17, width / 2, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(x + width * 0.28, y + 17, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(x + width * 0.52, y + 17, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(x + width * 0.76, y + 17, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = `16px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const labelY = labelAbove ? y - 8 : y + 56;
  ctx.fillText(label, x, labelY);
  ctx.restore();
}
