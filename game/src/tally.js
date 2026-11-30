// tally.js — the voyage ledger: start gold, port, prize, cargo, wages, final gold,
// and the next voyage's three choices.
import { PALETTE, FONT_BODY, CANON } from './tokens.js';
import { drawChartInset } from './chart.js';
import { drawHeelMini, drawWindMini } from './minicharts.js';
import { drawPill } from './pills.js';

const LEDGER_ROWS = [
  { label: 'START GOLD', value: '1,240' },
  { label: 'PORT: CACAO', value: '−180' },
  { label: 'PRIZE', value: '+1,400' },
  { label: 'CARGO SOLD 18 crates', value: '+640' },
  { label: 'CREW WAGES 24 hands', value: '−240' },
];

export function drawTallyScene(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(90, 28, 1100, 692, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 44px ${FONT_BODY}`;
  ctx.fillText('THE TALLY', 640, 88);
  ctx.font = `bold 30px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(`GOLD ${state.gold.toLocaleString('en-US')}`, 640, 132);
  ctx.restore();
  drawPill(ctx, 565, 142, 150, 36, '★ NEW BEST', {
    fill: PALETTE.gold,
    font: `bold 18px ${FONT_BODY}`,
  });
  drawVoyageColumn(ctx);
  drawLedgerColumn(ctx);
}

function drawVoyageColumn(ctx) {
  ctx.save();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 20px ${FONT_BODY}`;
  ctx.fillText('THE VOYAGE', 130, 205);
  ctx.restore();
  drawChartInset(ctx, { x: 130, y: 218, w: 400, h: 175 }, 'CHART — 6 PORTS', 13);
  ctx.save();
  ctx.font = `italic 17px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 130, 418);
  ctx.restore();
  drawHeelMini(ctx, 130, 432, 190, 78);
  drawWindMini(ctx, 340, 432, 190, 78);
  ctx.save();
  ctx.font = `bold 19px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.fillText('PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 130, 545);
  ctx.restore();
}

function drawLedgerColumn(ctx) {
  ctx.save();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 20px ${FONT_BODY}`;
  ctx.fillText('LEDGER', 600, 205);
  ctx.font = `bold 21px ${FONT_BODY}`;
  for (let i = 0; i < LEDGER_ROWS.length; i += 1) {
    const y = 248 + i * 40;
    ctx.textAlign = 'left';
    ctx.fillText(LEDGER_ROWS[i].label, 600, y);
    ctx.textAlign = 'right';
    ctx.fillText(LEDGER_ROWS[i].value, 1150, y);
  }
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(600, 432);
  ctx.lineTo(1150, 432);
  ctx.stroke();
  ctx.font = `bold 28px ${FONT_BODY}`;
  ctx.textAlign = 'left';
  ctx.fillText('FINAL GOLD', 600, 480);
  ctx.textAlign = 'right';
  ctx.fillText(CANON.goldFinal.toLocaleString('en-US'), 1150, 480);
  ctx.font = `18px ${FONT_BODY}`;
  ctx.textAlign = 'left';
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 600, 528);
  ctx.font = `bold 24px ${FONT_BODY}`;
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 600, 572);
  ctx.font = `18px ${FONT_BODY}`;
  ctx.fillText('1 · SAIL NORTH — ICE & IVORY', 600, 612);
  ctx.fillText('2 · SAIL EAST — SPICE & STORM', 600, 646);
  ctx.fillText('3 · SAIL SOUTH — WRECK & GOLD', 600, 680);
  ctx.restore();
}
