// state.js — one voyage state drives all four shots; every number comes from CANON.
import { CANON } from './tokens.js';

export function makeSailState() {
  return {
    phase: 'sail', gold: CANON.goldStart, hull: CANON.hullStart, heel: CANON.heelStart,
    speed: CANON.speedStart, wind: CANON.windStart, reload: CANON.reloadStart,
    ballastLabel: CANON.ballastStart, ballastPct: CANON.ballastStartPct,
    cacao: CANON.cacaoStart, powder: CANON.powderStart, crew: CANON.crew,
    ports: CANON.portsStart, kills: CANON.killsStart,
    picked: 0, bought: false, struck: false, dumped: false, enemyHull: 100,
  };
}

export function makePortState() {
  return { ...makeSailState(), phase: 'port', picked: 1 };
}

export function makeBattleState() {
  // After the port buy, the enemy's opening volley and our struck + dumped reply.
  return {
    ...makePortState(), phase: 'battle', bought: true,
    gold: CANON.goldAfterPrize, cacao: CANON.cacaoAfterDump, powder: CANON.powderAfterDump,
    hull: CANON.hullAfterHit, heel: CANON.heelDumped, speed: CANON.speedDumped,
    wind: CANON.windBattle, reload: CANON.reloadBattle, ports: CANON.portsBattle,
    ballastLabel: CANON.ballastDumped, ballastPct: CANON.ballastDumpedPct,
    struck: true, dumped: true, kills: CANON.killsBattle, enemyHull: CANON.enemyHull,
  };
}

export function makeTallyState() {
  return { ...makeBattleState(), phase: 'tally', gold: CANON.goldFinal };
}

export function presetForShot(shotNumber) {
  if (shotNumber === 2) return makePortState();
  if (shotNumber === 3) return makeBattleState();
  if (shotNumber === 4) return makeTallyState();
  return makeSailState();
}

// Buying CACAO at port: gold 1,240 -> 1,060, cacao 12 -> 24, heel 14 -> 20.
export function applyBuyCacao(state) {
  if (state.phase !== 'port' || state.bought) return state;
  return {
    ...state, bought: true, picked: 1, gold: CANON.goldAfterPort,
    cacao: CANON.cacaoLoaded, heel: CANON.heelLoaded, speed: CANON.speedLoaded,
  };
}

// Buying POWDER: faster reload; buying CREW: more hands, more wages.
export function applyBuyOther(state, pickNumber) {
  if (state.phase !== 'port' || state.bought) return state;
  const next = { ...state, bought: true, picked: pickNumber };
  if (pickNumber === 2) {
    next.gold = CANON.goldStart - 140;
    next.powder = CANON.powderStart + 8;
    next.reload = '1.6s';
  } else if (pickNumber === 3) {
    next.gold = CANON.goldStart - 200;
    next.crew = CANON.crew + 6;
    next.reload = '2.6s';
  }
  return next;
}

// Sailing on from port: the enemy opens fire first, hull 100 -> 31.
export function sailIntoBattle(state) {
  return {
    ...state, phase: 'battle', hull: CANON.hullAfterHit, heel: CANON.heelLoaded,
    speed: CANON.speedLoaded, wind: CANON.windBattle, reload: CANON.reloadBattle,
    ports: CANON.portsBattle,
  };
}

// Firing the broadside: prize +1,400g, one kill, enemy hull 42%.
export function applyFire(state) {
  if (state.phase !== 'battle' || state.struck) return state;
  return {
    ...state, struck: true, kills: CANON.killsBattle, enemyHull: CANON.enemyHull,
    gold: state.gold + CANON.prize,
  };
}

// Dumping cargo: 6 crates overboard, heel 20 -> 9, ballast 44t -> 60t.
export function applyDump(state) {
  if (state.phase !== 'battle' || state.dumped) return state;
  return {
    ...state, dumped: true, cacao: Math.max(0, state.cacao - 6),
    powder: Math.max(0, state.powder - 2), heel: CANON.heelDumped,
    speed: CANON.speedDumped, ballastLabel: CANON.ballastDumped,
    ballastPct: CANON.ballastDumpedPct,
  };
}

// Closing the voyage: cargo sold +640, wages -240, final gold 2,860.
export function closeVoyage(state) {
  return { ...state, phase: 'tally', gold: CANON.goldFinal };
}
