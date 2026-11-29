[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/feifei123111/physics-sandbox-game-20261129/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/feifei123111/physics-sandbox-game-20261129/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

# Boom Blocks — Physics Sandbox

A bright, build-it-and-blow-it-up physics sandbox that runs entirely in the
browser from static files. Stack boxes, balls, planks and wheels into towers,
cars and houses with a hand-rolled rigid-body engine, pour sand and water,
then detonate bombs and watch your construction tumble, fly and splash.

## How to play

- **Pick a tool** on the left toolbar: Box, Ball, Plank, Wheel, Bomb, Sand,
  Water or Eraser (number keys 1–8 work too).
- **Click or drag** on the field to spawn parts; **drag any part** to grab
  and fling it.
- **One-click builds**: Build Tower, Build Car and Build House drop a ready
  construction into the world.
- **BOOM!** detonates an explosion; clicking a placed bomb sets it off.
  Space = explosion, C = clear the field.

## Screenshots

The four shots in `screenshots/` are deterministic scenes rendered by the
game itself — open `game/index.html?scene=tower|collapse|flight|sand`:

1. `01-cover.jpg` — a finished tower and car, with coloured balls raining in.
2. `02-collapse.jpg` — the tower mid-collapse after a bomb at its base.
3. `03-flight.jpg` — the car launched airborne off the ramp, debris trailing.
4. `04-sand.jpg` — sand and water pouring over a player-built house and bridge.

## Tech structure

Plain ES modules under `game/src/`, no build step and no dependencies:

- `physics-engine.js` — gravity, integration, collision, explosions
- `particle-system.js` — sand, water, dust, fire and debris particles
- `body-factory.js` — boxes, balls, planks, wheels, bombs
- `scene-builder.js` — tower / car / house / bridge / ramp presets
- `demo-scenes.js` — the deterministic `?scene=` screenshot scenes
- `renderer.js`, `toolbar.js`, `input-handler.js`, `config.js`, `random.js`
- `main.js` — boot, the fixed-step loop, and the screenshot mode

Run it with any static file server, e.g. `python3 -m http.server` inside
`game/`, then open `http://localhost:8000`. Everything loads from `game/`
itself — no network requests, no build step, works fully offline once served.

MIT licensed — see `LICENSE`.
