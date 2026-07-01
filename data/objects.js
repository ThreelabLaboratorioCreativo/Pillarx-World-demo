// ═══════════════════════════════════════════
// DATA — Buildings and Characters
// ═══════════════════════════════════════════

// ── CARRITO PANELS ──
const CARRITO_PANELS = [
  {
    eyebrow: 'Who is it Pillarx for?',
    title: 'This is for you if...',
    cards: [
      { title: 'You work in complexity', desc: 'You navigate systems where answers are rarely simple.' },
      { title: 'You depend on trust', desc: 'Your work needs relationships, legitimacy, and alignment.' },
      { title: 'You want better decisions', desc: 'You are looking for judgement, not just more information' },
      { title: 'You want better decisions', desc: 'You are looking for judgement, not just more information' },
      { title: 'You want something durable', desc: 'You are looking for judgement, not just more information' },
      { title: 'You build with people', desc: 'You know meaningful change happens through participation' },
    ]
  },
  {
    layout: 'compact',
    title: 'For people building trust, legitimacy, and better decisions in complex systems.',
    titleStyle: 'gradient',
    cardsStyle: 'compact',
    cards: [
      { title: 'Leaders' },
      { title: 'Founders' },
      { title: 'Teams' },
      { title: 'Organisations' },
      { title: 'Community builders' },
      { title: 'Educators' },
    ]
  },
];

// ── PILLARX HOUSE PANELS ──
const HOUSE_PANELS = [
  {
    layout: 'text',
    eyebrow: 'What is PillarX?',
    title: 'Pillarx is a practice system for better decicions in complex systems',
    body: `It exists for the moments when strategy, communication, or thecnical solutions are not enough, because <strong>the real challenge</strong> is <strong>trust, legitimacy, alignment</strong>, and the <strong>quality of the relationships</strong> around the work.`,
  },
  {
    layout: 'numbered',
    eyebrow: 'How Pillarx helps?',
    cardsStyle: 'numbered',
    cards: [
      { title: 'Understand relationships', desc: 'See the relationships shaping performance' },
      { title: 'Build trust early', desc: 'Strengthen trust and legitimacy before they are under pressure' },
      { title: 'Navigate complexity', desc: 'Work with complexity instead of oversimplifying it' },
      { title: 'Strengthen judgement', desc: 'Think, decide, and act with more clarity' },
      { title: 'Move into practice', desc: 'Turn ideas and insight into repeated action' },
      { title: 'Build durable capability', desc: 'Create conditions that help people and organisations endure' },
    ]
  },
];

const BUILDINGS_DATA = [
  // ── ORIENTATION GATEWAY ──
  {
    gx: 0, gy: 0,
    texturePath: 'assets/Orientation_PillarX.png',
    scale: 0.314,
    data: {
      name: 'Orientation Gateway',
      type: 'Orientation',
      icon: '🏛',
      iconColor: '#614DEF',
      desc: 'Your entry point to the PillarX world.',
      btn: 'Start Orientation',
    }
  },
  // ── ORACLE ──
  {
    gx: 9, gy: 17,
    texturePath: 'assets/Oracle.png',
    scale: 0.280,
    data: {
      name: 'Oracle',
      type: 'Knowledge',
      icon: '🔮',
      iconColor: '#47D17F',
      desc: 'The Oracle holds the wisdom of the PillarX ecosystem.',
      btn: 'Consult Oracle',
    }
  },
  // ── PILLARX HOUSE ──
  {
    gx: -1, gy: 11,
    texturePath: 'assets/PillarX_house.png',
    scale: 0.314,
    data: HOUSE_PANELS,
  },
  // ── SKOOL ──
  {
    gx: 13, gy: -1,
    texturePath: 'assets/Skool.png',
    scale: 0.280,
    data: {
      name: 'PillarX Skool',
      type: 'Education',
      icon: '🎓',
      iconColor: '#47D17F',
      desc: 'Learn, study and grow with PillarX Skool.',
      btn: 'Enter Skool',
    }
  },
  // ── PILARES ──
  {
    gx: 20, gy: 9,
    texturePath: 'assets/Pilares.png',
    scale: 0.350,
    data: {
      name: 'Pilares',
      type: 'Foundation',
      icon: '🏛',
      iconColor: '#614DEF',
      desc: 'The Pilares hall — the structural foundation of the PillarX methodology.',
      btn: 'Explore Pilares',
    }
  },
  // ── CARRITO ──
  {
    gx: 6.3, gy: 6,
    texturePath: 'assets/carrito.png',
    scale: 0.18,
    data: CARRITO_PANELS,
  },
];

// ── PILLARS DATA ──
const PILLARS_DATA = [
  { id: 1, leftPct: 0.1800, rightPct: 0.2500, topPct: 0.2784, bottomPct: 0.5679, data: { name: 'Pillar 1', type: 'Placeholder', icon: '🏛', iconColor: '#614DEF', desc: 'Content for this pillar is pending.', btn: 'Learn More' } },
  { id: 2, leftPct: 0.2800, rightPct: 0.3500, topPct: 0.3030, bottomPct: 0.5925, data: { name: 'Pillar 2', type: 'Placeholder', icon: '🏛', iconColor: '#614DEF', desc: 'Content for this pillar is pending.', btn: 'Learn More' } },
  { id: 3, leftPct: 0.3800, rightPct: 0.4500, topPct: 0.3265, bottomPct: 0.6199, data: { name: 'Pillar 3', type: 'Placeholder', icon: '🏛', iconColor: '#614DEF', desc: 'Content for this pillar is pending.', btn: 'Learn More' } },
  { id: 4, leftPct: 0.4880, rightPct: 0.5550, topPct: 0.3481, bottomPct: 0.6447, data: { name: 'Pillar 4', type: 'Placeholder', icon: '🏛', iconColor: '#614DEF', desc: 'Content for this pillar is pending.', btn: 'Learn More' } },
  { id: 5, leftPct: 0.5900, rightPct: 0.6600, topPct: 0.3742, bottomPct: 0.6732, data: { name: 'Pillar 5', type: 'Placeholder', icon: '🏛', iconColor: '#614DEF', desc: 'Content for this pillar is pending.', btn: 'Learn More' } },
  { id: 6, leftPct: 0.6940, rightPct: 0.7650, topPct: 0.3966, bottomPct: 0.6973, data: { name: 'Pillar 6', type: 'Placeholder', icon: '🏛', iconColor: '#614DEF', desc: 'Content for this pillar is pending.', btn: 'Learn More' } },
];

// ── CHARACTERS (currently disabled in main.js) ──
const CHARACTERS_DATA = [
  { startGx: -3, startGy: -2, color: 0x614DEF, emoji: '🧑', data: { name: 'Alex', type: 'Community Member', icon: '🧑', iconColor: '#614DEF', desc: 'A PillarX community member exploring the innovation ecosystem.', btn: 'View Profile' } },
  { startGx: 3, startGy: 2, color: 0x47D17F, emoji: '👩', data: { name: 'Maria', type: 'Community Member', icon: '👩', iconColor: '#47D17F', desc: 'Active contributor to the Community Hub projects and events.', btn: 'View Profile' } },
  { startGx: -2, startGy: 3, color: 0xF4530C, emoji: '🧔', data: { name: 'Carlos', type: 'Community Member', icon: '🧔', iconColor: '#F4530C', desc: 'Tech enthusiast working on projects at the Innovation Lab.', btn: 'View Profile' } },
  { startGx: 2, startGy: -3, color: 0xF48CF1, emoji: '👧', data: { name: 'Sofia', type: 'Community Member', icon: '👧', iconColor: '#F48CF1', desc: 'New member discovering the PillarX world for the first time.', btn: 'View Profile' } },
  { startGx: 4, startGy: -1, color: 0xF0EC57, emoji: '👴', data: { name: 'James', type: 'Community Member', icon: '👴', iconColor: '#B8B030', desc: 'Experienced mentor guiding new members through the world.', btn: 'View Profile' } },
];