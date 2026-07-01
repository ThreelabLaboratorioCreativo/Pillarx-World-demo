// ═══════════════════════════════════════════
// BUILDINGS — Draw isometric building boxes + sprite buildings
// ═══════════════════════════════════════════

let orientationHoverOffset = 0;
let activePillarHighlight = null;
let pillarHitboxLayer = null;
let pillarHitboxFollowTarget = null;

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

  const texture = PIXI.Texture.from(texturePath);
  const sprite  = new PIXI.Sprite(texture);

  sprite.anchor.set(0.5, 1.0);
  sprite.scale.set(scale);

  const container = new PIXI.Container();
  container.x = p.x;
  container.y = p.y;
  container.zIndex = p.y + (sprite.height * scale);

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
    sprite.tint = 0xDDEEFF;
    container.y = originalY - 6;
    if (isOrientation) orientationHoverOffset = -6;
  });
  container.on('pointerout', () => {
    if (isPilares) return;
    sprite.tint = 0xFFFFFF;
    container.y = originalY;
    if (isOrientation) orientationHoverOffset = 0;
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
  container.__scale        = scale;
  container.__texture      = texture;

  if (isPilares) {
    pillarHitboxFollowTarget = { container, originalY };
  }

  return container;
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