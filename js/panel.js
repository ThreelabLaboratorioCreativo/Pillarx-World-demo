// ═══════════════════════════════════════════
// PANEL — Info panel (modal) on object click
// (SIN CAMBIOS respecto al original)
// ═══════════════════════════════════════════

const panelOverlay = document.getElementById('panel-overlay');
const panel = document.getElementById('panel');
const panelContent = document.getElementById('panel-content');
const arrowLeft = document.getElementById('panel-arrow-left');
const arrowRight = document.getElementById('panel-arrow-right');

let currentPanels = [];
let currentPanelIndex = 0;

function renderPanelContent(panelData) {
  panelContent.innerHTML = '';

  // Reset positioning classes
  panelContent.removeAttribute('class');
  panelContent.id = 'panel-content';

  if (panelData.layout === 'compact') {
    panelContent.classList.add('panel-content-compact');
  } else if (panelData.layout === 'text') {
    panelContent.classList.add('panel-content-text');
  } else if (panelData.layout === 'numbered') {
    panelContent.classList.add('panel-content-numbered');
  }

  // Eyebrow
  if (panelData.eyebrow) {
    const eyebrow = document.createElement('div');
    eyebrow.className = 'panel-text-eyebrow';
    eyebrow.textContent = panelData.eyebrow;
    panelContent.appendChild(eyebrow);
  }

  // Title
  if (panelData.title) {
    const title = document.createElement('div');
    title.className = panelData.layout === 'text' ? 'panel-text-title' : 'panel-title';
    if (panelData.titleStyle === 'gradient') {
      title.style.background = 'linear-gradient(180deg, #E7DACA, #FFFFFF)';
      title.style.webkitBackgroundClip = 'text';
      title.style.webkitTextFillColor = 'transparent';
      title.style.backgroundClip = 'text';
    }
    title.textContent = panelData.title;
    panelContent.appendChild(title);
  }

  // Rich text body (with bold inline spans)
  if (panelData.body) {
    const body = document.createElement('div');
    body.className = 'panel-text-body';
    body.innerHTML = panelData.body;
    panelContent.appendChild(body);
  }

  // Cards (standard, compact, or numbered)
  if (panelData.cards) {
    const cardsWrap = document.createElement('div');

    if (panelData.cardsStyle === 'compact') {
      cardsWrap.className = 'panel-cards compact';
    } else if (panelData.cardsStyle === 'numbered') {
      cardsWrap.className = 'panel-cards numbered-grid';
    } else {
      cardsWrap.className = 'panel-cards';
    }

    panelData.cards.forEach((card, i) => {
      const cardEl = document.createElement('div');

      if (panelData.cardsStyle === 'numbered') {
        cardEl.className = 'panel-card numbered';
        cardEl.innerHTML = `
          <div class="panel-card-number">${i + 1}</div>
          <div class="panel-card-text">
            <div class="panel-card-title">${card.title}</div>
            <div class="panel-card-desc">${card.desc}</div>
          </div>
        `;
      } else if (card.desc) {
        cardEl.className = 'panel-card';
        cardEl.innerHTML = `
          <div class="panel-card-title">${card.title}</div>
          <div class="panel-card-desc">${card.desc}</div>
        `;
      } else {
        cardEl.className = 'panel-card';
        cardEl.innerHTML = `<div class="panel-card-title">${card.title}</div>`;
      }

      cardsWrap.appendChild(cardEl);
    });

    panelContent.appendChild(cardsWrap);
  }
}

function updateArrowsVisibility() {
  const hasMultiple = currentPanels.length > 1;
  arrowLeft.classList.toggle('visible', hasMultiple);
  arrowRight.classList.toggle('visible', hasMultiple);
}

function showPanelAt(index) {
  currentPanelIndex = index;
  renderPanelContent(currentPanels[currentPanelIndex]);
  updateArrowsVisibility();
}

function openPanel(data) {
  currentPanels = Array.isArray(data) ? data : [data];
  showPanelAt(0);
  panelOverlay.classList.add('open');
}

function closePanel() {
  panelOverlay.classList.remove('open');

  if (typeof activePillarHighlight !== 'undefined' && activePillarHighlight) {
    activePillarHighlight.visible = false;
    activePillarHighlight = null;
  }
}

arrowLeft.addEventListener('click', () => {
  const newIndex = (currentPanelIndex - 1 + currentPanels.length) % currentPanels.length;
  showPanelAt(newIndex);
});

arrowRight.addEventListener('click', () => {
  const newIndex = (currentPanelIndex + 1) % currentPanels.length;
  showPanelAt(newIndex);
});

document.getElementById('panel-close').onclick = closePanel;

panelOverlay.addEventListener('click', (e) => {
  if (e.target === panelOverlay) closePanel();
});
