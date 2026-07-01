console.log('🔥🔥🔥 main.js CARGADO - version de prueba 🔥🔥🔥');

// ═══════════════════════════════════════════
// MAIN — Initialize world and run game loop
// ═══════════════════════════════════════════

// Build world
drawGround();
buildAllBuildings();
// buildAllCharacters(); // ← Disabled temporarily while we position buildings

// ── GAME LOOP ─────────────────────────────
app.ticker.add(() => {
  updateCamera();
  // updateCharacters(); // ← Disabled temporarily, characters not rendered right now
  layerObjects.sortChildren(); // keep depth sorting for buildings
  updateOrientationPanelPosition(); // sync the HTML overlay panel to the building
  updatePillarHitboxesPosition(); // keep pillar click-zones glued to the Pilares building
});

// Clicking anywhere empty in the world clears the active pillar highlight
app.stage.interactive = true;
app.stage.on('pointerdown', () => {
  if (activePillarHighlight) {
    activePillarHighlight.visible = false;
    activePillarHighlight = null;
  }
});