// Deterministic screenshot scenes behind ?scene=tower|collapse|flight|sand.
// Each scene builds a fixed construction, runs a fixed number of physics
// steps and leaves the world mid-action, ready for one rendered frame.
import { GROUND_Y, STEP } from './config.js';
import { applyExplosion, stepPhysics } from './physics-engine.js';
import { createBall, createBomb, createBox } from './body-factory.js';
import { buildBridge, buildCar, buildHouse, buildRamp, buildTower, dropColorBalls } from './scene-builder.js';

function runSteps(state, steps) {
  for (let i = 0; i < steps; i += 1) {
    stepPhysics(state.bodies, STEP);
    state.particles.step(STEP);
  }
}

export function stageTowerScene(state, random) {
  buildTower(state.bodies, 700);
  buildCar(state.bodies, 300);
  runSteps(state, 55);
  dropColorBalls(state.bodies, random, 7, 250);
  const extra = createBox(520, 180, 40); extra.vx = 40; state.bodies.push(extra);
  runSteps(state, 26);
  state.banner = '🏰 Tower + car — balls incoming!';
}

export function stageCollapseScene(state, random) {
  buildTower(state.bodies, 620);
  buildCar(state.bodies, 250);
  runSteps(state, 55);
  const bomb = createBomb(620, GROUND_Y - 24);
  state.bodies.push(bomb);
  applyExplosion(state.bodies, state.particles, 620, GROUND_Y - 20, 330, 620);
  state.bodies.splice(state.bodies.indexOf(bomb), 1);
  state.particles.spawnDust(620, GROUND_Y, 22);
  runSteps(state, 34);
  state.banner = '💥 BOOM! The tower is coming down!';
}

export function stageFlightScene(state, random) {
  buildRamp(state.bodies, 210);
  const car = buildCar(state.bodies, 330);
  runSteps(state, 20);
  // A charge under the rear launches the whole car up and to the right.
  applyExplosion(state.bodies, state.particles, 235, GROUND_Y - 6, 300, 560);
  for (const body of state.bodies) {
    if (!body.isStatic) { body.vx += 150; body.vy -= 60; }
  }
  runSteps(state, 17);
  // Dust and debris trail streaming behind the airborne car.
  state.particles.spawnTrail(430, 470, 12);
  state.particles.spawnDust(360, 520, 8);
  const ball = createBall(880, 200, 18); ball.vx = -120; state.bodies.push(ball);
  state.banner = '🚀 Launched! The car is airborne!';
  return car;
}

export function stageSandScene(state, random) {
  buildBridge(state.bodies, 620);
  buildHouse(state.bodies, 250);
  runSteps(state, 50);
  // A ball resting on the bridge deck: the player's finished crossing.
  const ball = createBall(620, GROUND_Y - 130, 18);
  state.bodies.push(ball);
  for (let i = 0; i < 46; i += 1) {
    state.particles.spawnSand(430 + (i % 5) * 6, 60 + i * 4, 3);
    state.particles.spawnWater(820 + (i % 5) * 6, 60 + i * 4, 3);
    if (i % 6 === 0) { stepPhysics(state.bodies, STEP); state.particles.step(STEP); }
  }
  runSteps(state, 22);
  state.particles.spawnSplash(820, GROUND_Y - 6, 10);
  state.banner = '🏠 House + bridge — sand & water pouring!';
}

export function stageScene(name, state, random) {
  if (name === 'collapse') stageCollapseScene(state, random);
  else if (name === 'flight') stageFlightScene(state, random);
  else if (name === 'sand') stageSandScene(state, random);
  else stageTowerScene(state, random);
}
