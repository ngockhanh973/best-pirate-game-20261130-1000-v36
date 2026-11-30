// ship.js — the player's three-sail ship: thick hull, nine gold guns, bulging
// rectangular sails with zero gap to the hull, red pennant, no jib at the bow.
import { PALETTE, SHIP_NAME, FONT_BODY } from './tokens.js';

const SAILS = [
  { x: 25, width: 128, top: -198 },
  { x: 158, width: 132, top: -208 },
  { x: 295, width: 122, top: -192 },
];
const HULL_LENGTH = 440;
const HULL_DEPTH = 38;

// Bow gun muzzle in local coordinates — where both cannon arcs begin.
export const GUN_LOCAL = { x: 448, y: -4 };

export function drawPlayerShip(ctx, originX, originY, heelDegrees, scale) {
  ctx.save();
  ctx.translate(originX, originY);
  ctx.rotate((heelDegrees * Math.PI) / 180);
  ctx.scale(scale, scale);
  drawSails(ctx);
  drawHull(ctx);
  drawPennant(ctx);
  ctx.restore();
}

function drawSails(ctx) {
  for (const sail of SAILS) {
    const gradient = ctx.createLinearGradient(sail.x, 0, sail.x + sail.width, 0);
    gradient.addColorStop(0, PALETTE.sail);
    gradient.addColorStop(1, PALETTE.sailShade);
    ctx.fillStyle = gradient;
    ctx.strokeStyle = PALETTE.inkSoft;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sail.x, 0);
    ctx.lineTo(sail.x, sail.top + 18);
    ctx.quadraticCurveTo(sail.x + sail.width / 2, sail.top - 6, sail.x + sail.width, sail.top + 14);
    ctx.quadraticCurveTo(sail.x + sail.width + 9, -90, sail.x + sail.width, 0);
    ctx.quadraticCurveTo(sail.x + sail.width / 2, 8, sail.x, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Mast line up the sail's left edge, yard lines top and bottom.
    ctx.strokeStyle = PALETTE.mast;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sail.x - 2, sail.top - 2);
    ctx.lineTo(sail.x - 2, 0);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sail.x - 6, sail.top + 16);
    ctx.lineTo(sail.x + sail.width + 6, sail.top + 12);
    ctx.stroke();
  }
}

function drawHull(ctx) {
  ctx.fillStyle = PALETTE.hull;
  ctx.strokeStyle = PALETTE.hullDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(HULL_LENGTH, 0);
  ctx.quadraticCurveTo(HULL_LENGTH + 10, 10, HULL_LENGTH - 6, HULL_DEPTH);
  ctx.lineTo(10, HULL_DEPTH);
  ctx.quadraticCurveTo(-4, HULL_DEPTH / 2, 0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(4, 4);
  ctx.lineTo(HULL_LENGTH - 2, 4);
  ctx.stroke();
  // Nine gold cannon mouths along the hull.
  ctx.fillStyle = PALETTE.gold;
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.arc(30 + i * 47, 20, 6.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPennant(ctx) {
  ctx.fillStyle = PALETTE.redBright;
  ctx.beginPath();
  ctx.moveTo(222, -210);
  ctx.lineTo(258, -200);
  ctx.lineTo(222, -192);
  ctx.closePath();
  ctx.fill();
}

export function drawShipNameLabel(ctx, centerX, baselineY) {
  ctx.font = `bold 20px ${FONT_BODY}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(SHIP_NAME, centerX, baselineY);
}

// Scene position of the bow gun after the ship's own rotation and scale.
export function gunScenePosition(originX, originY, heelDegrees, scale) {
  const angle = (heelDegrees * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: originX + scale * (GUN_LOCAL.x * cos - GUN_LOCAL.y * sin),
    y: originY + scale * (GUN_LOCAL.x * sin + GUN_LOCAL.y * cos),
  };
}
