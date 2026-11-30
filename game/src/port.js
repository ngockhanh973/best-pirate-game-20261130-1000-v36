// port.js — the Copperlaw Reach market: pick 1 of 3 cargoes, buy, sail on.
import { PALETTE, FONT_BODY, CANON } from './tokens.js';
import { drawSkyBand, drawStars, drawMoon } from './sky.js';
import { drawSea } from './sea.js';
import { drawPlayerShip, drawShipNameLabel } from './ship.js';
import { drawEnemySloop, drawSloopLabel } from './sloop.js';
import { drawFooter } from './footer.js';
import { drawPill } from './pills.js';
import { roundRect } from './pills.js';

const CARDS = [
  {
    pick: 1, name: 'CACAO', bonus: '+12 crates', price: '−180g',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    press: 'Press 1 · ENTER to buy',
  },
  {
    pick: 2, name: 'POWDER', bonus: '+8 kegs', price: '−140g',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    press: 'Press 2 · ENTER to buy',
  },
  {
    pick: 3, name: 'CREW', bonus: '+6 hands', price: '−200g',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    press: 'Press 3 · ENTER to buy',
  },
];
const CARD_Y = 210;
const CARD_H = 350;

export function drawPortScene(ctx, state) {
  drawSkyBand(ctx, 1280);
  drawStars(ctx);
  drawMoon(ctx, { x: 75, y: 60 }, 52);
  drawSea(ctx, 1280, 800, 0);
  ctx.save();
  ctx.font = `bold 44px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.fillText('COPPERLAW REACH', 640, 72);
  ctx.font = `italic 19px ${FONT_BODY}`;
  ctx.fillText('Cheap cacao — load deep, sell far.', 640, 112);
  ctx.font = `bold 26px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(`PICK 1 OF 3 — GOLD ${state.gold.toLocaleString('en-US')}`, 640, 150);
  ctx.restore();
  drawPill(ctx, 855, 168, 200, 40, `ENEMY ${CANON.enemyDistancePort}`);
  for (let i = 0; i < CARDS.length; i += 1) {
    drawCargoCard(ctx, 140 + i * 350, CARD_Y, CARDS[i], state.picked === CARDS[i].pick);
  }
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  roundRect(ctx, 400, 622, 480, 64, 32);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 19px ${FONT_BODY}`;
  ctx.fillText('HEEL 14° → 20°', 640, 650);
  ctx.font = `15px ${FONT_BODY}`;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 674);
  ctx.restore();
  drawPlayerShip(ctx, 150, 660, 8, 0.38);
  drawShipNameLabel(ctx, 215, 712);
  drawEnemySloop(ctx, 975, 655, 0.7, state.heel);
  drawSloopLabel(ctx, 975, 695);
  drawPill(ctx, 895, 712, 150, 34, 'SAIL ON', { font: `bold 18px ${FONT_BODY}` });
  drawFooter(ctx, state);
}

function drawCargoCard(ctx, x, y, card, picked) {
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = picked ? PALETTE.gold : PALETTE.inkSoft;
  ctx.lineWidth = picked ? 4 : 2;
  roundRect(ctx, x, y, 300, CARD_H, 12);
  ctx.fill();
  ctx.stroke();
  if (picked) {
    ctx.fillStyle = PALETTE.parchment;
    ctx.strokeStyle = PALETTE.inkSoft;
    ctx.lineWidth = 2;
    roundRect(ctx, x + 85, y - 18, 130, 30, 15);
    ctx.fill();
    ctx.stroke();
    ctx.font = `bold 15px ${FONT_BODY}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓ PICKED', x + 150, y - 2);
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 30px ${FONT_BODY}`;
  ctx.fillText(card.name, x + 150, y + 52);
  ctx.font = `20px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.red;
  ctx.fillText(card.bonus, x + 150, y + 90);
  ctx.font = `bold 44px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(card.price, x + 150, y + 162);
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 190);
  ctx.lineTo(x + 270, y + 190);
  ctx.stroke();
  ctx.font = `bold 19px ${FONT_BODY}`;
  ctx.fillText(card.lines[0], x + 150, y + 226);
  ctx.fillText(card.lines[1], x + 150, y + 254);
  ctx.fillText(card.lines[2], x + 150, y + 282);
  ctx.font = `15px ${FONT_BODY}`;
  ctx.fillText(card.press, x + 150, y + 320);
  ctx.restore();
}
