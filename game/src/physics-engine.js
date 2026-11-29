// A small hand-rolled rigid-body engine: gravity, integration, ground and
// wall contact, and pairwise box/circle collision with positional correction,
// friction and a little spin so stacks tumble believably when they fall.
import { FIELD_WIDTH, GROUND_Y, GRAVITY } from './config.js';

export function integrateBody(body, dt) {
  if (body.isStatic) return;
  body.vy += GRAVITY * dt;
  body.vx *= 0.999;
  body.x += body.vx * dt;
  body.y += body.vy * dt;
  body.angle += body.angularVelocity * dt;
  body.angularVelocity *= 0.995;
}

export function collideWithBounds(body) {
  const hw = body.halfWidth;
  const hh = body.halfHeight;
  if (body.y + hh > GROUND_Y) {
    body.y = GROUND_Y - hh;
    if (body.vy > 40) body.vy = -body.vy * body.restitution;
    else body.vy = 0;
    body.vx *= body.friction;
    body.angularVelocity *= 0.8;
    body.grounded = true;
  }
  if (body.y - hh < 0) { body.y = hh; body.vy = Math.abs(body.vy) * 0.3; }
  if (body.x - hw < 0) { body.x = hw; body.vx = Math.abs(body.vx) * 0.4; }
  if (body.x + hw > FIELD_WIDTH) { body.x = FIELD_WIDTH - hw; body.vx = -Math.abs(body.vx) * 0.4; }
}

function overlap(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const px = a.halfWidth + b.halfWidth - Math.abs(dx);
  const py = a.halfHeight + b.halfHeight - Math.abs(dy);
  return { dx, dy, px, py };
}

export function collidePair(a, b) {
  if (a.isStatic && b.isStatic) return;
  const { dx, dy, px, py } = overlap(a, b);
  if (px <= 0 || py <= 0) return;
  // Resolve along the smaller penetration axis.
  let nx = 0, ny = 0, depth = 0;
  if (px < py) { nx = dx >= 0 ? 1 : -1; depth = px; }
  else { ny = dy >= 0 ? 1 : -1; depth = py; }
  const totalInverse = (a.isStatic ? 0 : a.inverseMass) + (b.isStatic ? 0 : b.inverseMass);
  if (totalInverse === 0) return;
  const shareA = a.isStatic ? 0 : a.inverseMass / totalInverse;
  const shareB = b.isStatic ? 0 : b.inverseMass / totalInverse;
  a.x -= nx * depth * shareA; a.y -= ny * depth * shareA;
  b.x += nx * depth * shareB; b.y += ny * depth * shareB;
  // Exchange a portion of the relative velocity along the normal.
  const rvx = b.vx - a.vx;
  const rvy = b.vy - a.vy;
  const vn = rvx * nx + rvy * ny;
  if (vn < 0) {
    const restitution = Math.max(a.restitution, b.restitution);
    const impulse = -(1 + restitution) * vn / totalInverse;
    if (!a.isStatic) { a.vx -= impulse * nx * a.inverseMass; a.vy -= impulse * ny * a.inverseMass; }
    if (!b.isStatic) { b.vx += impulse * nx * b.inverseMass; b.vy += impulse * ny * b.inverseMass; }
    // Sideways contact spins boxes a touch and bleeds speed as friction.
    if (ny !== 0) {
      const spin = (rvx * ny) * 0.004;
      if (!a.isStatic) { a.angularVelocity -= spin; a.vx *= 0.94; }
      if (!b.isStatic) { b.angularVelocity += spin; b.vx *= 0.94; }
      if (Math.abs(vn) < 60) { if (!a.isStatic) a.vy *= 0.6; if (!b.isStatic) b.vy *= 0.6; }
    }
  }
}

export function stepPhysics(bodies, dt) {
  for (const body of bodies) body.grounded = false;
  for (const body of bodies) integrateBody(body, dt);
  for (let pass = 0; pass < 3; pass += 1) {
    for (let i = 0; i < bodies.length; i += 1) {
      for (let j = i + 1; j < bodies.length; j += 1) collidePair(bodies[i], bodies[j]);
    }
    for (const body of bodies) collideWithBounds(body);
  }
}

export function applyExplosion(bodies, particles, cx, cy, radius, power) {
  for (const body of bodies) {
    if (body.isStatic) continue;
    const dx = body.x - cx;
    const dy = body.y - cy;
    const dist = Math.max(24, Math.hypot(dx, dy));
    if (dist > radius) continue;
    const force = power * (1 - dist / radius);
    body.vx += (dx / dist) * force;
    body.vy += (dy / dist) * force - force * 0.55;
    body.angularVelocity += (dx >= 0 ? 1 : -1) * force * 0.006;
  }
  if (particles) particles.spawnExplosion(cx, cy);
}
