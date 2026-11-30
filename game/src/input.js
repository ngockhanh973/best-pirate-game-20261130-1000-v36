// input.js — keyboard and mouse: helm, fire, dump, pick, buy, sail on, restart.
// Every key the brief promises works on the live game, not only in presets.
import {
  makeSailState, applyBuyCacao, applyBuyOther, sailIntoBattle,
  applyFire, applyDump, closeVoyage,
} from './state.js';

export function bindInput(canvas, voyage) {
  window.addEventListener('keydown', (event) => {
    if (handleKey(voyage, event.key)) event.preventDefault();
  });
  canvas.addEventListener('click', (event) => handleClick(voyage, event));
}

function handleKey(voyage, key) {
  const state = voyage.state;
  const lower = key.length === 1 ? key.toLowerCase() : key;
  if (lower === 'r') {
    voyage.state = makeSailState();
    voyage.render();
    return true;
  }
  if (state.phase === 'sail') {
    if (lower === 'a') voyage.state = { ...state, heel: Math.min(22, state.heel + 1) };
    else if (lower === 'd') voyage.state = { ...state, phase: 'port', picked: 1 };
    else if (lower === 'w') voyage.state = { ...state, speed: Math.min(11, +(state.speed + 0.2).toFixed(1)) };
    else if (lower === 's') voyage.state = { ...state, speed: Math.max(6, +(state.speed - 0.2).toFixed(1)) };
    else if (key === 'Enter') voyage.state = { ...state, phase: 'port', picked: 1 };
    else return false;
    voyage.render();
    return true;
  }
  if (state.phase === 'port') {
    if (lower === '1' || lower === '2' || lower === '3') {
      voyage.state = { ...state, picked: Number(lower) };
    } else if (key === 'Enter') {
      voyage.state = state.picked === 1 ? applyBuyCacao(state) : applyBuyOther(state, state.picked);
    } else if (lower === 'd') {
      voyage.state = sailIntoBattle(state.bought ? state : applyBuyCacao(state));
    } else return false;
    voyage.render();
    return true;
  }
  if (state.phase === 'battle') {
    if (key === ' ') voyage.state = applyFire(state);
    else if (lower === 'c') voyage.state = applyDump(state);
    else if (lower === 'a') voyage.state = { ...state, heel: Math.min(22, state.heel + 1) };
    else if (lower === 'd' || key === 'Enter') {
      if (state.struck && state.dumped) voyage.state = closeVoyage(state);
      else return false;
    } else return false;
    voyage.render();
    return true;
  }
  if (state.phase === 'tally') {
    if (lower === '1' || lower === '2' || lower === '3' || key === 'Enter') {
      voyage.state = makeSailState();
      voyage.render();
      return true;
    }
    return false;
  }
  return false;
}

// Mouse: pick a cargo card, or press SAIL ON to leave port.
function handleClick(voyage, event) {
  const state = voyage.state;
  if (state.phase !== 'port') return;
  const rect = event.target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  for (let i = 0; i < 3; i += 1) {
    if (x >= 140 + i * 350 && x <= 440 + i * 350 && y >= 210 && y <= 560) {
      voyage.state = { ...state, picked: i + 1 };
      voyage.render();
      return;
    }
  }
  if (x >= 895 && x <= 1045 && y >= 712 && y <= 746) {
    voyage.state = sailIntoBattle(state.bought ? state : applyBuyCacao(state));
    voyage.render();
  }
}
