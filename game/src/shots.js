// shots.js — one scene composer: all four shots are renders of the same voyage
// state, drawn by the same sea, ship, arcs, chart and footer.
import { PALETTE, CANON } from './tokens.js';
import { drawSkyBand, drawStars, drawMoon } from './sky.js';
import { drawSea } from './sea.js';
import { drawDepth } from './depth.js';
import { drawIsland } from './islands.js';
import { drawWake } from './wake.js';
import { drawPlayerShip, drawShipNameLabel, gunScenePosition } from './ship.js';
import { drawEnemySloop, drawSloopLabel } from './sloop.js';
import {
  drawRings, drawRedArc, drawGoldArc, drawXMark, drawGullrestLabel,
  drawCenterDot, drawMinusTwentyNine,
} from './arcs.js';
import { drawChartInset } from './chart.js';
import { drawCompass } from './compass.js';
import { drawStatusPanel, drawHelmPanel } from './panels.js';
import { drawFooter } from './footer.js';
import { drawPill, drawBanner } from './pills.js';
import { drawMinusSixtyNine, drawEnemyDistance } from './labels.js';
import { drawCrates } from './crates.js';
import { drawPortScene } from './port.js';
import { drawTallyScene } from './tally.js';

const SHIP_ORIGIN = { x: 110, y: 470 };
const CHART_BOX = { x: 820, y: 512, w: 448, h: 180 };

export function drawShot(ctx, state) {
  if (state.phase === 'port') return drawPortScene(ctx, state);
  if (state.phase === 'tally') {
    drawTallyBackdrop(ctx);
    drawTallyScene(ctx, state);
    drawFooter(ctx, state);
    return;
  }
  drawSeaScene(ctx, state);
  if (state.phase === 'battle') drawBattleMarks(ctx, state);
  else drawSailMarks(ctx, state);
  drawStatusPanel(ctx, state);
  drawHelmPanel(ctx, state);
  drawFooter(ctx, state);
}

function drawTallyBackdrop(ctx) {
  drawSkyBand(ctx, 1280);
  drawStars(ctx);
  drawMoon(ctx, { x: 640, y: 6 }, 48);
  drawSea(ctx, 1280, 800, 0);
  drawDepth(ctx, 1280, 800);
}

function drawSeaScene(ctx, state) {
  drawSkyBand(ctx, 1280);
  drawStars(ctx);
  drawMoon(ctx);
  drawSea(ctx, 1280, 800, 0);
  drawDepth(ctx, 1280, 800);
  drawIsland(ctx, 10, 248, 200, 'MARROW CAY', true);
  drawIsland(ctx, 10, 582, 200, 'COPPERLAW REACH', false);
  drawWake(ctx, 100, 500, state.heel);
  const gun = gunScenePosition(SHIP_ORIGIN.x, SHIP_ORIGIN.y, state.heel, 1);
  drawPlayerShip(ctx, SHIP_ORIGIN.x, SHIP_ORIGIN.y, state.heel, 1);
  drawShipNameLabel(ctx, 220, 578);
  drawRings(ctx);
  drawRedArc(ctx, gun);
  if (state.phase === 'battle') drawGoldArc(ctx, gun);
  drawXMark(ctx);
  drawGullrestLabel(ctx);
  drawEnemySloop(ctx, 905, 232, 1, state.heel);
  drawSloopLabel(ctx, 905, 272);
  drawCompass(ctx, state.phase === 'battle' ? 270 : 315);
  drawChartInset(ctx, CHART_BOX, 'CHART — 6 PORTS', 15);
}

function drawSailMarks(ctx, state) {
  drawPill(ctx, 140, 166, 390, 40, 'ARC BENDS WITH HEEL — MISS');
  drawEnemyDistance(ctx, 630, 555, 180, `ENEMY ${CANON.enemyDistanceSail}`);
  drawCenterDot(ctx);
  drawMinusSixtyNine(ctx);
}

function drawBattleMarks(ctx, state) {
  drawBanner(ctx, 255, 160, 280, 52, 'DUMP CARGO TO LEVEL GUNS', 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn');
  drawPill(ctx, 15, 168, 230, 40, 'BEFORE — HEEL 20° · WIDE', { font: 'bold 16px Georgia, serif' });
  drawMinusTwentyNine(ctx);
  drawPill(ctx, 285, 552, 360, 40, 'AFTER DUMP — HEEL 9° · ON TARGET');
  drawPill(ctx, 668, 552, 140, 40, 'ENEMY HULL 42%', { font: 'bold 16px Georgia, serif' });
  drawCrates(ctx, 190, 632, 6);
  drawPill(ctx, 555, 640, 110, 40, '−29 ×2');
  ctx.save();
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('WRECKBELL SOUND — 6 CRATES OVERBOARD', 95, 712);
  ctx.restore();
  drawPill(ctx, 860, 702, 400, 36, 'STRUCK — PRIZE +1,400g');
}
