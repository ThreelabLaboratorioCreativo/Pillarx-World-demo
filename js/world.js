// ═══════════════════════════════════════════
// WORLD — PixiJS app, layers, iso grid
// ═══════════════════════════════════════════

const WORLD_W = 900;
const WORLD_H = 700;
const TILE_W  = 80;
const TILE_H  = 40;

const C = {
  violet:  0x614DEF,
  violet2: 0x7B6BF2,
  green:   0x47D17F,
  orange:  0xF4530C,
  yellow:  0xF0EC57,
  pink:    0xF48CF1,
  black:   0x060611,
  white:   0xEFEFEF,
};

// ── PIXI APP ──────────────────────────────
const app = new PIXI.Application({
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: 0xEAEAF0,
  antialias: true,
  resolution: window.devicePixelRatio || 1,
  autoDensity: true,
});
document.body.appendChild(app.view);

// ── WORLD CONTAINER ───────────────────────
const world = new PIXI.Container();
world.sortableChildren = true;
app.stage.addChild(world);

// Single source of truth: the world's (0,0) sits at the center of the screen.
const SCREEN_CENTER_X = window.innerWidth  / 2;
const SCREEN_CENTER_Y = window.innerHeight / 2;
world.x = SCREEN_CENTER_X;
world.y = SCREEN_CENTER_Y;

// ── LAYERS ───────────────────────────────
const layerGround  = new PIXI.Container();
layerGround.zIndex = 0;

// Single sorted layer for buildings + characters (depth sorting fix)
const layerObjects = new PIXI.Container();
layerObjects.sortableChildren = true;
layerObjects.zIndex = 1;

world.addChild(layerGround, layerObjects);

// ── ISO HELPER ───────────────────────────
function isoPos(gx, gy) {
  return {
    x: (gx - gy) * (TILE_W / 2),
    y: (gx + gy) * (TILE_H / 2),
  };
}

// ── GROUND BACKGROUND ─────────────────────
// Loads the designer's background PNG, centered so that the
// canvas center (1250, 700 in the 2500x1400 file) lands on world (0,0).
function drawGround() {
  const texture  = PIXI.Texture.from('assets/Fondo_pillar.png');
  const bg       = new PIXI.Sprite(texture);
  bg.anchor.set(0.5, 0.5);
  bg.x = 0;
  bg.y = 0;
  bg.scale.set(1); // ← aquí controlo qué tan grande se ve el fondo
  layerGround.addChild(bg);
}

// ── RESIZE ───────────────────────────────
window.addEventListener('resize', () => {
  app.renderer.resize(window.innerWidth, window.innerHeight);
});
