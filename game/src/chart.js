// chart.js — the inset chart of six ports: two routes joined through MARROW,
// labels kept clear of the box edges and of each other.
import { PALETTE, FONT_BODY } from './tokens.js';

const ROUTE_TOP = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
const ROUTE_BOTTOM = ['COPPERLAW', 'WRECKBELL', 'BLACKTIDE'];

export function chartPoints(box) {
  const topY = box.y + box.h * 0.38;
  const bottomY = box.y + box.h * 0.82;
  return {
    COPPERLAW: { x: box.x + box.w * 0.12, y: bottomY },
    MARROW: { x: box.x + box.w * 0.26, y: topY + 22 },
    GULLREST: { x: box.x + box.w * 0.52, y: topY },
    SALTPIRE: { x: box.x + box.w * 0.88, y: topY },
    WRECKBELL: { x: box.x + box.w * 0.52, y: bottomY },
    BLACKTIDE: { x: box.x + box.w * 0.88, y: bottomY },
  };
}

export function drawChartInset(ctx, box, title, labelPx) {
  const labelSize = labelPx || 15;
  ctx.save();
  ctx.fillStyle = PALETTE.seaDeep;
  ctx.strokeStyle = PALETTE.red;
  ctx.lineWidth = 2;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  ctx.font = `bold 20px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(title || 'CHART — 6 PORTS', box.x + 14, box.y + 30);
  const points = chartPoints(box);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (const name of ROUTE_TOP) {
    const p = points[name];
    if (name === 'COPPERLAW') ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  ctx.beginPath();
  for (const name of ROUTE_BOTTOM) {
    const p = points[name];
    if (name === 'COPPERLAW') ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  ctx.font = `${labelSize}px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  for (const name of Object.keys(points)) {
    const p = points[name];
    const above = name === 'MARROW' || name === 'GULLREST' || name === 'SALTPIRE';
    ctx.fillText(name, p.x, above ? p.y - 12 : p.y + 26);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cream;
  }
  ctx.restore();
}
