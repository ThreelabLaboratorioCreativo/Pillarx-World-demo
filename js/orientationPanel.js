// ═══════════════════════════════════════════
// ORIENTATION PANEL — HTML overlay synced to the
// Orientation Gateway building's screen area.
// ═══════════════════════════════════════════

// Percentages of the building sprite's visible width/height
// where the dark screen sits, calculated from the designer's
// Illustrator coordinates (canvas 1400x1120):
//   left: 29.18%, top: 26.80%, width: 47.50%, height: 31.64%
const ORIENTATION_SCREEN_RECT = {
  left:   0.2918,
  top:    0.2680,
  width:  0.4750,
  height: 0.3164,
};

// Building data (must match objects.js entry for Orientation Gateway)
const ORIENTATION_GX = 0;
const ORIENTATION_GY = 0;
const ORIENTATION_SCALE = 0.314;

// Zoom range where the panel is visible (matches ZOOM_MIN/ZOOM_MAX in camera.js).
const ORIENTATION_VISIBLE_ZOOM_MIN = 0.9;
const ORIENTATION_VISIBLE_ZOOM_MAX = 1.5;

// Reference panel width (px) used to calibrate font sizes below.
const FONT_REFERENCE_WIDTH = 480;
const FONT_REFERENCE_SIZES = {
  title:   28,    // px — adjust this number to resize the "ORIENTATION" text
  btnFont: 20,  // px
  btnPadV: 8,     // px vertical padding
  btnPadH: 19,    // px horizontal padding
};

let orientationTextureSize = null; // { width, height } of Orientation_PillarX.png, filled once loaded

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

  // 1. Building foot position in world space, including the current
  //    hover elevation offset (so the panel rises together with the building).
  const p = isoPos(ORIENTATION_GX, ORIENTATION_GY);
  const hoverOffset = (typeof orientationHoverOffset !== 'undefined') ? orientationHoverOffset : 0;
  const footY = p.y + hoverOffset;

  // 2. Visible sprite size in world units (texture size * building scale)
  const visW = orientationTextureSize.width  * ORIENTATION_SCALE;
  const visH = orientationTextureSize.height * ORIENTATION_SCALE;

  // 3. Sprite top-left corner in world space (anchor is 0.5, 1.0 -> center-bottom)
  const spriteLeftWorld = p.x - visW / 2;
  const spriteTopWorld  = footY - visH;

  // 4. Screen rect (in world units) based on the designer's percentages
  const screenLeftWorld   = spriteLeftWorld + ORIENTATION_SCREEN_RECT.left   * visW;
  const screenTopWorld    = spriteTopWorld  + ORIENTATION_SCREEN_RECT.top    * visH;
  const screenWidthWorld  = ORIENTATION_SCREEN_RECT.width  * visW;
  const screenHeightWorld = ORIENTATION_SCREEN_RECT.height * visH;

  // 5. Convert world coordinates -> screen pixels (account for world pan + zoom)
  const screenLeftPx   = world.x + screenLeftWorld   * currentZoom;
  const screenTopPx    = world.y + screenTopWorld    * currentZoom;
  const screenWidthPx  = screenWidthWorld  * currentZoom;
  const screenHeightPx = screenHeightWorld * currentZoom;

  panelEl.style.left   = `${screenLeftPx}px`;
  panelEl.style.top    = `${screenTopPx}px`;
  panelEl.style.width  = `${screenWidthPx}px`;
  panelEl.style.height = `${screenHeightPx}px`;

  // 6. Scale font sizes relative to the panel's ACTUAL rendered width,
  //    not the viewport — keeps text proportional to the container
  //    at any zoom level.
  const fontScale = screenWidthPx / FONT_REFERENCE_WIDTH;

  const titleEl = document.getElementById('orientation-title');
  const btnEl   = document.getElementById('orientation-start-btn');

  if (titleEl) titleEl.style.fontSize = `${FONT_REFERENCE_SIZES.title * fontScale}px`;
  if (btnEl) {
    btnEl.style.fontSize = `${FONT_REFERENCE_SIZES.btnFont * fontScale}px`;
    btnEl.style.padding  = `${FONT_REFERENCE_SIZES.btnPadV * fontScale}px ${FONT_REFERENCE_SIZES.btnPadH * fontScale}px`;
  }

  // 7. Visibility based on zoom range
  const isInRange = currentZoom >= ORIENTATION_VISIBLE_ZOOM_MIN
                  && currentZoom <= ORIENTATION_VISIBLE_ZOOM_MAX;

  panelEl.classList.toggle('visible', isInRange);
  panelEl.classList.toggle('interactive', isInRange);
}

// Start Orientation button — opens the same info panel used by clicking the building.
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