// Boom Blocks entry point. Two modes:
//  - Interactive: a fixed-step loop reads input, steps physics and paints.
//  - Screenshot (?scene=tower|collapse|flight|sand): build the named demo
//    scene, run a fixed number of steps, paint one frame, set __shotReady,
//    and never start the animation loop, so the frame is deterministic.
import { STEP } from './config.js';
import { applyExplosion, stepPhysics } from './physics-engine.js';
import { createParticleSystem } from './particle-system.js';
import { createRandom } from './random.js';
import { createRenderer } from './renderer.js';
import { createInputHandler } from './input-handler.js';
import { createToolbar } from './toolbar.js';
import { stageScene } from './demo-scenes.js';
import { buildCar, buildHouse, buildTower } from './scene-builder.js';
import { createBomb } from './body-factory.js';

const params = new URLSearchParams(window.location.search);
const sceneName = params.get('scene');
const canvas = document.getElementById('game');
const status = document.getElementById('status');
const random = createRandom(20261129);

const state = {
  bodies: [],
  particles: createParticleSystem(random),
  banner: 'Build something, then blow it up!',
};

const renderer = createRenderer(canvas);

function detonate(bomb) {
  const index = state.bodies.indexOf(bomb);
  if (index >= 0) state.bodies.splice(index, 1);
  applyExplosion(state.bodies, state.particles, bomb.x, bomb.y, 320, 640);
  state.banner = '💥 BOOM!';
}

function explodeRandom() {
  const x = 200 + random() * 700;
  const bomb = createBomb(x, 700);
  applyExplosion(state.bodies, state.particles, x, 716, 340, 680);
  state.particles.spawnDust(x, 730, 8);
  state.banner = '💥 BOOM!';
  return bomb;
}

function clearAll() {
  state.bodies.length = 0;
  state.banner = 'Cleared! Build something new.';
}

function buildScene(name) {
  if (name === 'tower') { buildTower(state.bodies, 620); state.banner = '🏰 Tower built!'; }
  else if (name === 'car') { buildCar(state.bodies, 400); state.banner = '🚗 Car built!'; }
  else if (name === 'house') { buildHouse(state.bodies, 400); state.banner = '🏠 House built!'; }
}

if (sceneName) {
  stageScene(sceneName, state, random);
  renderer.draw(state, state.banner);
  window.__shotReady = true;
  if (status) status.textContent = `Scene ${sceneName} ready.`;
} else {
  buildTower(state.bodies, 720);
  buildCar(state.bodies, 300);
  const hooks = {
    detonate,
    explodeRandom,
    clearAll,
    buildScene,
    selectTool(tool) { input.setTool(tool); },
  };
  const input = createInputHandler(canvas, state, hooks);
  createToolbar(hooks);
  let accumulator = 0;
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, 0.25);
    last = now;
    while (accumulator >= STEP) {
      stepPhysics(state.bodies, STEP);
      state.particles.step(STEP);
      accumulator -= STEP;
    }
    renderer.draw(state, state.banner);
  }
  requestAnimationFrame(frame);
  if (status) status.textContent = 'Boom Blocks sandbox running.';
}
