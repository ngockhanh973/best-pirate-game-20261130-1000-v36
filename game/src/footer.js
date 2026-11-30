// footer.js — the bottom strip on every shot: key hints, identity pill, ballast pill.
import { PALETTE, FONT_SMALL, FOOTER_IDENTITY, HINT_LINE } from './tokens.js';
import { drawBallastPill } from './ballast.js';

export const FOOTER_Y = 745;
export const FOOTER_HEIGHT = 40;

export function drawFooter(ctx, state) {
  ctx.save();
  ctx.font = `13px ${FONT_SMALL}`;
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(HINT_LINE, 20, FOOTER_Y - 8);
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(20, FOOTER_Y, 396, FOOTER_HEIGHT, FOOTER_HEIGHT / 2);
  ctx.fill();
  ctx.stroke();
  ctx.font = `bold 19px Georgia, 'Times New Roman', serif`;
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(FOOTER_IDENTITY, 20 + 16, FOOTER_Y + FOOTER_HEIGHT / 2 + 1);
  drawBallastPill(ctx, 432, FOOTER_Y, 460, FOOTER_HEIGHT, state);
  ctx.restore();
}
