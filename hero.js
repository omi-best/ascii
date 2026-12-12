import { background, caustics } from 'asciify-engine/kit';

const backdrop = document.createElement('div');
backdrop.className = 'page-background';
backdrop.setAttribute('aria-hidden', 'true');
document.body.prepend(backdrop);

function mountBackground() {
  return background(backdrop, {
    preset: caustics,
    clear: false,
    palette: 'thermal-violet',
    cellSize: 16,
    speed: 0.6,
    tap: 'silk-sweep',
  });
}

let bg = mountBackground();

window.addEventListener('pagehide', () => bg.destroy());

window.addEventListener('pageshow', (event) => {
  if (event.persisted) bg = mountBackground();
});