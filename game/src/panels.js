// panels.js — the status panel (two separate lines: HULL bar on its own line,
// crew line on its own line below) and the helm panel.
import { PALETTE, FONT_BODY, SHIP_NAME } from './tokens.js';

export const STATUS_PANEL = { x: 12, y: 8, w: 512, h: 148 };
export const HELM_PANEL = { x: 812, y: 8, w: 456, h: 118 };

export function drawStatusPanel(ctx, state) {
  const box = STATUS_PANEL;
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 34px ${FONT_BODY}`;
  ctx.fillText(SHIP_NAME, box.x + 16, box.y + 42);
  ctx.font = `bold 30px ${FONT_BODY}`;
  ctx.fillText(`GOLD ${state.gold.toLocaleString('en-US')}`, box.x + 16, box.y + 80);
  // Line 1: HULL label + its own bar, nothing else on this line.
  ctx.font = `bold 22px ${FONT_BODY}`;
  ctx.fillText(`HULL ${state.hull}%`, box.x + 16, box.y + 112);
  drawHullBar(ctx, box.x + 150, box.y + 96, 130, 16, state.hull);
  // Line 2: crew and cargo, on a line of its own below the bar (28px lower).
  ctx.font = `17px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(
    `CREW ${state.crew} · CACAO ${state.cacao} · POWDER ${state.powder}`,
    box.x + 16,
    box.y + 140,
  );
  ctx.restore();
}

function drawHullBar(ctx, x, y, width, height, pct) {
  ctx.save();
  ctx.fillStyle = PALETTE.white;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.fillRect(x, y, width, height);
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = pct > 50 ? PALETTE.teal : PALETTE.red;
  ctx.fillRect(x + 1, y + 1, (width - 2) * (pct / 100), height - 2);
  ctx.restore();
}

export function drawHelmPanel(ctx, state) {
  const box = HELM_PANEL;
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 22px ${FONT_BODY}`;
  ctx.fillText(`HEEL ${state.heel}°`, box.x + 16, box.y + 32);
  ctx.fillText(`SPEED ${state.speed} kn`, box.x + 16, box.y + 60);
  ctx.fillText(`WIND ${state.wind} kt`, box.x + 16, box.y + 88);
  ctx.font = `15px ${FONT_BODY}`;
  ctx.fillText(
    `Reload ${state.reload} · Kills ${state.kills} · Ports ${state.ports}`,
    box.x + 16,
    box.y + 110,
  );
  ctx.restore();
}
