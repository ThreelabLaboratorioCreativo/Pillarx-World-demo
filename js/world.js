// ═══════════════════════════════════════════
// WORLD — PixiJS app, layers, iso grid
// VISTA FIJA: sin pan ni zoom manual (mouse/scroll/botones).
// El zoom SÍ varía automáticamente según el tamaño de ventana (modo "cover"),
// pero el usuario nunca lo controla.
// ═══════════════════════════════════════════

const TILE_W  = 80;
const TILE_H  = 40;

// 🔧 ÚNICO KNOB para el tamaño de los edificios en pantalla.
// El fondo cubre la ventana con un zoom automático (currentZoom) que
// también encoge a los edificios porque comparten el mismo container.
// En vez de tocar los "scale" individuales de cada edificio en objects.js,
// se sube/baja este número para compensar y volver a verlos grandes.
// 1   = tamaño actual (edificios chicos, como en la última prueba)
// 2   = el doble de grande
// Prueba con distintos valores y recarga hasta que se vea bien.
const BUILDING_SCALE_BOOST = 2.0;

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

// ── CÁMARA FIJA — modo "cover" ─────────────
// Ya no hay pan ni zoom con el mouse/scroll. El fondo SIEMPRE llena toda la
// pantalla (como background-size: cover en CSS): se calcula el zoom exacto
// que se necesita según el tamaño real de la ventana de cada visitante
// (window.innerWidth/innerHeight), comparado contra el tamaño real del PNG
// de fondo. Así nunca se ve el borde de la imagen ni el gris de la app,
// sin importar el monitor.
const VERTICAL_OFFSET = -20; // ← sube (-) o baja (+) toda la composición en pantalla

// orientationPanel.js (y otros) leen esta variable cada frame para
// posicionarse — antes cambiaba con el scroll, ahora cambia con el
// tamaño de ventana (resize) y al cargar el fondo.
let currentZoom = 1;

function fitBackgroundCover(texture) {
  const scaleX = window.innerWidth  / texture.width;
  const scaleY = window.innerHeight / texture.height;
  currentZoom = Math.max(scaleX, scaleY); // "cover": el mayor ratio cubre TODO

  world.scale.set(currentZoom);
  world.x = window.innerWidth  / 2;
  world.y = window.innerHeight / 2 + VERTICAL_OFFSET;
}

// Posición inicial provisional (antes de que cargue el PNG), para que no
// quede en (0,0) un instante mientras carga la textura.
world.x = window.innerWidth  / 2;
world.y = window.innerHeight / 2 + VERTICAL_OFFSET;

// ── LAYERS ───────────────────────────────
const layerGround  = new PIXI.Container();
layerGround.zIndex = 0;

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
let bgTextureRef = null; // referencia al PNG de fondo, se usa también en resize

function drawGround() {
  const texture  = PIXI.Texture.from('assets/Fondo_pillar.png');
  const bg       = new PIXI.Sprite(texture);
  bg.anchor.set(0.5, 0.5);
  bg.x = 0;
  bg.y = 0;
  // Ya NO se fija bg.scale.set(1) a mano — el "cover" se encarga de
  // escalar TODO el world (fondo + edificios) junto, vía world.scale.
  layerGround.addChild(bg);

  bgTextureRef = texture;

  if (texture.valid) {
    fitBackgroundCover(texture);
  } else {
    texture.baseTexture.once('loaded', () => fitBackgroundCover(texture));
  }
}

// ── RESIZE ───────────────────────────────
// Al redimensionar, recalculamos el "cover" para que el fondo siga
// llenando toda la pantalla sin bordes, en cualquier tamaño de ventana.
window.addEventListener('resize', () => {
  app.renderer.resize(window.innerWidth, window.innerHeight);
  if (bgTextureRef && bgTextureRef.valid) {
    fitBackgroundCover(bgTextureRef);
  } else {
    world.x = window.innerWidth  / 2;
    world.y = window.innerHeight / 2 + VERTICAL_OFFSET;
  }
});