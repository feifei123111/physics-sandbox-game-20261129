// Wires the DOM toolbar: tool buttons select what the mouse spawns, scene
// buttons build a preset construction, and action buttons explode or clear.

export function createToolbar(hooks) {
  const buttons = document.querySelectorAll('.tool');
  function select(button) {
    buttons.forEach((b) => b.classList.remove('active'));
    if (button) button.classList.add('active');
  }
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.tool) { hooks.selectTool(button.dataset.tool); select(button); }
      else if (button.dataset.scene) hooks.buildScene(button.dataset.scene);
      else if (button.dataset.action === 'explode') hooks.explodeRandom();
      else if (button.dataset.action === 'clear') hooks.clearAll();
    });
  });
  const first = document.querySelector('[data-tool="box"]');
  select(first);
  // Number keys mirror the input handler: highlight the matching button too.
  window.addEventListener('keydown', (event) => {
    if (!event.code.startsWith('Digit')) return;
    const tools = ['box', 'ball', 'plank', 'wheel', 'bomb', 'sand', 'water', 'erase'];
    const pick = tools[Number(event.code.slice(5)) - 1];
    if (pick) select(document.querySelector(`[data-tool="${pick}"]`));
  });
  return { select };
}
