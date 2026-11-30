// wake.js — the white wake trail the ship leaves astern, in short broken strokes.
import { PALETTE } from './tokens.js';

export function drawWake(ctx, sternX, sternY, heelDegrees) {
  ctx.save();
  ctx.translate(sternX, sternY);
  ctx.rotate((heelDegrees * Math.PI) / 180);
  ctx.strokeStyle = PALETTE.cream;
  ctx.globalAlpha = 0.75;
  ctx.lineWidth = 3;
  const strokes = [
    [-30, 46, -90, 52], [-70, 60, -130, 68], [-110, 44, -160, 50],
    [-40, 66, -100, 74], [-90, 80, -150, 88],
  ];
  for (const [x1, y1, x2, y2] of strokes) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.restore();
}
