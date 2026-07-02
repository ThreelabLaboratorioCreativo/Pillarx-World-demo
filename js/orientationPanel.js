// ═══════════════════════════════════════════
// ORIENTATION PANEL — HTML overlay synced to the
// Orientation Gateway building's screen area.
// ═══════════════════════════════════════════

const ORIENTATION_SCREEN_RECT = {
  left:   0.2918,
  top:    0.2680,
  width:  0.4750,
  height: 0.3164,
};

const ORIENTATION_GX = 0;
const ORIENTATION_GY = 0;
// Mismo boost que buildings.js — si no se aplica aquí también,
// el panel HTML del botón "Start Orientation" queda desalineado
// del edificio (que ahora se dibuja más grande).
const ORIENTATION_SCALE = 0.314 * BUILDING_SCALE_BOOST;

// 🔧 REMOVIDO: ORIENTATION_VISIBLE_ZOOM_MIN / MAX ya no aplican.
// Eran del sistema de zoom manual anterior (el panel solo se mostraba
// si el usuario hacía zoom-in hasta cierto punto). Con la vista fija,
// currentZoom nunca vuelve a estar en ese rango (0.9–1.5), así que el
// panel se ocultaba siempre. Ahora se muestra sin depender del zoom.

const FONT_REFERENCE_WIDTH = 480;
const FONT_REFERENCE_SIZES = {
  title:   28,
  btnFont: 20,
  btnPadV: 8,
  btnPadH: 19,
};

let orientationTextureSize = null;

function initOrientationPanel() {
  const texture = PIXI.Texture.from('assets/Orientation_PillarX.png');
  if (texture.valid) {
    orientationTextureSize = { width: texture.width, height: texture.height };
  } else {
    texture.baseTexture.once('loaded', () => {
      orientationTextureSize = { width: texture.width, height: texture.height };
    });
  }
}

function updateOrientationPanelPosition() {
  const panelEl = document.getElementById('orientation-panel');
  if (!panelEl || !orientationTextureSize) return;

  const p = isoPos(ORIENTATION_GX, ORIENTATION_GY);
  const hoverOffset = (typeof orientationHoverOffset !== 'undefined') ? orientationHoverOffset : 0;
  const footY = p.y + hoverOffset;

  const visW = orientationTextureSize.width  * ORIENTATION_SCALE;
  const visH = orientationTextureSize.height * ORIENTATION_SCALE;

  const spriteLeftWorld = p.x - visW / 2;
  const spriteTopWorld  = footY - visH;

  const screenLeftWorld   = spriteLeftWorld + ORIENTATION_SCREEN_RECT.left   * visW;
  const screenTopWorld    = spriteTopWorld  + ORIENTATION_SCREEN_RECT.top    * visH;
  const screenWidthWorld  = ORIENTATION_SCREEN_RECT.width  * visW;
  const screenHeightWorld = ORIENTATION_SCREEN_RECT.height * visH;

  const screenLeftPx   = world.x + screenLeftWorld   * currentZoom;
  const screenTopPx    = world.y + screenTopWorld    * currentZoom;
  const screenWidthPx  = screenWidthWorld  * currentZoom;
  const screenHeightPx = screenHeightWorld * currentZoom;

  panelEl.style.left   = `${screenLeftPx}px`;
  panelEl.style.top    = `${screenTopPx}px`;
  panelEl.style.width  = `${screenWidthPx}px`;
  panelEl.style.height = `${screenHeightPx}px`;

  const fontScale = screenWidthPx / FONT_REFERENCE_WIDTH;

  const titleEl = document.getElementById('orientation-title');
  const btnEl   = document.getElementById('orientation-start-btn');

  if (titleEl) titleEl.style.fontSize = `${FONT_REFERENCE_SIZES.title * fontScale}px`;
  if (btnEl) {
    btnEl.style.fontSize = `${FONT_REFERENCE_SIZES.btnFont * fontScale}px`;
    btnEl.style.padding  = `${FONT_REFERENCE_SIZES.btnPadV * fontScale}px ${FONT_REFERENCE_SIZES.btnPadH * fontScale}px`;
  }

  // 🔧 Vista fija: el panel siempre está visible/interactivo,
  // ya no depende de un rango de zoom que el usuario ya no controla.
  panelEl.classList.add('visible');
  panelEl.classList.add('interactive');
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('orientation-start-btn');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const orientationData = BUILDINGS_DATA.find(b => b.data.name === 'Orientation Gateway').data;
      openPanel(orientationData);
    });
  }
});

initOrientationPanel();