// pills.js — parchment pills and the red dump banner: one rounded shape, one voice.
import { PALETTE, FONT_BODY } from './tokens.js';

export function drawPill(ctx, x, y, width, height, text, options) {
  const opts = options || {};
  ctx.save();
  ctx.fillStyle = opts.fill || PALETTE.parchment;
  ctx.strokeStyle = opts.stroke || PALETTE.inkSoft;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, width, height, height / 2);
  ctx.fill();
  ctx.stroke();
  ctx.font = opts.font || `bold 19px ${FONT_BODY}`;
  ctx.fillStyle = opts.color || PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + height / 2 + 1);
  ctx.restore();
}

export function drawBanner(ctx, x, y, width, height, lineOne, lineTwo) {
  ctx.save();
  ctx.fillStyle = PALETTE.red;
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, width, height, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.font = `bold 18px ${FONT_BODY}`;
  ctx.fillText(lineOne, x + width / 2, y + 21);
  ctx.font = `15px ${FONT_BODY}`;
  ctx.fillText(lineTwo, x + width / 2, y + 41);
  ctx.restore();
}

export function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function measureTextWidth(ctx, text, font) {
  ctx.save();
  ctx.font = font;
  const width = ctx.measureText(text).width;
  ctx.restore();
  return width;
}
