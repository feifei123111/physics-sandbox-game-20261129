// Creates every spawnable body: boxes, balls, planks, wheels and bombs.
// Each body is a plain object the physics engine integrates; circles use
// their radius as both half-extents so one collision path serves all shapes.
import { BALL_COLORS, BOMB_COLOR, BOX_COLORS, PLANK_COLOR, WHEEL_COLOR } from './config.js';

let colorCursor = 0;
function nextColor(list) { const c = list[colorCursor % list.length]; colorCursor += 1; return c; }

function baseBody(kind, x, y, halfWidth, halfHeight, mass) {
  return {
    kind, x, y, vx: 0, vy: 0, angle: 0, angularVelocity: 0,
    halfWidth, halfHeight, mass, inverseMass: mass > 0 ? 1 / mass : 0,
    isStatic: false, restitution: 0.12, friction: 0.86, grounded: false,
    color: '#ffffff', label: '',
  };
}

export function createBox(x, y, size = 44) {
  const body = baseBody('box', x, y, size / 2, size / 2, 2);
  body.color = nextColor(BOX_COLORS);
  return body;
}

export function createBall(x, y, radius = 20) {
  const body = baseBody('ball', x, y, radius, radius, 1.2);
  body.color = nextColor(BALL_COLORS);
  body.restitution = 0.55;
  body.friction = 0.97;
  body.radius = radius;
  return body;
}

export function createPlank(x, y, width = 130, height = 18) {
  const body = baseBody('plank', x, y, width / 2, height / 2, 1.6);
  body.color = PLANK_COLOR;
  body.width = width; body.height = height;
  return body;
}

export function createWheel(x, y, radius = 24) {
  const body = baseBody('wheel', x, y, radius, radius, 1.4);
  body.color = WHEEL_COLOR;
  body.restitution = 0.3;
  body.friction = 0.99;
  body.radius = radius;
  return body;
}

export function createBomb(x, y, radius = 22) {
  const body = baseBody('bomb', x, y, radius, radius, 1.8);
  body.color = BOMB_COLOR;
  body.radius = radius;
  body.fuse = 0;
  return body;
}

export function createTriangleBlock(x, y, size = 40) {
  // A wedge drawn as a triangle but simulated as a light box: handy roof pieces.
  const body = baseBody('box', x, y, size / 2, size / 2, 1.1);
  body.color = '#c0392b';
  return body;
}

export function createStaticBlock(x, y, width, height, color) {
  const body = baseBody('static', x, y, width / 2, height / 2, 0);
  body.isStatic = true;
  body.color = color;
  body.width = width; body.height = height;
  return body;
}
