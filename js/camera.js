// ═══════════════════════════════════════════
// CAMERA — Pan, zoom, bounds
// ═══════════════════════════════════════════

let isDragging   = false;
let dragStart    = { x: 0, y: 0 };
let worldStart   = { x: 0, y: 0 };
let dragDistance = 0;

const ZOOM_MIN   = 0.9;
const ZOOM_MAX   = 1.5;
const ZOOM_STEP  = 0.12;

let targetZoom  = 1.2;
let currentZoom = 1.2;
world.scale.set(currentZoom);

// ── PAN ───────────────────────────────────
function getWorldBounds() {
  const halfW = WORLD_W / 2;
  const halfH = WORLD_H / 2;

  const marginX = window.innerWidth  * 0.1;
  const marginY = window.innerHeight * 0.1;

  return {
    maxX:  SCREEN_CENTER_X + halfW + marginX,
    minX:  SCREEN_CENTER_X - halfW - marginX,
    maxY:  SCREEN_CENTER_Y + halfH + marginY,
    minY:  SCREEN_CENTER_Y - halfH - marginY,
  };
}

function clampWorld() {
  const b = getWorldBounds();
  world.x = Math.min(b.maxX, Math.max(b.minX, world.x));
  world.y = Math.min(b.maxY, Math.max(b.minY, world.y));
}

app.view.addEventListener('mousedown', (e) => {
  isDragging   = true;
  dragDistance = 0;
  dragStart    = { x: e.clientX, y: e.clientY };
  worldStart   = { x: world.x,   y: world.y };
  app.view.style.cursor = 'grabbing';
});

app.view.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  dragDistance = Math.abs(dx) + Math.abs(dy);
  world.x = worldStart.x + dx;
  world.y = worldStart.y + dy;
  clampWorld();
});

app.view.addEventListener('mouseup', () => {
  isDragging = false;
  app.view.style.cursor = 'default';
  setTimeout(() => { dragDistance = 0; }, 50);
});

app.view.addEventListener('mouseleave', () => {
  isDragging = false;
  app.view.style.cursor = 'default';
});

// ── ZOOM ─────────────────────────────────
function applyZoom(newTarget, pivotX, pivotY) {
  const ratio = newTarget / currentZoom;
  targetZoom  = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, newTarget));
  clampWorld();
  if (pivotX !== undefined) {
    world.x = pivotX - (pivotX - world.x) * ratio;
    world.y = pivotY - (pivotY - world.y) * ratio;
  }
}

app.view.addEventListener('wheel', (e) => {
  e.preventDefault();
  const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
  applyZoom(targetZoom + delta, e.clientX, e.clientY);
}, { passive: false });

// ── ZOOM BUTTONS ─────────────────────────
document.getElementById('btn-zoom-in').onclick = () => {
  applyZoom(targetZoom + 0.2,
    window.innerWidth / 2, window.innerHeight / 2);
};
document.getElementById('btn-zoom-out').onclick = () => {
  applyZoom(targetZoom - 0.2,
    window.innerWidth / 2, window.innerHeight / 2);
};
document.getElementById('btn-zoom-reset').onclick = () => {
  targetZoom  = 1.2;
  world.x     = SCREEN_CENTER_X;
  world.y     = SCREEN_CENTER_Y;
};

// ── SMOOTH ZOOM TICK ─────────────────────
function updateCamera() {
  currentZoom += (targetZoom - currentZoom) * 0.1;
  world.scale.set(currentZoom);
}
