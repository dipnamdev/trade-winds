/* ------------------------------------------------------------------
   game.js — Map-Based Trade Route Challenge
   ------------------------------------------------------------------ */

const SVGNS = 'http://www.w3.org/2000/svg';
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const svgEl = (tag, attrs = {}) => {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
};

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const MAP_ASPECT = 3 / 2;   // must match the #map aspect-ratio in style.css
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, '0')}`;

/* ---------- scoring constants -------------------------------------- */
const PTS = {
  place:     100,
  speedMax:   60,
  streakStep: 25,
  streakCap: 100,
  quiz:       75,
  wrong:     -25,
  hint:      -40,
  timeBonus:   2,   // per second left at the end
};
const WRONG_TIME_PENALTY = 8;
const HINTS_PER_ROUND = 3;

/* ================================================================== */
/*  Base map rendering                                                 */
/* ================================================================== */

function buildBaseMap(svg) {
  const grat = svgEl('g', { class: 'graticule-layer' });
  for (const lon of GRATICULE_LON) {
    const [x1, y1] = proj(lon, 85);
    const [x2, y2] = proj(lon, -85);
    grat.appendChild(svgEl('line', { class: 'graticule', x1, y1, x2, y2 }));
  }
  for (const lat of GRATICULE_LAT) {
    const [x1, y1] = proj(-180, lat);
    const [x2, y2] = proj(180, lat);
    grat.appendChild(svgEl('line', { class: 'graticule', x1, y1, x2, y2 }));
  }
  for (const lat of TROPICS) {
    const [x1, y1] = proj(-180, lat);
    const [x2, y2] = proj(180, lat);
    grat.appendChild(svgEl('line', { class: 'tropic', x1, y1, x2, y2 }));
  }
  svg.appendChild(grat);

  // soft drop shadow under each landmass, then the land itself
  const shadow = svgEl('g', { class: 'shadow-layer' });
  const land = svgEl('g', { class: 'land-layer' });
  for (const raw of Object.values(LANDMASSES)) {
    const d = outlineToPath(raw);
    shadow.appendChild(svgEl('path', { class: 'land-shadow', d, transform: 'translate(1.5,2)' }));
    land.appendChild(svgEl('path', { class: 'land', d }));
  }
  svg.appendChild(shadow);
  svg.appendChild(land);

  const seas = svgEl('g', { class: 'sea-layer' });
  for (const raw of Object.values(INLAND_SEAS)) {
    seas.appendChild(svgEl('path', { class: 'sea', d: outlineToPath(raw) }));
  }
  svg.appendChild(seas);

  return svg;
}

/** Quadratic arc between two projected points, bowed toward the pole. */
function arcPath(a, b) {
  const [x1, y1] = a, [x2, y2] = b;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  // perpendicular offset, always bowing "upward" on screen for legibility
  const sign = dx >= 0 ? -1 : 1;
  const off = Math.min(len * 0.22, 260);
  const cx = mx + (dy / len) * off * sign;
  const cy = my - (dx / len) * off * sign;
  return { d: `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, cx, cy };
}

/* ================================================================== */
/*  Intro / attract screen                                             */
/* ================================================================== */

function buildIntroMap() {
  const svg = $('#intro-map');
  buildBaseMap(svg);
  svg.setAttribute('viewBox', `${WORLD_VIEW.x} ${WORLD_VIEW.y} ${WORLD_VIEW.w} ${WORLD_VIEW.h}`);

  const layer = svgEl('g', { class: 'intro-arcs' });
  ROUTES.forEach((route) => {
    route.legs.forEach((leg) => {
      const a = proj(leg.origin.lon, leg.origin.lat);
      const b = proj(leg.dest.lon, leg.dest.lat);
      const { d } = arcPath(a, b);
      layer.appendChild(svgEl('path', {
        d, fill: 'none', stroke: 'var(--gold)', 'stroke-width': 1.6,
        opacity: 0.28, 'stroke-linecap': 'round',
      }));
      layer.appendChild(svgEl('circle', { cx: b[0], cy: b[1], r: 2.6, fill: 'var(--gold)', opacity: .6 }));
      layer.appendChild(svgEl('circle', { cx: a[0], cy: a[1], r: 2.2, fill: 'var(--crimson)', opacity: .6 }));
    });
  });
  svg.appendChild(layer);
}

function buildRouteCards() {
  const grid = $('#route-grid');
  grid.innerHTML = '';
  ROUTES.forEach((route) => {
    const best = bestScore(route.id);
    const btn = document.createElement('button');
    btn.className = 'route-card';
    btn.type = 'button';
    btn.innerHTML = `
      <div class="region">${route.region}</div>
      <h3>${route.name}</h3>
      <div class="era">${route.era}</div>
      <p>${route.blurb}</p>
      <div class="meta">
        <span>${route.legs.length} consignments</span>
        <span>${fmtTime(route.seconds)}</span>
        <span class="best">${best ? `Best ${best.score.toLocaleString()}` : ''}</span>
      </div>
      ${route.difficulty ? `<span class="pip ${route.difficulty.startsWith('Easy') ? 'easy'
        : route.difficulty.startsWith('Moderate') ? 'mid' : 'hard'}">${route.difficulty}</span>` : ''}`;
    btn.addEventListener('click', () => startRoute(route));
    grid.appendChild(btn);
  });
}

/* ================================================================== */
/*  Leaderboard (localStorage)                                         */
/* ================================================================== */

const BOARD_KEY = 'trc.board.v1';

function loadBoard() {
  try { return JSON.parse(localStorage.getItem(BOARD_KEY)) || {}; }
  catch { return {}; }
}
function saveBoard(b) {
  try { localStorage.setItem(BOARD_KEY, JSON.stringify(b)); } catch { /* private mode */ }
}
function bestScore(routeId) {
  const rows = loadBoard()[routeId] || [];
  return rows[0] || null;
}
function submitScore(routeId, name, score) {
  const board = loadBoard();
  const rows = board[routeId] || [];
  const entry = { name: name.slice(0, 12).toUpperCase() || 'ANON', score, at: Date.now() };
  rows.push(entry);
  rows.sort((a, b) => b.score - a.score);
  board[routeId] = rows.slice(0, 8);
  saveBoard(board);
  return entry;
}

/* ================================================================== */
/*  Game state                                                         */
/* ================================================================== */

const S = {
  route: null,
  legs: [],          // shuffled working copy
  solved: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  quizRight: 0,
  hintsLeft: HINTS_PER_ROUND,
  timeLeft: 0,
  timer: null,
  paused: false,
  selected: null,    // leg currently picked up / selected
  quizTimer: null,   // pending "open the quiz" timeout, cancellable
  view: null,
  sites: new Map(),  // leg.id -> <g>
};

let legSeq = 0;
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ---------- view / marker sizing ----------------------------------- */

/**
 * User-units per on-screen pixel. Dividing by the map's real width keeps
 * markers a constant *screen* size at any zoom; the boost fattens them on
 * phones, where the targets are fingers rather than a cursor.
 */
function unitScale() {
  const w = $('#map').clientWidth || 900;
  const boost = w < 520 ? 1.35 : 1;
  return (S.view.w / Math.max(1, w)) * boost;
}

function applyView(view, animate = true) {
  S.view = view;
  const svg = $('#map');
  const vb = `${view.x} ${view.y} ${view.w} ${view.h}`;
  if (animate) svg.style.transition = 'none';
  svg.setAttribute('viewBox', vb);
  rescaleMarkers();
}

function rescaleMarkers() {
  if (!S.view) return;
  const U = unitScale();
  $$('#map .site, #map .origin').forEach((g) => {
    const x = +g.dataset.x + (+g.dataset.ox || 0);
    const y = +g.dataset.y + (+g.dataset.oy || 0);
    g.setAttribute('transform', `translate(${x},${y}) scale(${U})`);
    // leader line back to the true coordinate, if the marker was nudged
    const leader = g.querySelector('.leader');
    if (leader) {
      const ox = (+g.dataset.ox || 0) / U, oy = (+g.dataset.oy || 0) / U;
      const shown = Math.hypot(ox, oy) > 2;
      leader.setAttribute('x1', -ox);
      leader.setAttribute('y1', -oy);
      leader.style.display = shown ? '' : 'none';
      const anchor = g.querySelector('.anchor');
      anchor.setAttribute('cx', -ox);
      anchor.setAttribute('cy', -oy);
      anchor.style.display = shown ? '' : 'none';
    }
  });
  $$('#map .arc').forEach((p) => p.setAttribute('stroke-width', 2.6 * U));
  $$('#map .arc-dot').forEach((c) => c.setAttribute('r', 3.2 * U));
}

window.addEventListener('resize', () => {
  if (S.sites.size) spreadMarkers();
  rescaleMarkers();
  if (S.sites.size) decollideLabels();
});

/* ================================================================== */
/*  Starting a route                                                   */
/* ================================================================== */

function startRoute(route) {
  stopTimer();
  cancelPending();
  killGhost();
  S.route = route;

  /* Most routes ask "where did this end up?" — the drop targets are the
     destinations. A 'to-origin' route asks the sourcing question instead,
     so the targets are the places the raw material came from. */
  const toOrigin = route.direction === 'to-origin';
  S.legs = shuffle(route.legs).map((l) => ({
    ...l,
    id: `leg${legSeq++}`,
    done: false,
    target: toOrigin ? l.origin : l.dest,   // the drop marker
    source: toOrigin ? l.dest : l.origin,   // the pin revealed on pick-up
  }));
  S.sourceWord = toOrigin ? 'found at' : 'from';
  S.askWord = toOrigin
    ? 'Drop it on the place the raw material came from.'
    : 'Drop it on the site where archaeologists found it.';
  S.solved = 0; S.score = 0; S.streak = 0; S.bestStreak = 0;
  S.misses = 0; S.quizRight = 0; S.hintsLeft = HINTS_PER_ROUND;
  S.timeLeft = route.seconds;
  S.selected = null;
  S.sites.clear();

  $('#hud-route').textContent = route.name;
  $('#hud-era').textContent = `${route.region} · ${route.era}`;
  $('#tray-count').textContent = S.legs.length;
  $('#tray-task').textContent = S.askWord;

  // Reveal the play screen first: marker sizing reads the map's real width,
  // and a hidden element measures zero.
  showScreen('play');

  const map = $('#map');
  map.innerHTML = '';
  buildBaseMap(map);

  // frame from the real site coordinates rather than a hand-guessed box
  applyView(fitRegion(route.box || boxForRoute(route), MAP_ASPECT), false);

  map.appendChild(svgEl('g', { class: 'arc-layer' }));
  map.appendChild(svgEl('g', { class: 'origin-layer' }));
  map.appendChild(svgEl('g', { class: 'site-layer' }));

  buildSites();
  buildOrigins();
  buildCards();
  renderLedger();
  updateHud();
  setCaption(null);

  startTimer();
}

/** Numbered, labelled markers — these are the drop targets. */
function buildSites() {
  const layer = $('#map .site-layer');
  // ordering left-to-right keeps the numbering legible on the map
  const ordered = [...S.legs].sort((a, b) => a.target.lon - b.target.lon);

  ordered.forEach((leg, i) => {
    const [x, y] = proj(leg.target.lon, leg.target.lat);
    const g = svgEl('g', { class: 'site', tabindex: '0', role: 'button' });
    g.dataset.x = x; g.dataset.y = y; g.dataset.leg = leg.id;
    g.setAttribute('aria-label', siteLabel(leg));

    // leader + anchor mark the true coordinate when the disc has been nudged
    g.appendChild(svgEl('line', { class: 'leader', x1: 0, y1: 0, x2: 0, y2: 0 }));
    g.appendChild(svgEl('circle', { class: 'anchor', cx: 0, cy: 0, r: 2 }));
    g.appendChild(svgEl('circle', { class: 'halo', cx: 0, cy: 0, r: 13 }));
    g.appendChild(svgEl('circle', { class: 'disc', cx: 0, cy: 0, r: 11 }));

    const num = svgEl('text', { class: 'num', x: 0, y: 0.5 });
    num.textContent = i + 1;
    g.appendChild(num);

    // flip the label to the left when the marker sits near the right edge
    const nearRight = (x - S.view.x) / S.view.w > 0.7;
    const tag = svgEl('text', {
      class: 'tag', x: nearRight ? -16 : 16, y: 4,
      'text-anchor': nearRight ? 'end' : 'start',
    });
    tag.textContent = siteLabel(leg);
    g.appendChild(tag);

    g.addEventListener('click', () => onSiteActivate(leg.id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSiteActivate(leg.id); }
    });

    layer.appendChild(g);
    S.sites.set(leg.id, g);
  });
  spreadMarkers();
  rescaleMarkers();
  decollideLabels();
}

/**
 * Trade networks converge, so two sites can sit a few pixels apart at the
 * zoom a route plays at (Aquileia and Este, for instance). Relax overlapping
 * discs apart just far enough to be separately tappable — each keeps a
 * leader line back to its true coordinate, so the map stays honest.
 */
function spreadMarkers() {
  const U = unitScale();
  const minDist = 34 * U;                 // ~34 screen px between centres (discs are ~26)
  const nodes = [...S.sites.values()].map((g) => ({
    g, tx: +g.dataset.x, ty: +g.dataset.y, x: +g.dataset.x, y: +g.dataset.y,
  }));

  for (let pass = 0; pass < 80; pass++) {
    let moved = false;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        if (d >= minDist) continue;
        if (d < 1e-6) { dx = 1; dy = 0; d = 1; }        // exactly coincident
        const push = (minDist - d) / 2;
        const ux = (dx / d) * push, uy = (dy / d) * push;
        a.x -= ux; a.y -= uy; b.x += ux; b.y += uy;
        moved = true;
      }
    }
    // weak spring home, so a nudged marker never drifts far from the truth
    for (const n of nodes) {
      n.x += (n.tx - n.x) * 0.12;
      n.y += (n.ty - n.y) * 0.12;
    }
    if (!moved) break;
  }

  const maxOffset = 26 * U;
  for (const n of nodes) {
    let ox = n.x - n.tx, oy = n.y - n.ty;
    const len = Math.hypot(ox, oy);
    if (len > maxOffset) { ox = ox / len * maxOffset; oy = oy / len * maxOffset; }
    n.g.dataset.ox = Math.abs(ox) < 0.01 ? 0 : ox;
    n.g.dataset.oy = Math.abs(oy) < 0.01 ? 0 : oy;
  }
}

const siteLabel = (leg) => leg.target.label || leg.target.name;

/**
 * Nudge overlapping site labels onto free slots. Trade networks converge,
 * so neighbouring markers are common — the discs stay at their true
 * coordinates and only the text moves.
 */
function decollideLabels() {
  const U = unitScale();
  const sites = [...S.sites.values()];

  // Every disc is an obstacle from the start: a label may never cover a
  // marker, not even one whose own label has not been placed yet.
  const pos = (g) => [+g.dataset.x + (+g.dataset.ox || 0), +g.dataset.y + (+g.dataset.oy || 0)];
  const obstacles = sites.map((g) => {
    const [px, py] = pos(g);
    return { x: px - 15 * U, y: py - 15 * U, w: 30 * U, h: 30 * U };
  });

  const SLOTS = [
    { dx: 16, dy: 4, anchor: 'start' },
    { dx: -16, dy: 4, anchor: 'end' },
    { dx: 16, dy: -13, anchor: 'start' },
    { dx: -16, dy: -13, anchor: 'end' },
    { dx: 16, dy: 21, anchor: 'start' },
    { dx: -16, dy: 21, anchor: 'end' },
    { dx: 0, dy: -19, anchor: 'middle' },
    { dx: 0, dy: 27, anchor: 'middle' },
    // pushed further out — the escape hatch for long names on a narrow map
    { dx: 20, dy: -26, anchor: 'start' },
    { dx: -20, dy: -26, anchor: 'end' },
    { dx: 20, dy: 34, anchor: 'start' },
    { dx: -20, dy: 34, anchor: 'end' },
    { dx: 0, dy: -32, anchor: 'middle' },
    { dx: 0, dy: 40, anchor: 'middle' },
  ];

  const hits = (a, b) =>
    a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  sites
    .sort((a, b) => (+a.dataset.y) - (+b.dataset.y))
    .forEach((g) => {
      const tag = g.querySelector('.tag');
      const [x, y] = pos(g);
      const w = tag.textContent.length * 6.4;          // rough advance width
      const startsRight = (x - S.view.x) / S.view.w <= 0.72;

      const boxFor = (s) => {
        const left = s.anchor === 'end' ? s.dx - w : s.anchor === 'middle' ? s.dx - w / 2 : s.dx;
        return { x: x + left * U, y: y + (s.dy - 9) * U, w: w * U, h: 12 * U };
      };
      // a slot is usable only if it clears every obstacle, the map edge, and
      // the caption strip overlaid along the bottom
      const inView = (b) =>
        b.x > S.view.x + 4 * U && b.x + b.w < S.view.x + S.view.w - 4 * U &&
        b.y > S.view.y + 4 * U && b.y + b.h < S.view.y + S.view.h - 30 * U;
      const free = (b) => inView(b) && !obstacles.some((p) => hits(b, p));

      const order = startsRight ? SLOTS : [...SLOTS].sort((a, b) =>
        (a.anchor === 'end' ? -1 : 0) - (b.anchor === 'end' ? -1 : 0));

      // If no slot is completely clear — which happens on a phone-width map
      // with long site names — take the one that overlaps least rather than
      // blindly falling back to the first.
      const overlap = (b) => {
        if (!inView(b)) return Infinity;
        return obstacles.reduce((sum, p) => {
          const ow = Math.min(b.x + b.w, p.x + p.w) - Math.max(b.x, p.x);
          const oh = Math.min(b.y + b.h, p.y + p.h) - Math.max(b.y, p.y);
          return sum + (ow > 0 && oh > 0 ? ow * oh : 0);
        }, 0);
      };
      let slot = order.find((s) => free(boxFor(s)));
      if (!slot) {
        slot = order.reduce((best, s) =>
          overlap(boxFor(s)) < overlap(boxFor(best)) ? s : best, order[0]);
      }
      obstacles.push(boxFor(slot));
      tag.setAttribute('x', slot.dx);
      tag.setAttribute('y', slot.dy);
      tag.setAttribute('text-anchor', slot.anchor);
    });
}

/** Origin pins, hidden until the matching cargo card is hovered or held. */
function buildOrigins() {
  const layer = $('#map .origin-layer');
  S.legs.forEach((leg) => {
    const [x, y] = proj(leg.source.lon, leg.source.lat);
    const g = svgEl('g', { class: 'origin' });
    g.dataset.x = x; g.dataset.y = y; g.dataset.leg = leg.id;

    g.appendChild(svgEl('circle', { class: 'ripple', cx: 0, cy: 0, r: 9 }));
    g.appendChild(svgEl('circle', { class: 'pin', cx: 0, cy: 0, r: 5 }));

    const nearRight = (x - S.view.x) / S.view.w > 0.7;
    const tag = svgEl('text', {
      class: 'tag', x: nearRight ? -10 : 10, y: -8,
      'text-anchor': nearRight ? 'end' : 'start',
    });
    tag.textContent = leg.source.name;
    g.appendChild(tag);

    layer.appendChild(g);
  });
}

function showOrigin(legId) {
  $$('#map .origin').forEach((g) => g.classList.toggle('show', g.dataset.leg === legId));
}

/* ---------- cargo cards -------------------------------------------- */

function buildCards() {
  const wrap = $('#cards');
  wrap.innerHTML = '';
  S.legs.forEach((leg) => {
    const b = document.createElement('button');
    b.className = 'card';
    b.type = 'button';
    b.dataset.leg = leg.id;
    b.setAttribute('aria-label', `${leg.good}, ${S.sourceWord} ${leg.source.name}. ${S.askWord}`);

    b.appendChild(iconSvg(leg.icon));
    const txt = document.createElement('div');
    txt.className = 'txt';
    txt.innerHTML = `<div class="nm">${leg.good}</div><div class="og">${leg.source.name}</div>`;
    b.appendChild(txt);

    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.textContent = '✓';
    b.appendChild(tick);

    b.addEventListener('mouseenter', () => { if (!leg.done) showOrigin(leg.id); });
    b.addEventListener('mouseleave', () => { if (!S.selected) showOrigin(null); });
    attachDrag(b, leg);

    wrap.appendChild(b);
  });
}

function cardEl(legId) { return $(`#cards .card[data-leg="${legId}"]`); }

function selectLeg(leg) {
  S.selected = leg;
  $$('#cards .card').forEach((c) => c.classList.toggle('selected', c.dataset.leg === leg?.id));
  showOrigin(leg?.id ?? null);
  $$('#map .site').forEach((g) => g.classList.toggle('armed', !!leg && !g.classList.contains('solved')));
  setCaption(leg);
}

/* ---------- pointer dragging (mouse + touch + pen) ------------------ */

let ghost = null;

function attachDrag(card, leg) {
  let startX = 0, startY = 0, dragging = false, pid = null;

  const onDown = (e) => {
    if (leg.done || S.paused) return;
    e.preventDefault();            // otherwise the drag becomes a text selection
    pid = e.pointerId;
    startX = e.clientX; startY = e.clientY;
    // Capture is an optimisation, not a requirement — it can throw for
    // synthetic or already-captured pointers, so never let it stop the drag.
    try { card.setPointerCapture(pid); } catch { /* ignore */ }
    // Listen on the window: the pointer routinely leaves the card, and this
    // keeps working even when capture was unavailable.
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const onMove = (e) => {
    if (pid !== null && e.pointerId !== pid) return;
    if (!dragging && Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
      dragging = true;
      card.classList.add('dragging');
      selectLeg(leg);
      makeGhost(leg);
    }
    if (!dragging) return;
    moveGhost(e.clientX, e.clientY);
    highlightNearest(e.clientX, e.clientY);
  };

  const onUp = (e) => {
    if (pid !== null && e.pointerId !== pid) return;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    try { card.releasePointerCapture(pid); } catch { /* already released */ }

    if (dragging) {
      dragging = false;
      card.classList.remove('dragging');
      killGhost();
      const target = nearestSite(e.clientX, e.clientY);
      clearNearest();
      if (target) resolveDrop(leg, target);
      else selectLeg(leg);           // dropped on empty water — keep it held
    } else {
      selectLeg(S.selected?.id === leg.id ? null : leg);   // plain tap = select
    }
    pid = null;
  };

  card.addEventListener('pointerdown', onDown);
}

function makeGhost(leg) {
  killGhost();
  ghost = document.createElement('div');
  ghost.className = 'ghost';
  ghost.appendChild(iconSvg(leg.icon));
  const s = document.createElement('span');
  s.textContent = leg.good;
  ghost.appendChild(s);
  document.body.appendChild(ghost);
}
function moveGhost(x, y) {
  if (ghost) { ghost.style.left = `${x}px`; ghost.style.top = `${y - 34}px`; }
}
function killGhost() { ghost?.remove(); ghost = null; }

/** Nearest unsolved destination within a generous radius of the pointer. */
function nearestSite(x, y) {
  let best = null, bestD = Infinity;
  for (const [legId, g] of S.sites) {
    if (g.classList.contains('solved')) continue;
    const r = g.querySelector('.disc').getBoundingClientRect();
    const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
    if (d < bestD) { bestD = d; best = legId; }
  }
  const tolerance = Math.max(46, ($('#map').clientWidth || 900) * 0.055);
  return bestD <= tolerance ? best : null;
}

function highlightNearest(x, y) {
  const near = nearestSite(x, y);
  for (const [legId, g] of S.sites) {
    if (g.classList.contains('solved')) continue;
    g.classList.toggle('armed', legId === near || !near);
  }
}
function clearNearest() {
  $$('#map .site').forEach((g) => g.classList.remove('armed'));
}

/* ---------- click-to-place (accessible path) ------------------------ */

function onSiteActivate(siteLegId) {
  if (S.paused) return;
  if (!S.selected) {
    const g = S.sites.get(siteLegId);
    if (!g.classList.contains('solved')) {
      flash('Pick up a consignment first, then choose its destination.', 'bad');
    }
    return;
  }
  resolveDrop(S.selected, siteLegId);
}

/* ================================================================== */
/*  Resolving a drop                                                   */
/* ================================================================== */

function resolveDrop(leg, siteLegId) {
  const site = S.sites.get(siteLegId);
  if (!site || site.classList.contains('solved')) return;

  if (siteLegId === leg.id) {
    correctPlacement(leg, site);
  } else {
    wrongPlacement(leg, site);
  }
}

function correctPlacement(leg, site) {
  leg.done = true;
  S.solved += 1;
  S.streak += 1;
  S.bestStreak = Math.max(S.bestStreak, S.streak);

  const speed = Math.round(PTS.speedMax * (S.timeLeft / S.route.seconds));
  const streakBonus = Math.min(PTS.streakCap, (S.streak - 1) * PTS.streakStep);
  const gained = PTS.place + speed + streakBonus;
  S.score += gained;

  site.classList.add('solved');
  site.classList.remove('armed');
  cardEl(leg.id).classList.add('done');
  selectLeg(null);
  drawArc(leg);
  flash(`+${gained} · ${leg.good} → ${siteLabel(leg)}`, 'good');
  updateHud();
  renderLedger();

  S.quizTimer = setTimeout(() => openQuiz(leg), 620);
}

function wrongPlacement(leg, site) {
  S.misses += 1;
  S.streak = 0;
  S.score = Math.max(0, S.score + PTS.wrong);
  S.timeLeft = Math.max(0, S.timeLeft - WRONG_TIME_PENALTY);

  site.classList.add('wrong');
  setTimeout(() => site.classList.remove('wrong'), 550);
  cardEl(leg.id).classList.add('shake');
  setTimeout(() => cardEl(leg.id).classList.remove('shake'), 450);

  flash(`Not ${site.querySelector('.tag').textContent} — −${WRONG_TIME_PENALTY}s`, 'bad');
  updateHud();
  if (S.timeLeft <= 0) endRound(false);
}

function drawArc(leg) {
  const a = proj(leg.origin.lon, leg.origin.lat);
  const b = proj(leg.dest.lon, leg.dest.lat);   // always the real direction of travel
  const { d } = arcPath(a, b);
  const U = unitScale();

  const p = svgEl('path', { class: 'arc draw', d, 'stroke-width': 2.6 * U });
  const len = 1400;
  p.style.strokeDasharray = len;
  p.style.strokeDashoffset = len;
  $('#map .arc-layer').appendChild(p);

  const dot = svgEl('circle', { class: 'arc-dot', cx: a[0], cy: a[1], r: 3.2 * U });
  $('#map .arc-layer').appendChild(dot);

  // slide a bead along the arc as it draws
  const total = p.getTotalLength();
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 1100);
    const pt = p.getPointAtLength(total * k);
    dot.setAttribute('cx', pt.x);
    dot.setAttribute('cy', pt.y);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ================================================================== */
/*  Quiz                                                               */
/* ================================================================== */

let quizLeg = null;

function openQuiz(leg) {
  quizLeg = leg;
  pause(true);

  $('#quiz-eyebrow').textContent = `${leg.origin.name} → ${leg.dest.name} · ${leg.date}`;
  $('#quiz-title').textContent = leg.good;
  $('#quiz-fact').textContent = leg.fact;
  $('#quiz-q').textContent = leg.quiz.q;

  const opts = $('#quiz-opts');
  opts.innerHTML = '';
  const order = shuffle(leg.quiz.options.map((text, i) => ({ text, i })));

  order.forEach((o, idx) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.type = 'button';
    b.innerHTML = `<span class="key">${'ABCD'[idx]}</span><span>${o.text}</span>`;
    b.addEventListener('click', () => answerQuiz(b, o.i === leg.quiz.answer, order, opts));
    opts.appendChild(b);
  });

  $('#quiz-note').textContent = `Correct answer: +${PTS.quiz} bonus`;
  $('#quiz-next').hidden = true;
  $('#quiz-overlay').classList.add('show');
  opts.firstChild?.focus();
}

function answerQuiz(btn, right, order, opts) {
  $$('.opt', opts).forEach((b, idx) => {
    b.disabled = true;
    if (order[idx].i === quizLeg.quiz.answer) b.classList.add('right');
  });
  if (!right) btn.classList.add('wrong');

  if (right) {
    S.quizRight += 1;
    S.score += PTS.quiz;
    $('#quiz-note').textContent = `Correct — +${PTS.quiz} bonus points.`;
  } else {
    $('#quiz-note').textContent = 'Not quite — the correct answer is highlighted.';
  }
  updateHud();
  $('#quiz-next').hidden = false;
  $('#quiz-next').focus();
}

function closeQuiz() {
  $('#quiz-overlay').classList.remove('show');
  quizLeg = null;
  pause(false);
  if (S.solved === S.legs.length) endRound(true);
}

/* ================================================================== */
/*  HUD, caption, ledger, hints                                        */
/* ================================================================== */

function updateHud() {
  $('#hud-score').textContent = S.score.toLocaleString();
  $('#hud-progress').textContent = `${S.solved}/${S.legs.length}`;
  $('#hud-streak').textContent = S.streak > 0 ? `×${S.streak}` : '—';
  $('#hud-time').textContent = fmtTime(S.timeLeft);
  $('#hint-btn').textContent = `Hint (${S.hintsLeft})`;
  $('#hint-btn').disabled = S.hintsLeft <= 0;

  const frac = S.timeLeft / S.route.seconds;
  $('#timebar i').style.transform = `scaleX(${clamp(frac, 0, 1)})`;
  const low = S.timeLeft <= 30;
  $('#timer-stat').classList.toggle('low', low);
  $('#timebar').classList.toggle('low', low);
}

function setCaption(leg) {
  const cap = $('#map-caption');
  if (leg) {
    cap.innerHTML = `<b>${leg.good}</b>, ${S.sourceWord} <b>${leg.source.name}</b> — ${leg.date}. ${S.askWord}`;
  } else {
    cap.innerHTML = `<b>${S.route.name}</b> — drag a consignment from the manifest onto its destination.`;
  }
}

function flash(msg, kind) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = `toast show ${kind}`;
  clearTimeout(flash._t);
  flash._t = setTimeout(() => { t.className = 'toast'; }, 2100);
}

function renderLedger() {
  const list = $('#ledger-list');
  const done = S.legs.filter((l) => l.done);
  if (!done.length) {
    list.innerHTML = '<li class="empty">No consignments delivered yet.</li>';
    return;
  }
  list.innerHTML = done
    .map((l) => `<li><b>${l.good}</b> — ${l.origin.name} → ${l.dest.name}</li>`)
    .join('');
}

function useHint() {
  if (S.hintsLeft <= 0 || S.paused) return;
  const leg = S.selected || S.legs.find((l) => !l.done);
  if (!leg) return;
  S.hintsLeft -= 1;
  S.score = Math.max(0, S.score + PTS.hint);
  const g = S.sites.get(leg.id);
  g.classList.add('hint');
  setTimeout(() => g.classList.remove('hint'), 2200);
  flash(`Hint: ${leg.good} belongs at ${siteLabel(leg)} (${PTS.hint} pts)`, 'bad');
  updateHud();
}

/* ================================================================== */
/*  Timer                                                              */
/* ================================================================== */

function startTimer() {
  clearInterval(S.timer);
  S.paused = false;
  S.timer = setInterval(() => {
    if (S.paused) return;
    S.timeLeft -= 1;
    updateHud();
    if (S.timeLeft <= 0) { S.timeLeft = 0; endRound(false); }
  }, 1000);
}
function pause(on) { S.paused = on; }
function stopTimer() { clearInterval(S.timer); S.timer = null; }

/** Cancel anything still in flight so it cannot fire over the next screen. */
function cancelPending() {
  clearTimeout(S.quizTimer);
  S.quizTimer = null;
  quizLeg = null;
  $('#quiz-overlay').classList.remove('show');
}

/* ================================================================== */
/*  End of round                                                       */
/* ================================================================== */

function endRound(completed) {
  stopTimer();
  killGhost();
  cancelPending();

  if (completed) S.score += S.timeLeft * PTS.timeBonus;

  const total = S.legs.length;
  const accuracy = Math.round((S.solved / (S.solved + S.misses || 1)) * 100);
  const grade = completed
    ? (S.score >= 1400 ? 'Master Trader'
      : S.score >= 1000 ? 'Caravan Master'
      : S.score >= 650  ? 'Seasoned Merchant'
      : 'Apprentice')
    : 'Out of Time';

  $('#res-grade').textContent = grade;
  $('#res-sub').textContent = completed
    ? `${S.route.name} — all ${total} consignments delivered with ${fmtTime(S.timeLeft)} to spare.`
    : `${S.route.name} — ${S.solved} of ${total} consignments delivered before the season closed.`;

  $('#res-score').textContent = S.score.toLocaleString();
  $('#res-acc').textContent = `${accuracy}%`;
  $('#res-quiz').textContent = `${S.quizRight}/${S.solved}`;
  $('#res-streak').textContent = `×${S.bestStreak}`;

  $('#name-input').value = '';
  $('#submit-score').disabled = false;
  renderBoard(null);
  showScreen('results');
  $('#name-input').focus();
}

function renderBoard(highlight) {
  const rows = loadBoard()[S.route.id] || [];
  const ol = $('#board-list');
  if (!rows.length) {
    ol.innerHTML = '<li class="empty">No scores recorded for this route yet.</li>';
    return;
  }
  ol.innerHTML = rows.map((r, i) => {
    const you = highlight && r.at === highlight.at ? ' class="you"' : '';
    return `<li${you}><span class="rk">${i + 1}</span><span class="nm">${r.name}</span>`
         + `<span class="sc">${r.score.toLocaleString()}</span></li>`;
  }).join('');
}

/* ================================================================== */
/*  Screens & wiring                                                   */
/* ================================================================== */

function showScreen(id) {
  $$('.screen').forEach((s) => s.classList.toggle('active', s.id === `screen-${id}`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function quitToMenu() {
  stopTimer();
  killGhost();
  cancelPending();
  buildRouteCards();
  showScreen('intro');
}

function init() {
  buildIntroMap();
  buildRouteCards();

  $('#quit-btn').addEventListener('click', quitToMenu);
  $('#hint-btn').addEventListener('click', useHint);
  $('#quiz-next').addEventListener('click', closeQuiz);

  $('#submit-score').addEventListener('click', () => {
    const entry = submitScore(S.route.id, $('#name-input').value.trim(), S.score);
    renderBoard(entry);
    $('#submit-score').disabled = true;
    $('#name-input').disabled = true;
  });
  $('#name-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !$('#submit-score').disabled) $('#submit-score').click();
  });

  $('#replay-btn').addEventListener('click', () => {
    $('#name-input').disabled = false;
    startRoute(S.route);
  });
  $('#menu-btn').addEventListener('click', () => {
    $('#name-input').disabled = false;
    quitToMenu();
  });

  // Esc clears a held consignment; also a quick escape hatch from a drag
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && S.selected) selectLeg(null);
  });
}

// Some hosts inject the page after DOMContentLoaded has already fired, in which
// case waiting for the event would mean never starting.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
