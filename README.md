# Keeldusk — a pirate game of heel, cargo and cannon

Sail the charted dusk sea in the KEELDUSK, a three-sail ship whose heel bends
every cannon arc. Buy cacao at Copperlaw Reach (heavy cargo heels you over and
slows the guns), take the enemy's opening volley, answer with a broadside,
dump crates to level the guns, and close the voyage at the tally.

## Play

- **WASD** — helm (A/D heel, W/S speed)
- **SPACE** — fire the broadside
- **C** — dump cargo to level the guns
- **1 / 2 / 3** — pick a cargo at port, **ENTER** — buy it
- **D** — sail on to the next scene
- **R** — restart the voyage

## The voyage (canon)

GOLD 1,240 → 1,060 (−180 cacao) → 2,460 (+1,400 prize) → 2,860 (+640 cargo
−240 wages). Heel 14° → 20° → 9°. Wind NW 14 → W 18 kt. Hull 100% → 31%.
Ballast 44t/120t (37%) → 60t/120t (50%). Ports 2/6 · Kills 1 · Reload 4.1s.

## Build

Static files under `game/` — no build step, no network. Open `game/index.html`
in desktop Chrome, or serve it with any static server. Screenshots are renders
of the game's own code (`?shot=1..4` presets each shot's canonical state).

## Identity

KEELDUSK: violet dusk sky, amber horizon, deep indigo chart sea, parchment
panels, gold arcs. One ship, one name: `SHIP_NAME` in `game/src/tokens.js`.
