console.log('🔥 main.js CARGADO — vista fija (sin cámara)');

// ═══════════════════════════════════════════
// MAIN — Vista estática: sin pan, sin zoom
// ═══════════════════════════════════════════

// camera.js fue eliminado, pero buildings.js y characters.js siguen usando
// estas dos variables para distinguir un click de un arrastre. Como ya no
// hay arrastre, quedan fijas: todo click siempre se procesa como click.
let isDragging   = false;
let dragDistance = 0;

// Build world
drawGround();
buildAllBuildings();
// buildAllCharacters(); // ← sigue deshabilitado, se activa cuando estén listos los personajes nuevos

// ── GAME LOOP ─────────────────────────────
app.ticker.add(() => {
  layerObjects.sortChildren();          // mantiene el orden de profundidad (edificios)
  updateOrientationPanelPosition();     // sincroniza el panel HTML del Orientation Gateway
                                         // (necesario porque el hover del edificio lo sigue
                                         // moviendo un poco verticalmente — orientationHoverOffset)
  updatePillarHitboxesPosition();       // ver nota abajo
  updateHoverGlowPulse();               // 🔧 anima el "respiro" del resplandor LED en hover
});

// Nota sobre updatePillarHitboxesPosition():
// La posición del edificio Pilares ya no cambia (no hay pan/zoom), así que en teoría
// esto podría llamarse una sola vez. Lo dejamos en el ticker porque el hitbox se crea
// de forma asíncrona (espera a que cargue Pillar_iluminado.png), y así evitamos una
// condición de carrera donde el hitbox quede mal posicionado si intentamos llamarlo
// antes de que exista. Es una operación muy barata, no afecta rendimiento.

// Clicking anywhere empty in the world clears the active pillar highlight
app.stage.interactive = true;
app.stage.on('pointerdown', () => {
  if (activePillarHighlight) {
    activePillarHighlight.visible = false;
    activePillarHighlight = null;
  }
});