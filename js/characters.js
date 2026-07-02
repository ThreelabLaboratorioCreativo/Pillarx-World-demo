// ═══════════════════════════════════════════
// CHARACTERS — Static characters (hover + click only)
// (SIN CAMBIOS respecto al original — sigue deshabilitado en main.js)
// ═══════════════════════════════════════════

const characters = [];

function createChar(charDef) {
  const { startGx, startGy, color, emoji, data } = charDef;

  const container = new PIXI.Container();

  // Shadow
  const shadow = new PIXI.Graphics();
  shadow.beginFill(0x000000, 0.12);
  shadow.drawEllipse(0, 9, 10, 4);
  shadow.endFill();

  // Body
  const body = new PIXI.Graphics();
  body.beginFill(color);
  body.lineStyle(2, 0xffffff, 0.8);
  body.drawCircle(0, 0, 10);
  body.endFill();

  // Emoji
  const label = new PIXI.Text(emoji, { fontSize: 12 });
  label.anchor.set(0.5, 0.5);
  label.y = -1;

  container.addChild(shadow, body, label);

  const startP = isoPos(startGx, startGy);
  container.x = startP.x;
  container.y = startP.y;
  container.zIndex = startP.y;

  container.interactive = true;
  container.cursor = 'pointer';

  container.on('pointerover', () => {
    body.tint = 0xDDDDFF;
    container.scale.set(1.2);
  });
  container.on('pointerout', () => {
    body.tint = 0xFFFFFF;
    container.scale.set(1);
  });
  container.on('pointerdown', (e) => {
    if (!isDragging && dragDistance < 5) openPanel(data);
    e.stopPropagation();
  });

  layerObjects.addChild(container);
  characters.push({ container });
}

function buildAllCharacters() {
  CHARACTERS_DATA.forEach(c => createChar(c));
}

// Static — no movement, just depth sort once
function updateCharacters() {
  layerObjects.sortChildren();
}
