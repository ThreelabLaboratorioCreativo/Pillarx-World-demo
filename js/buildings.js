// ═══════════════════════════════════════════
// BUILDINGS — Draw isometric building boxes + sprite buildings
// ═══════════════════════════════════════════

let orientationHoverOffset = 0;
let activePillarHighlight = null;
let pillarHitboxLayer = null;
let pillarHitboxFollowTarget = null;

// 🔧 Hover LED — resplandor pulsante en DOS capas (interna nítida + externa
// difusa amplia) detrás del edificio. El sprite real nunca se toca, así que
// nunca pierde calidad. Ajusta estos valores para subir/bajar intensidad.
const HOVER_GLOW_COLOR = 0x614DEF; // Electric Violet (paleta PillarX)

// Capa interna — núcleo brillante, pegado a la silueta
const HOVER_GLOW_INNER_BLUR       = 8;
const HOVER_GLOW_INNER_ALPHA_MIN  = 0.45;
const HOVER_GLOW_INNER_ALPHA_MAX  = 1.0;

// Capa externa — halo amplio y suave alrededor
const HOVER_GLOW_OUTER_BLUR       = 28;
const HOVER_GLOW_OUTER_SCALE_ADD  = 0.04; // qué tanto más grande que el edificio (halo)
const HOVER_GLOW_OUTER_ALPHA_MIN  = 0.2;
const HOVER_GLOW_OUTER_ALPHA_MAX  = 0.65;

const HOVER_GLOW_PULSE_SPEED = 0.0035; // qué tan rápido respira la luz

// Lista de pares { inner, outer } actualmente en hover — se actualizan cada
// frame desde main.js vía updateHoverGlowPulse().
let hoveredGlowPairs = [];

function drawIsoBox(gx, gy, w, h, depth, colorTop, colorLeft, colorRight, data) {
  const p   = isoPos(gx, gy);
  const tw  = TILE_W * w;
  const th  = TILE_H * h;

  const box = new PIXI.Container();
  box.x = p.x;
  box.y = p.y;
  box.zIndex = p.y + depth;

  const g = new PIXI.Graphics();

  g.beginFill(colorTop);
  g.lineStyle(1, 0xffffff, 0.3);
  g.moveTo(0,          -depth);
  g.lineTo(tw / 2,      th / 2 - depth);
  g.lineTo(0,           th - depth);
  g.lineTo(-tw / 2,     th / 2 - depth);
  g.closePath();
  g.endFill();

  g.beginFill(colorLeft);
  g.lineStyle(1, 0x000000, 0.08);
  g.moveTo(-tw / 2,     th / 2 - depth);
  g.lineTo(0,           th - depth);
  g.lineTo(0,           th);
  g.lineTo(-tw / 2,     th / 2);
  g.closePath();
  g.endFill();

  g.beginFill(colorRight);
  g.lineStyle(1, 0x000000, 0.08);
  g.moveTo(tw / 2,      th / 2 - depth);
  g.lineTo(0,           th - depth);
  g.lineTo(0,           th);
  g.lineTo(tw / 2,      th / 2);
  g.closePath();
  g.endFill();

  box.addChild(g);

  const label = new PIXI.Text(data.name, {
    fontSize: 9,
    fill: 0x333355,
    fontFamily: 'Segoe UI',
    fontWeight: 'bold',
  });
  label.anchor.set(0.5);
  label.y = -depth - 16;
  box.addChild(label);

  const hit = new PIXI.Graphics();
  hit.beginFill(0xffffff, 0.001);
  hit.drawRect(-tw / 2, -depth - 12, tw, th + depth + 12);
  hit.endFill();
  box.addChild(hit);

  box.interactive = true;
  box.cursor = 'pointer';

  const originalY = p.y;

  box.on('pointerover', () => {
    g.tint = 0xDDDDFF;
    box.y = originalY - 5;
  });
  box.on('pointerout', () => {
    g.tint = 0xFFFFFF;
    box.y = originalY;
  });
  box.on('pointerdown', (e) => {
    if (!isDragging && dragDistance < 5) openPanel(data);
    e.stopPropagation();
  });

  layerObjects.addChild(box);
  return box;
}

// ── SPRITE BUILDING ───────────────────────────────────────
function drawSpriteBuilding(gx, gy, texturePath, scale, data) {
  const p = isoPos(gx, gy);

  // Único punto donde se aplica BUILDING_SCALE_BOOST (definido en world.js).
  const effectiveScale = scale * BUILDING_SCALE_BOOST;

  const texture = PIXI.Texture.from(texturePath);

  // ── Resplandor — DOS capas invisibles DETRÁS del edificio real ──
  // Ninguna se ve directamente: solo sus siluetas teñidas y difuminadas,
  // con blend "add" para comportarse como luz. El edificio real nunca
  // pasa por ningún filtro, así que nunca pierde calidad.

  // Capa externa (halo amplio) — un poco más grande que el edificio
  const outerGlow = new PIXI.Sprite(texture);
  outerGlow.anchor.set(0.5, 1.0);
  outerGlow.scale.set(effectiveScale * (1 + HOVER_GLOW_OUTER_SCALE_ADD));
  outerGlow.tint = HOVER_GLOW_COLOR;
  outerGlow.blendMode = PIXI.BLEND_MODES.ADD;
  outerGlow.filters = [new PIXI.filters.BlurFilter(HOVER_GLOW_OUTER_BLUR)];
  outerGlow.alpha = 0;
  outerGlow.visible = false;

  // Capa interna (núcleo brillante) — tamaño real del edificio
  const innerGlow = new PIXI.Sprite(texture);
  innerGlow.anchor.set(0.5, 1.0);
  innerGlow.scale.set(effectiveScale);
  innerGlow.tint = HOVER_GLOW_COLOR;
  innerGlow.blendMode = PIXI.BLEND_MODES.ADD;
  innerGlow.filters = [new PIXI.filters.BlurFilter(HOVER_GLOW_INNER_BLUR)];
  innerGlow.alpha = 0;
  innerGlow.visible = false;

  const sprite  = new PIXI.Sprite(texture);
  sprite.anchor.set(0.5, 1.0);
  sprite.scale.set(effectiveScale);

  const container = new PIXI.Container();
  container.x = p.x;
  container.y = p.y;
  container.zIndex = p.y + (sprite.height * effectiveScale);

  // Orden importa: halo externo primero, luego núcleo, luego el sprite real encima.
  container.addChild(outerGlow);
  container.addChild(innerGlow);
  container.addChild(sprite);

  const label = new PIXI.Text(data.name, {
    fontSize: 9,
    fill: 0x333355,
    fontFamily: 'Segoe UI',
    fontWeight: 'bold',
  });
  label.anchor.set(0.5);
  label.y = -(sprite.height) - 8;
  container.addChild(label);

  const originalY = p.y;
  const isOrientation = (data.name === 'Orientation Gateway');
  const isPilares = (data.name === 'Pilares');

  container.interactive = !isPilares;
  container.cursor = isPilares ? 'default' : 'pointer';

  container.on('pointerover', () => {
    if (isPilares) return;
    container.y = originalY - 6;
    if (isOrientation) orientationHoverOffset = -6;

    outerGlow.visible = true;
    innerGlow.visible = true;
    const pair = { inner: innerGlow, outer: outerGlow };
    if (!hoveredGlowPairs.includes(pair)) {
      hoveredGlowPairs.push(pair);
    }
    container.__glowPair = pair;
  });
  container.on('pointerout', () => {
    if (isPilares) return;
    container.y = originalY;
    if (isOrientation) orientationHoverOffset = 0;

    outerGlow.visible = false;
    innerGlow.visible = false;
    outerGlow.alpha = 0;
    innerGlow.alpha = 0;
    hoveredGlowPairs = hoveredGlowPairs.filter(pr => pr !== container.__glowPair);
  });
  container.on('pointerdown', (e) => {
    if (!isPilares && !isDragging && dragDistance < 5) {
      openPanel(data);
    }
    e.stopPropagation();
  });

  layerObjects.addChild(container);

  container.__spriteWidth  = sprite.width;
  container.__spriteHeight = sprite.height;
  container.__scale        = effectiveScale;
  container.__texture      = texture;

  if (isPilares) {
    pillarHitboxFollowTarget = { container, originalY };
  }

  return container;
}

// Llamado cada frame desde main.js — actualiza el "respiro" de todos los
// glows activos en hover ahora mismo (normalmente 0 o 1, pero soporta varios).
function updateHoverGlowPulse() {
  if (hoveredGlowPairs.length === 0) return;

  const t = performance.now();
  const pulse = 0.5 + 0.5 * Math.sin(t * HOVER_GLOW_PULSE_SPEED); // 0 → 1 suave

  const innerAlpha = HOVER_GLOW_INNER_ALPHA_MIN + (HOVER_GLOW_INNER_ALPHA_MAX - HOVER_GLOW_INNER_ALPHA_MIN) * pulse;
  const outerAlpha = HOVER_GLOW_OUTER_ALPHA_MIN + (HOVER_GLOW_OUTER_ALPHA_MAX - HOVER_GLOW_OUTER_ALPHA_MIN) * pulse;

  hoveredGlowPairs.forEach(({ inner, outer }) => {
    inner.alpha = innerAlpha;
    outer.alpha = outerAlpha;
  });
}

// ── PILLAR HITBOXES (Pilares building) ────────────────────
function addPillarHitboxes(buildingContainer) {
  const texture = buildingContainer.__texture;

  const buildHitboxes = () => {
    const texW = texture.width;
    const texH = texture.height;
    const scale = buildingContainer.__scale;

    const spriteW = texW * scale;
    const spriteH = texH * scale;
    const spriteLeft = -spriteW / 2;
    const spriteTop  = -spriteH;

    pillarHitboxLayer = new PIXI.Container();
    pillarHitboxLayer.x = buildingContainer.x;
    pillarHitboxLayer.y = buildingContainer.y;
    pillarHitboxLayer.zIndex = 999999;
    pillarHitboxLayer.sortableChildren = true;
    pillarHitboxLayer.interactive = true;
    pillarHitboxLayer.interactiveChildren = true;

    PILLARS_DATA.forEach((pillar) => {
      const left   = spriteLeft + pillar.leftPct   * spriteW;
      const right  = spriteLeft + pillar.rightPct  * spriteW;
      const top    = spriteTop  + pillar.topPct    * spriteH;
      const bottom = spriteTop  + pillar.bottomPct * spriteH;

      const hitbox = new PIXI.Graphics();
      hitbox.beginFill(0xffffff, 0.001);
      hitbox.drawRect(left, top, right - left, bottom - top);
      hitbox.endFill();
      hitbox.interactive = true;
      hitbox.cursor = 'pointer';
      hitbox.zIndex = 0;

      const highlightTexture = PIXI.Texture.from('assets/Pillar_iluminado.png');
      const highlight = new PIXI.Sprite(highlightTexture);
      highlight.anchor.set(0, 0);
      highlight.x = left;
      highlight.y = top;
      highlight.visible = false;
      highlight.zIndex = 1;
      highlight.interactive = false;
      highlight.interactiveChildren = false;
      highlight.eventMode = 'none';

      const setHighlightSize = () => {
        highlight.width  = right - left;
        highlight.height = bottom - top;
      };

      if (highlightTexture.valid) {
        setHighlightSize();
      } else {
        highlightTexture.baseTexture.once('loaded', setHighlightSize);
      }

      pillarHitboxLayer.addChild(highlight);

      hitbox.on('pointerover', () => {
        if (highlight !== activePillarHighlight) {
          highlight.visible = true;
        }
      });
      hitbox.on('pointerout', () => {
        if (highlight !== activePillarHighlight) {
          highlight.visible = false;
        }
      });

      hitbox.on('pointerdown', (e) => {
        if (isDragging || dragDistance >= 5) return;
        e.stopPropagation();

        if (activePillarHighlight && activePillarHighlight !== highlight) {
          activePillarHighlight.visible = false;
        }
        highlight.visible = true;
        activePillarHighlight = highlight;
        pillarHitboxLayer.sortChildren();

        openPanel(pillar.data);
      });

      pillarHitboxLayer.addChild(hitbox);
    });

    layerObjects.addChild(pillarHitboxLayer);
  };

  if (texture.valid) {
    buildHitboxes();
  } else {
    texture.baseTexture.once('loaded', buildHitboxes);
  }
}

function updatePillarHitboxesPosition() {
  if (!pillarHitboxLayer || !pillarHitboxFollowTarget) return;
  pillarHitboxLayer.x = pillarHitboxFollowTarget.container.x;
  pillarHitboxLayer.y = pillarHitboxFollowTarget.container.y;
}

function buildAllBuildings() {
  BUILDINGS_DATA.forEach(b => {
    if (b.texturePath) {
      const container = drawSpriteBuilding(b.gx, b.gy, b.texturePath, b.scale || 1, b.data);

      if (b.data.name === 'Pilares') {
        addPillarHitboxes(container);
      }
    } else {
      drawIsoBox(b.gx, b.gy, b.w, b.h, b.depth,
        b.colorTop, b.colorLeft, b.colorRight, b.data);
    }
  });
}