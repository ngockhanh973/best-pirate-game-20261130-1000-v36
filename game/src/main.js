// main.js — boot: one canvas, one voyage state, one render.
// ?shot=1..4 renders that shot's canonical preset once, deterministically,
// for screenshots. Without it, the game plays live with a breathing sea.
import { presetForShot, makeSailState } from './state.js';
import { drawShot } from './shots.js';
import { bindInput } from './input.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const shotNumber = Number(params.get('shot') || 0);
const voyage = {
  state: shotNumber >= 1 && shotNumber <= 4 ? presetForShot(shotNumber) : makeSailState(),
  render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawShot(ctx, voyage.state);
    window.__rendered = true;
  },
};

window.__voyage = voyage;
window.__rendered = false;
window.addEventListener('error', (event) => {
  window.__pageError = String(event.message || event.error || 'error');
});

bindInput(canvas, voyage);
voyage.render();

// Live play only: the sea breathes. Preset shots stay frozen for screenshots.
if (!shotNumber) {
  let frame = 0;
  const tick = () => {
    frame += 1;
    if (frame % 30 === 0) voyage.render();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
