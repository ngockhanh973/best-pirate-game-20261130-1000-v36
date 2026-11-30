// depth.js — depth in three layers: soft moon glow, a darker foreground swell
// band at the bottom, and a vignette that holds the eye on the chart.
import { PALETTE } from './tokens.js';
import { MOON_CENTER } from './sky.js';

export function drawDepth(ctx, width, height) {
  const glow = ctx.createRadialGradient(
    MOON_CENTER.x, MOON_CENTER.y, 10,
    MOON_CENTER.x, MOON_CENTER.y, 110,
  );
  glow.addColorStop(0, 'rgba(246, 238, 214, 0.16)');
  glow.addColorStop(1, 'rgba(246, 238, 214, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(MOON_CENTER.x - 120, MOON_CENTER.y - 120, 240, 240);
  const vignette = ctx.createRadialGradient(
    width / 2, height / 2, height * 0.42,
    width / 2, height / 2, width * 0.72,
  );
  vignette.addColorStop(0, 'rgba(10, 8, 24, 0)');
  vignette.addColorStop(1, 'rgba(10, 8, 24, 0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = PALETTE.seaDeep;
  ctx.globalAlpha = 0.22;
  ctx.fillRect(0, 700, width, 100);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = PALETTE.swell;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 700);
  ctx.lineTo(width, 700);
  ctx.stroke();
  ctx.globalAlpha = 1;
}
