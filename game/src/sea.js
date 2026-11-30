// sea.js — indigo chart sea: depth gradient, faint chart grid, drifting swell dashes.
import { PALETTE } from './tokens.js';
import { SKY_HEIGHT } from './sky.js';

export function drawSea(ctx, width, height, swellOffset) {
  const gradient = ctx.createLinearGradient(0, SKY_HEIGHT, 0, height);
  gradient.addColorStop(0, PALETTE.sea);
  gradient.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, SKY_HEIGHT, width, height - SKY_HEIGHT);
  drawChartGrid(ctx, width, height);
  drawSwell(ctx, width, height, swellOffset || 0);
}

function drawChartGrid(ctx, width, height) {
  ctx.strokeStyle = PALETTE.grid;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 1;
  for (let x = 80; x < width; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, SKY_HEIGHT);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = SKY_HEIGHT + 60; y < height; y += 120) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

// Short horizontal swell dashes, two depths so the sea reads in layers.
export function drawSwell(ctx, width, height, offset) {
  ctx.strokeStyle = PALETTE.swell;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5;
  for (let row = 0; row < 6; row += 1) {
    const y = 170 + row * 108;
    for (let col = 0; col < 8; col += 1) {
      const x = 40 + col * 165 + ((row % 2) * 60) + (offset % 40);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 42, y);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
