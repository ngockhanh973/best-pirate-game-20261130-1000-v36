// tokens.js — KEELDUSK identity: every colour, font and canon number in one place.
// A dusk chart-table: violet dusk sky, amber horizon, deep indigo sea, parchment panels.
// Boldness lives in exactly one place: the big player ship and its gold cannon arc.
export const IDENTITY = 'KEELDUSK';
export const SHIP_NAME = 'KEELDUSK';
export const FOOTER_IDENTITY = 'CHART OF THE SIX PORTS — KEELDUSK';

export const PALETTE = {
  skyTop: '#2E1B52',
  skyMid: '#5B2A5E',
  horizon: '#E07B39',
  horizonGlow: '#F2A65A',
  sea: '#173A52',
  seaDeep: '#0F2A3E',
  grid: '#2A5A74',
  swell: '#3E7CA3',
  parchment: '#F4E7C8',
  parchmentDark: '#E8D5A8',
  ink: '#241A12',
  inkSoft: '#4A3626',
  gold: '#E8A93C',
  goldArc: '#FFC21C',
  red: '#C0392B',
  redBright: '#E0533D',
  redArc: '#E8402F',
  sail: '#F3E6C8',
  sailShade: '#D9C49A',
  hull: '#5A3A1E',
  hullDark: '#3C2510',
  mast: '#2E1D0E',
  enemyDark: '#7E1B1B',
  enemyBright: '#D94F3D',
  teal: '#2E7D6B',
  moon: '#F6EED6',
  crater: '#C9B58A',
  cream: '#F6EFDD',
  white: '#FFFFFF',
};

export const FONT_DISPLAY = "Georgia, 'Times New Roman', serif";
export const FONT_BODY = "Georgia, 'Times New Roman', serif";
export const FONT_SMALL = "Verdana, Geneva, sans-serif";

// Canon — the voyage's numbers, never hard-coded where they are drawn.
export const CANON = {
  goldStart: 1240,
  goldAfterPort: 1060,
  goldAfterPrize: 2460,
  goldFinal: 2860,
  prize: 1400,
  cargoSold: 640,
  wages: 240,
  portCost: 180,
  hullStart: 100,
  hullAfterHit: 31,
  heelStart: 14,
  heelLoaded: 20,
  heelDumped: 9,
  speedStart: 9.2,
  speedLoaded: 7.8,
  speedDumped: 8.4,
  windStart: 'NW 14',
  windBattle: 'W 18',
  reloadStart: '3.6s',
  reloadBattle: '4.1s',
  ballastStart: '44t / 120t',
  ballastStartPct: 37,
  ballastDumped: '60t / 120t',
  ballastDumpedPct: 50,
  cacaoStart: 12,
  cacaoLoaded: 24,
  cacaoAfterDump: 18,
  powderStart: 8,
  powderAfterDump: 6,
  crew: 24,
  portsStart: '1/6',
  portsBattle: '2/6',
  killsStart: 0,
  killsBattle: 1,
  enemyHull: 42,
  enemyDistanceSail: '2.1 nm',
  enemyDistancePort: '4.5 nm',
};

export const PORTS = [
  { name: 'COPPERLAW', short: 'Copperlaw Reach' },
  { name: 'MARROW', short: 'Marrow Cay' },
  { name: 'GULLREST', short: 'Gullrest' },
  { name: 'SALTPIRE', short: 'Saltpire' },
  { name: 'WRECKBELL', short: 'Wreckbell Sound' },
  { name: 'BLACKTIDE', short: 'Blacktide' },
];

export const HINT_LINE = 'WASD HELM · SPACE FIRE · C DUMP';
