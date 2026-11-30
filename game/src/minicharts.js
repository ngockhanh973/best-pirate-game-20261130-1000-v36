// minicharts.js — the two small voyage charts on the tally: heel falling red,
// wind rising teal, each with its coloured axis label.
import { PALETTE, FONT_BODY } from './tokens.js';

export function drawHeelMini(ctx, x, y, width, height) {
  drawMiniFrame(ctx, x, y, width, height, 'HEEL °', PALETTE.redBright);
  const points = [
    { x: x + 12, y: y + height - 18 },
    { x: x + width / 2, y: y + 14 },
    { x: x + width - 12, y: y + height - 12 },
  ];
  drawMiniLine(ctx, points, PALETTE.redBright);
  ctx.font = `13px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.redBright;
  ctx.textAlign = 'left';
  ctx.fillText('14', x + 8, y + height - 6);
  ctx.textAlign = 'right';
  ctx.fillText('9', x + width - 8, y + height - 6);
}

export function drawWindMini(ctx, x, y, width, height) {
  drawMiniFrame(ctx, x, y, width, height, 'WIND kt', PALETTE.teal);
  const points = [
    { x: x + 12, y: y + height - 16 },
    { x: x + width / 2, y: y + height / 2 },
    { x: x + width - 12, y: y + 16 },
  ];
  drawMiniLine(ctx, points, PALETTE.teal);
  ctx.font = `13px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.teal;
  ctx.textAlign = 'left';
  ctx.fillText('14', x + 8, y + height - 6);
  ctx.textAlign = 'right';
  ctx.fillText('18', x + width - 8, y + height - 6);
}

function drawMiniFrame(ctx, x, y, width, height, label, color) {
  ctx.save();
  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 8);
  ctx.fill();
  ctx.stroke();
  ctx.font = `bold 13px ${FONT_BODY}`;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(label, x + 8, y + 16);
  ctx.restore();
}

function drawMiniLine(ctx, points, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
  ctx.stroke();
  ctx.fillStyle = color;
  for (const point of points) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
