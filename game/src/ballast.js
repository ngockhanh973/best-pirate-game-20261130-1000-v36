// ballast.js — the ballast fill bar: text, then fill, then percent, each clear of the next.
import { PALETTE, FONT_BODY } from './tokens.js';

export function drawBallastBar(ctx, x, y, width, height, pct) {
  ctx.save();
  ctx.fillStyle = PALETTE.white;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.fillRect(x, y, width, height);
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(x + 1, y + 1, (width - 2) * (pct / 100), height - 2);
  ctx.restore();
}

// Full ballast pill for the footer: label + bar + percent, spaced apart.
export function drawBallastPill(ctx, x, y, width, height, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, height / 2);
  ctx.fill();
  ctx.stroke();
  ctx.font = `bold 19px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const label = `BALLAST ${state.ballastLabel} · HEEL ${state.heel}°`;
  ctx.fillText(label, x + 16, y + height / 2 + 1);
  const labelWidth = ctx.measureText(label).width;
  const barX = x + 16 + labelWidth + 12;
  drawBallastBar(ctx, barX, y + height / 2 - 7, 62, 14, state.ballastPct);
  ctx.fillText(`${state.ballastPct}%`, barX + 62 + 8, y + height / 2 + 1);
  ctx.restore();
}
