// Particles for the sandbox: falling sand grains that pile up, water drops
// that splash, dust puffs when things land, and explosion fire + debris.
import { FIELD_WIDTH, GROUND_Y, MAX_PARTICLES } from './config.js';

export const PARTICLE_SAND = 'sand';
export const PARTICLE_WATER = 'water';
export const PARTICLE_DUST = 'dust';
export const PARTICLE_FIRE = 'fire';
export const PARTICLE_DEBRIS = 'debris';
export const PARTICLE_SPLASH = 'splash';

export function createParticleSystem(random) {
  const particles = [];

  function add(kind, x, y, vx, vy, life, size, color, gravityScale) {
    if (particles.length >= MAX_PARTICLES) particles.shift();
    particles.push({ kind, x, y, vx, vy, life, maxLife: life, size, color, gravityScale });
  }

  function spawnSand(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      add(PARTICLE_SAND, x + (random() - 0.5) * 26, y + (random() - 0.5) * 8,
        (random() - 0.5) * 30, 40 + random() * 60, 6, 3.5, random() > 0.5 ? '#f4d35e' : '#e9b949', 1);
    }
  }

  function spawnWater(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      add(PARTICLE_WATER, x + (random() - 0.5) * 26, y + (random() - 0.5) * 8,
        (random() - 0.5) * 40, 30 + random() * 60, 6, 4, random() > 0.5 ? '#4cc9f0' : '#3a86ff', 1);
    }
  }

  function spawnDust(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      add(PARTICLE_DUST, x + (random() - 0.5) * 60, y - random() * 8,
        (random() - 0.5) * 90, -20 - random() * 50, 0.7 + random() * 0.7, 6 + random() * 9, '#cbb9a0', -0.08);
    }
  }

  function spawnExplosion(x, y) {
    for (let i = 0; i < 46; i += 1) {
      const a = random() * Math.PI * 2;
      const sp = 120 + random() * 520;
      add(PARTICLE_FIRE, x, y, Math.cos(a) * sp, Math.sin(a) * sp - 80,
        0.4 + random() * 0.5, 5 + random() * 9, ['#ffd93d', '#ff8c42', '#ef476f'][Math.floor(random() * 3)], 0.25);
    }
    for (let i = 0; i < 26; i += 1) {
      const a = random() * Math.PI * 2;
      const sp = 200 + random() * 620;
      add(PARTICLE_DEBRIS, x, y, Math.cos(a) * sp, Math.sin(a) * sp - 160,
        1 + random() * 1.2, 3 + random() * 6, ['#5a4a3a', '#8a6d4f', '#37415c'][Math.floor(random() * 3)], 1);
    }
  }

  function spawnTrail(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      add(PARTICLE_DUST, x + (random() - 0.5) * 22, y + (random() - 0.5) * 22,
        -60 - random() * 80, (random() - 0.5) * 40, 0.5 + random() * 0.5, 5 + random() * 7, '#d8c9ae', -0.05);
    }
  }

  function spawnSplash(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      add(PARTICLE_SPLASH, x + (random() - 0.5) * 30, y,
        (random() - 0.5) * 160, -120 - random() * 160, 0.5 + random() * 0.4, 3.5, '#7fdcff', 1);
    }
  }

  function step(dt) {
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.vy += 900 * p.gravityScale * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === PARTICLE_SAND || p.kind === PARTICLE_WATER) {
        // Grains settle on the ground and jitter sideways into a pile.
        if (p.y > GROUND_Y - 4) {
          p.y = GROUND_Y - 2 - (i % 7);
          p.vy = 0; p.vx *= 0.6;
          p.life = Math.min(p.life, 2.5);
        }
      } else if (p.y > GROUND_Y) {
        p.y = GROUND_Y; p.vy *= -0.3; p.vx *= 0.7;
      }
      if (p.x < 0) p.x = 0;
      if (p.x > FIELD_WIDTH) p.x = FIELD_WIDTH;
    }
  }

  return { particles, spawnSand, spawnWater, spawnDust, spawnExplosion, spawnSplash, spawnTrail, step };
}
