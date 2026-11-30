// crates.js — the six crates dumped overboard: brown boxes with crossed lids.
import { PALETTE } from './tokens.js';

export function drawCrates(ctx, startX, y, count) {
  ctx.save();
  for (let i = 0; i < count; i += 1) {
    const x = startX + i * 52;
    ctx.fillStyle = '#7A4A22';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, 44, 44);
    ctx.strokeRect(x, y, 44, 44);
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 6);
    ctx.lineTo(x + 38, y + 38);
    ctx.moveTo(x + 38, y + 6);
    ctx.lineTo(x + 6, y + 38);
    ctx.stroke();
  }
  ctx.restore();
}
