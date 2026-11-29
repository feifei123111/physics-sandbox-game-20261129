// Mouse and keyboard control: click or drag on the field to spawn the
// selected tool, drag a body to grab and fling it, rain sand and water,
// erase bodies, and detonate bombs by clicking them.
import { MAX_BODIES } from './config.js';
import { createBall, createBomb, createBox, createPlank, createWheel } from './body-factory.js';

export function createInputHandler(canvas, state, hooks) {
  let tool = 'box';
  let dragging = null;
  let lastX = 0, lastY = 0;
  let pouring = false;

  function toField(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function bodyAt(x, y) {
    for (let i = state.bodies.length - 1; i >= 0; i -= 1) {
      const b = state.bodies[i];
      if (Math.abs(x - b.x) <= b.halfWidth + 4 && Math.abs(y - b.y) <= b.halfHeight + 4) return b;
    }
    return null;
  }

  function spawnAt(x, y) {
    if (state.bodies.length >= MAX_BODIES) return;
    if (tool === 'box') state.bodies.push(createBox(x, y));
    else if (tool === 'ball') state.bodies.push(createBall(x, y));
    else if (tool === 'plank') state.bodies.push(createPlank(x, y));
    else if (tool === 'wheel') state.bodies.push(createWheel(x, y));
    else if (tool === 'bomb') state.bodies.push(createBomb(x, y));
  }

  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = toField(event);
    lastX = x; lastY = y;
    const hit = bodyAt(x, y);
    if (tool === 'erase') {
      if (hit && !hit.isStatic) state.bodies.splice(state.bodies.indexOf(hit), 1);
      return;
    }
    if (hit && hit.kind === 'bomb') { hooks.detonate(hit); return; }
    if (tool === 'sand' || tool === 'water') { pouring = true; pourAt(x, y); return; }
    if (hit && !hit.isStatic) { dragging = hit; dragging.vx = 0; dragging.vy = 0; return; }
    spawnAt(x, y);
  });

  function pourAt(x, y) {
    if (tool === 'sand') state.particles.spawnSand(x, y, 5);
    else if (tool === 'water') { state.particles.spawnWater(x, y, 5); }
  }

  canvas.addEventListener('pointermove', (event) => {
    const { x, y } = toField(event);
    if (pouring) pourAt(x, y);
    if (dragging) {
      dragging.vx = (x - lastX) * 14;
      dragging.vy = (y - lastY) * 14;
      dragging.x = x; dragging.y = y;
      dragging.angularVelocity = (x - lastX) * 0.01;
    }
    lastX = x; lastY = y;
  });

  window.addEventListener('pointerup', () => { dragging = null; pouring = false; });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') { event.preventDefault(); hooks.explodeRandom(); }
    if (event.code === 'KeyC') hooks.clearAll();
    const digitTools = ['box', 'ball', 'plank', 'wheel', 'bomb', 'sand', 'water', 'erase'];
    if (event.code.startsWith('Digit')) {
      const pick = digitTools[Number(event.code.slice(5)) - 1];
      if (pick) hooks.selectTool(pick);
    }
  });

  return {
    setTool(next) { tool = next; },
    getTool() { return tool; },
  };
}
