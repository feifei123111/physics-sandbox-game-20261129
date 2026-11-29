// Canvas renderer: sky, hills, ground, every body shape, particles and the
// HUD banner. Bright flat colours and bold outlines so scenes read at a glance.
import { FIELD_HEIGHT, FIELD_WIDTH, GROUND_COLOR, GROUND_DARK, GROUND_Y, SKY_BOTTOM, SKY_TOP } from './config.js';
import { PARTICLE_DEBRIS, PARTICLE_DUST, PARTICLE_FIRE, PARTICLE_SAND, PARTICLE_SPLASH, PARTICLE_WATER } from './particle-system.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  function drawBackground() {
    const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    grad.addColorStop(0, SKY_TOP);
    grad.addColorStop(1, SKY_BOTTOM);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, FIELD_WIDTH, GROUND_Y);
    // Sun and clouds.
    ctx.fillStyle = '#fff3a6';
    ctx.beginPath(); ctx.arc(1010, 84, 42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    drawCloud(210, 92); drawCloud(560, 58); drawCloud(830, 130);
    // Rolling hills.
    ctx.fillStyle = '#8fd18b';
    ctx.beginPath(); ctx.ellipse(240, GROUND_Y, 340, 90, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(880, GROUND_Y, 380, 110, 0, Math.PI, Math.PI * 2); ctx.fill();
    // Ground.
    ctx.fillStyle = GROUND_COLOR;
    ctx.fillRect(0, GROUND_Y, FIELD_WIDTH, FIELD_HEIGHT - GROUND_Y);
    ctx.fillStyle = GROUND_DARK;
    ctx.fillRect(0, GROUND_Y, FIELD_WIDTH, 8);
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    for (let x = 26; x < FIELD_WIDTH; x += 74) ctx.fillRect(x, GROUND_Y + 30, 30, 6);
  }

  function drawCloud(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.arc(x + 30, y + 4, 20, 0, Math.PI * 2);
    ctx.arc(x - 30, y + 6, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBody(body) {
    ctx.save();
    ctx.translate(body.x, body.y);
    ctx.rotate(body.angle);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(16,20,44,0.85)';
    if (body.kind === 'box' || body.kind === 'static') {
      const w = body.halfWidth * 2, h = body.halfHeight * 2;
      ctx.fillStyle = body.color;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.moveTo(w / 2, -h / 2); ctx.lineTo(-w / 2, h / 2); ctx.stroke();
    } else if (body.kind === 'plank') {
      const w = body.halfWidth * 2, h = body.halfHeight * 2;
      ctx.fillStyle = body.color;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeStyle = 'rgba(16,20,44,0.85)'; ctx.lineWidth = 3;
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      for (let x = -w / 2 + 14; x < w / 2; x += 28) ctx.fillRect(x, -3, 4, 6);
    } else if (body.kind === 'ball' || body.kind === 'wheel' || body.kind === 'bomb') {
      const r = body.radius;
      ctx.fillStyle = body.color;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.stroke();
      if (body.kind === 'ball') {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.35, r * 0.28, 0, Math.PI * 2); ctx.fill();
      } else if (body.kind === 'wheel') {
        ctx.strokeStyle = '#e8ecff'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r);
        ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.moveTo(r * 0.7, -r * 0.7); ctx.lineTo(-r * 0.7, r * 0.7);
        ctx.stroke();
        ctx.fillStyle = '#ffd93d'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#ffd93d';
        ctx.fillRect(-3, -r - 10, 6, 10);
        ctx.fillStyle = '#ff8c42';
        ctx.beginPath(); ctx.arc(0, -r - 14, 6 + Math.sin(performance.now() / 90) * 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.35, r * 0.26, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawParticles(particles) {
    for (const p of particles) {
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.globalAlpha = p.kind === PARTICLE_DUST ? alpha * 0.5 : alpha;
      ctx.fillStyle = p.color;
      if (p.kind === PARTICLE_SAND) ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      else if (p.kind === PARTICLE_WATER || p.kind === PARTICLE_SPLASH) { ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); }
      else if (p.kind === PARTICLE_FIRE) { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * alpha + 1, 0, Math.PI * 2); ctx.fill(); }
      else if (p.kind === PARTICLE_DEBRIS) ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function drawDragHint(state) {
    if (state.bodies.length === 0) {
      ctx.fillStyle = 'rgba(16,20,44,0.65)';
      ctx.font = 'bold 26px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Pick a tool on the left and click here to build!', FIELD_WIDTH / 2, 330);
      ctx.textAlign = 'left';
    }
  }

  function drawBanner(text, counts) {
    ctx.fillStyle = 'rgba(16,20,44,0.78)';
    ctx.beginPath(); ctx.roundRect(14, 12, 520, 40, 10); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px Verdana, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(text, 28, 39);
    ctx.font = 'bold 15px Verdana, sans-serif';
    ctx.fillStyle = '#ffd93d';
    ctx.textAlign = 'right';
    ctx.fillText(`parts: ${counts.bodies}   particles: ${counts.particles}`, FIELD_WIDTH - 18, 39);
    ctx.textAlign = 'left';
  }

  function draw(state, bannerText) {
    drawBackground();
    drawParticles(state.particles.particles);
    for (const body of state.bodies) drawBody(body);
    drawDragHint(state);
    drawBanner(bannerText, { bodies: state.bodies.length, particles: state.particles.particles.length });
  }

  return { draw };
}
