// Preset constructions the player can spawn with one click: a tall tower,
// a little car with spinning wheels, a house, and a bridge. These are the
// "visible results of construction" the sandbox is about.
import { GROUND_Y } from './config.js';
import { createBall, createBomb, createBox, createPlank, createStaticBlock, createWheel } from './body-factory.js';

export function buildTower(bodies, baseX) {
  const size = 46;
  const rows = 7;
  for (let row = 0; row < rows; row += 1) {
    const y = GROUND_Y - size / 2 - row * (size + 1);
    if (row % 2 === 0) {
      bodies.push(createBox(baseX - size / 2 - 1, y, size));
      bodies.push(createBox(baseX + size / 2 + 1, y, size));
    } else {
      bodies.push(createBox(baseX, y, size));
      bodies.push(createBox(baseX - size - 2, y, size));
      bodies.push(createBox(baseX + size + 2, y, size));
    }
  }
  const topY = GROUND_Y - rows * (size + 1) - 10;
  bodies.push(createPlank(baseX, topY, 170, 16));
  const ball = createBall(baseX, topY - 30, 17);
  bodies.push(ball);
  return { topY };
}

export function buildCar(bodies, baseX) {
  const floorY = GROUND_Y;
  const wheelR = 24;
  const rear = createWheel(baseX - 52, floorY - wheelR, wheelR);
  const front = createWheel(baseX + 52, floorY - wheelR, wheelR);
  bodies.push(rear, front);
  const chassis = createPlank(baseX, floorY - wheelR * 2 - 4, 168, 18);
  chassis.color = '#ef476f';
  bodies.push(chassis);
  const cabin = createBox(baseX - 6, floorY - wheelR * 2 - 36, 56);
  cabin.color = '#ffd93d';
  bodies.push(cabin);
  const nose = createBox(baseX + 62, floorY - wheelR * 2 - 24, 34);
  nose.color = '#ff8c42';
  bodies.push(nose);
  return { rear, front, chassis };
}

export function buildHouse(bodies, baseX) {
  const size = 46;
  const wallY = GROUND_Y - size / 2;
  bodies.push(createBox(baseX - 70, wallY, size));
  bodies.push(createBox(baseX + 70, wallY, size));
  bodies.push(createBox(baseX - 70, wallY - size - 1, size));
  bodies.push(createBox(baseX + 70, wallY - size - 1, size));
  const roofY = GROUND_Y - size * 2 - 16;
  const roof = createPlank(baseX, roofY, 230, 16);
  roof.color = '#c0392b';
  bodies.push(roof);
  const chimney = createBox(baseX + 56, roofY - 26, 26);
  chimney.color = '#8a6d4f';
  bodies.push(chimney);
  return { roofY };
}

export function buildBridge(bodies, baseX) {
  const pillarH = 92;
  bodies.push(createStaticBlock(baseX - 120, GROUND_Y - pillarH / 2, 26, pillarH, '#7f8c9b'));
  bodies.push(createStaticBlock(baseX + 120, GROUND_Y - pillarH / 2, 26, pillarH, '#7f8c9b'));
  const deckY = GROUND_Y - pillarH - 9;
  bodies.push(createPlank(baseX - 84, deckY, 150, 18));
  bodies.push(createPlank(baseX + 84, deckY, 150, 18));
  bodies.push(createPlank(baseX, deckY, 60, 18));
  return { deckY };
}

export function buildRamp(bodies, baseX) {
  bodies.push(createStaticBlock(baseX, GROUND_Y - 20, 200, 40, '#8a6d4f'));
  bodies.push(createStaticBlock(baseX - 40, GROUND_Y - 58, 120, 36, '#9c7a52'));
  bodies.push(createStaticBlock(baseX - 70, GROUND_Y - 92, 60, 32, '#ab8759'));
  return {};
}

export function dropColorBalls(bodies, random, count, yBase) {
  for (let i = 0; i < count; i += 1) {
    const ball = createBall(180 + random() * 760, yBase - random() * 130, 14 + random() * 10);
    ball.vx = (random() - 0.5) * 60;
    bodies.push(ball);
  }
}

export function placeBombRow(bodies, x, y) {
  bodies.push(createBomb(x, y));
}

export function buildPyramid(bodies, baseX) {
  const size = 44;
  for (let row = 0; row < 3; row += 1) {
    const count = 3 - row;
    const y = GROUND_Y - size / 2 - row * (size + 1);
    for (let i = 0; i < count; i += 1) {
      bodies.push(createBox(baseX + (i - (count - 1) / 2) * (size + 2), y, size));
    }
  }
  return {};
}
