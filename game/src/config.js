// World constants, palette and tool definitions for Boom Blocks.
// Everything visual and physical that more than one module needs lives here.

export const FIELD_WIDTH = 1112;
export const FIELD_HEIGHT = 800;
export const GROUND_Y = 736;
export const GRAVITY = 1500; // px per second^2
export const STEP = 1 / 60;
export const MAX_BODIES = 260;
export const MAX_PARTICLES = 2600;

export const SKY_TOP = '#3a7bd5';
export const SKY_BOTTOM = '#aee7ff';
export const GROUND_COLOR = '#58a05c';
export const GROUND_DARK = '#3e7d42';

export const BOX_COLORS = ['#ffd93d', '#ff8c42', '#ef476f', '#06d6a0', '#4cc9f0', '#b388ff', '#ff6b6b', '#ffd166'];
export const BALL_COLORS = ['#ef476f', '#ffd93d', '#06d6a0', '#4cc9f0', '#ff8fab', '#ffa62b'];
export const PLANK_COLOR = '#b07a45';
export const PLANK_DARK = '#7d5527';
export const WHEEL_COLOR = '#37415c';
export const BOMB_COLOR = '#22223b';

export const EXPLOSION_RADIUS = 330;
export const EXPLOSION_POWER = 660;

export const TOOLS = {
  box: { label: 'Box', size: 44 },
  ball: { label: 'Ball', radius: 20 },
  plank: { label: 'Plank', width: 130, height: 18 },
  wheel: { label: 'Wheel', radius: 24 },
  bomb: { label: 'Bomb', radius: 22 },
  sand: { label: 'Sand' },
  water: { label: 'Water' },
  erase: { label: 'Eraser' },
};
