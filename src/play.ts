import type { Chapter, Good, Site, Trade } from './data/types';
import { buildMap, fairWind, MAP_H, MAP_W, smoothPath, type Season } from './geo';
import { sfx, isMuted, setMuted } from './audio';
import { el, sv, svgArt, art, overlay, overlayOpen, Guide, floater, shuffle, wait, guidePortrait, photoFigure } from './ui';

export type Mode = 'explore' | 'expedition';

export interface PlayResult {
  chapter: Chapter;
  mode: Mode;
  completed: boolean;
  quit: boolean;
  score: number;
  stars: number;
  delivered: number;
  total: number;
  seconds: number;
  breakdown: [string, number][];
  collection: { name: string; art: string }[];
}

const SEASON_MS = 40_000;
const START_SUPPLIES = 15;
const MAX_REQUESTS = 3;
const SITE_W = 112;
const PRAISE = ['Wonderful!', 'Perfect match!', 'Beautifully done!', 'Smooth sailing!', 'Exactly right!'];

export class Play {
  readonly root: HTMLElement;
  readonly done: Promise<PlayResult>;
  private finish!: (r: PlayResult) => void;

  private ch: Chapter;
  private mode: Mode;
  private map = { project: (p: [number, number]) => p as [number, number], landPath: '', graticulePath: '' };
  private svg!: SVGSVGElement;
  private layers!: Record<'routes' | 'sites' | 'bubbles' | 'tokens' | 'voyage' | 'drag', SVGGElement>;
  private guide = new Guide();
  private reqList!: HTMLElement;
  private hud!: Record<'score' | 'delivered' | 'supplies' | 'time', HTMLElement>;
  private dial!: { arrow: SVGGElement; ring: SVGCircleElement; label: HTMLElement; sub: HTMLElement };
  private windLayer!: HTMLElement;

  private site: Record<string, Site> = {};
  private good: Record<string, Good> = {};
  private trade: Record<string, Trade> = {};
  private sitePx: Record<string, [number, number]> = {};

  private active: string[] = [];
  private delivered = new Set<string>();
  private inStock = new Set<string>();
  private focus: string | null = null;
  private selected: string | null = null;
  private busy = false;
  private hintLevel: Record<string, number> = {};
  private wrongOn: Record<string, number> = {};

  private season: Season = 'NE';
  private seasonMs = 0;
  private elapsedMs = 0;
  private idleMs = 0;
  private demoShown = false;
  private tick = 0;

  private score = 0;
  private supplies = START_SUPPLIES;
  private stats = { wrongs: 0, hints: 0, fair: 0, firstTry: 0, riddles: 0 };
  private collection: { name: string; art: string }[] = [];

  constructor(ch: Chapter, mode: Mode) {
    this.ch = ch;
    this.mode = mode;
    for (const s of ch.sites) this.site[s.id] = s;
    for (const g of ch.goods) this.good[g.id] = g;
    for (const t of ch.trades) this.trade[t.id] = t;
    this.map = buildMap(ch);
    for (const s of ch.sites) this.sitePx[s.id] = this.map.project(s.at);
    this.done = new Promise((r) => (this.finish = r));
    this.root = this.buildDom();
    this.buildMapSvg();
    for (const g of ch.goods) if (this.goodAvailable(g.id)) this.inStock.add(g.id);
    this.renderTokens();
    this.setSeason('NE', false);
    this.updateHud();
  }

  /* ================================================================ */
  /* Lifecycle                                                         */
  /* ================================================================ */

  async start() {
    this.busy = true;
    await this.introDialog();
    this.busy = false;
    this.fillRequests();
    this.renderRequests();
    const first = this.active[0];
    this.guide.say(`${this.place(this.trade[first].to)} is asking for something! Read their request, then drag the right cargo across the sea to them.`, 'point');
    this.tick = window.setInterval(() => this.onTick(250), 250);
  }

  destroy() {
    clearInterval(this.tick);
    this.root.remove();
  }

  private onTick(ms: number) {
    if (this.busy || overlayOpen()) return;
    this.elapsedMs += ms;
    this.seasonMs += ms;
    this.idleMs += ms;
    if (this.seasonMs >= SEASON_MS) this.turnSeason();
    this.dial.ring.style.strokeDashoffset = String(339 * (1 - this.seasonMs / SEASON_MS));
    if (this.mode === 'expedition') this.hud.time.textContent = fmt(this.elapsedMs / 1000);
    // First-time players who haven't moved anything get a demonstration.
    if (!this.demoShown && this.delivered.size === 0 && this.idleMs > 9000) {
      this.demoShown = true;
      const t = this.trade[this.active[0]];
      this.guide.say('Let me show you — pick up the cargo and drag it to the community that asked for it.', 'point');
      void this.demo(t.good, t.to);
    }
  }

  /* ================================================================ */
  /* DOM                                                               */
  /* ================================================================ */

  private buildDom(): HTMLElement {
    const stat = (cls: string, label: string) => {
      const v = el('b', {}, '0');
      return [el('div', { class: `stat ${cls}` }, v, el('span', {}, label)), v] as const;
    };
    const [sScore, vScore] = stat('score', 'Score');
    const [sDel, vDel] = stat('delivered', 'Delivered');
    const [sSup, vSup] = stat('supplies', 'Supplies');
    const [sTime, vTime] = stat('time', 'Time');
    this.hud = { score: vScore, delivered: vDel, supplies: vSup, time: vTime };

    this.svg = sv('svg', { viewBox: `0 0 ${MAP_W} ${MAP_H}`, class: 'map' });
    this.windLayer = el('div', { class: 'wind-layer' });
    for (let i = 0; i < 16; i++) {
      this.windLayer.append(el('i', { style: `top:${(i * 61) % 100}%;left:${(i * 37) % 100}%;animation-delay:${(-i * 0.7).toFixed(1)}s` }));
    }

    const hudEl = el(
      'div',
      { class: 'hud' },
      el('div', { class: 'hud-title' }, el('span', { class: 'kicker' }, `${this.ch.region} · ${this.ch.era}`), el('b', {}, this.ch.name)),
      el('div', { class: 'hud-stats' }, sDel, sScore, this.mode === 'expedition' ? sSup : null, this.mode === 'expedition' ? sTime : null),
    );

    // Monsoon dial
    const dsvg = sv('svg', { viewBox: '0 0 120 120', class: 'dial' });
    sv('circle', { cx: 60, cy: 60, r: 54, class: 'dial-ring-bg' }, dsvg);
    const ring = sv('circle', { cx: 60, cy: 60, r: 54, class: 'dial-ring', transform: 'rotate(-90 60 60)' }, dsvg);
    sv('circle', { cx: 60, cy: 60, r: 44, class: 'dial-face' }, dsvg);
    for (const [t, x, y] of [['N', 60, 26], ['S', 60, 102], ['E', 98, 64], ['W', 22, 64]] as const) {
      const tx = sv('text', { x, y, class: 'dial-letter', 'text-anchor': 'middle' }, dsvg);
      tx.textContent = t;
    }
    const arrow = sv('g', { class: 'dial-arrow' }, dsvg);
    sv('path', { d: 'M60 30 L70 62 L60 56 L50 62 Z', class: 'dial-arrow-head' }, arrow);
    sv('rect', { x: 57, y: 56, width: 6, height: 34, rx: 3, class: 'dial-arrow-tail' }, arrow);
    const label = el('b', {}, '');
    const sub = el('span', {}, '');
    this.dial = { arrow, ring, label, sub };

    this.reqList = el('div', { class: 'req-list' });

    const soundBtn = el('button', { class: 'btn btn-icon', 'aria-label': 'Sound on or off' }, isMuted() ? '🔇' : '🔊');
    soundBtn.addEventListener('click', () => {
      setMuted(!isMuted());
      soundBtn.textContent = isMuted() ? '🔇' : '🔊';
    });

    const side = el(
      'aside',
      { class: 'side' },
      this.guide.root,
      el('div', { class: 'req-box' }, el('h2', {}, 'Requests'), this.reqList),
      el(
        'div',
        { class: 'wind-box' },
        dsvg,
        el(
          'div',
          { class: 'wind-text' },
          el('span', { class: 'kicker' }, 'The monsoon'),
          label,
          sub,
          el('button', { class: 'btn btn-small', onclick: () => !this.busy && this.turnSeason() }, 'Wait for the wind to turn'),
        ),
      ),
      el(
        'div',
        { class: 'side-actions' },
        el('button', { class: 'btn btn-hint', onclick: () => this.useHint() }, guidePortrait('think', 'hint-face'), 'Ask Dr. Tala'),
        soundBtn,
        el('button', { class: 'btn btn-icon', 'aria-label': 'Leave', onclick: () => this.confirmQuit() }, '✕'),
      ),
    );

    return el('section', { class: 'screen play' }, el('div', { class: 'map-area' }, this.svg, this.windLayer, hudEl), side);
  }

  private buildMapSvg() {
    const svg = this.svg;
    const defs = sv('defs', {}, svg);
    const pat = (id: string, href: string, size: number) => {
      const p = sv('pattern', { id, patternUnits: 'userSpaceOnUse', width: size, height: size }, defs);
      sv('image', { href, width: size, height: size, preserveAspectRatio: 'none' }, p);
    };
    pat('seaPat', 'art/map_sea_tile.png', 560);
    pat('landPat', 'art/map_land_tile.png', 520);
    const vg = sv('radialGradient', { id: 'vignette', cx: '50%', cy: '50%', r: '75%' }, defs);
    sv('stop', { offset: '55%', 'stop-color': '#06262a', 'stop-opacity': 0 }, vg);
    sv('stop', { offset: '100%', 'stop-color': '#06262a', 'stop-opacity': 0.55 }, vg);
    const sh = sv('filter', { id: 'landShadow', x: '-5%', y: '-5%', width: '110%', height: '110%' }, defs);
    sv('feDropShadow', { dx: 0, dy: 4, stdDeviation: 5, 'flood-color': '#05302f', 'flood-opacity': 0.55 }, sh);
    const de = sv('filter', { id: 'desat' }, defs);
    sv('feColorMatrix', { type: 'saturate', values: 0.55 }, de);
    const sil = sv('filter', { id: 'silhouette' }, defs);
    sv('feColorMatrix', { type: 'matrix', values: '0 0 0 0 0.29  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0.85 0' }, sil);
    const glow = sv('filter', { id: 'glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    sv('feGaussianBlur', { stdDeviation: 6, result: 'b' }, glow);
    const m = sv('feMerge', {}, glow);
    sv('feMergeNode', { in: 'b' }, m);
    sv('feMergeNode', { in: 'SourceGraphic' }, m);

    sv('rect', { width: MAP_W, height: MAP_H, class: 'sea-base' }, svg);
    sv('rect', { width: MAP_W, height: MAP_H, fill: 'url(#seaPat)' }, svg);
    sv('path', { d: this.map.graticulePath, class: 'graticule' }, svg);
    sv('path', { d: this.map.landPath, class: 'shallows' }, svg);
    sv('path', { d: this.map.landPath, class: 'land-base', filter: 'url(#landShadow)' }, svg);
    const lp = sv('g', { filter: 'url(#desat)' }, svg);
    sv('path', { d: this.map.landPath, fill: 'url(#landPat)', class: 'land-tex' }, lp);
    sv('path', { d: this.map.landPath, class: 'coast' }, svg);
    sv('rect', { width: MAP_W, height: MAP_H, fill: 'url(#vignette)', 'pointer-events': 'none' }, svg);

    for (const l of this.ch.seaLabels) {
      const [x, y] = this.map.project(l.at);
      const t = sv('text', { x, y, class: 'sea-label', 'text-anchor': 'middle', style: `font-size:${l.size ?? 26}px` }, svg);
      t.textContent = l.text;
    }
    for (const d of this.ch.decor) {
      const [x, y] = this.map.project(d.at);
      const g = sv('g', { class: 'decor', transform: `translate(${x} ${y})${d.flip ? ' scale(-1 1)' : ''}` }, svg);
      sv('image', { href: `art/decor_${d.i}.png`, x: -d.size / 2, y: -d.size / 2, width: d.size, height: d.size }, g);
    }
    sv('image', { href: 'art/map_compass.png', x: 34, y: MAP_H - 214, width: 170, height: 170, class: 'compass' }, svg);

    const L = (cls: string) => sv('g', { class: cls }, svg);
    this.layers = {
      routes: L('routes'),
      sites: L('sites'),
      bubbles: L('bubbles'),
      tokens: L('tokens'),
      voyage: L('voyage'),
      drag: L('drag'),
    };

    for (const s of this.ch.sites) this.renderSite(s);
  }

  private renderSite(s: Site) {
    const [x, y] = this.sitePx[s.id];
    const g = sv('g', { class: 'site', 'data-site': s.id, transform: `translate(${x} ${y})` }, this.layers.sites);
    sv('circle', { r: 78, class: 'site-target' }, g);
    sv('circle', { r: 70, class: 'site-hit' }, g);
    const inner = sv('g', { class: 'site-art' }, g);
    svgArt(inner, s.art, 0, -6, SITE_W, s.name);
    // Plaque: today's place name, with the archaeological site name beneath.
    const [dx, dy] = s.labelShift ?? [0, 0];
    const ly = (s.label === 'above' ? -SITE_W / 2 - 30 : SITE_W / 2 + 4) + dy;
    const pl = sv('g', { class: 'plaque', transform: `translate(${dx} ${ly})` }, g);
    const rect = sv('rect', { x: -80, y: -23, width: 160, height: 46, rx: 16 }, pl);
    const t1 = sv('text', { y: -2, 'text-anchor': 'middle', class: 'plaque-modern' }, pl);
    t1.textContent = s.modern;
    const t2 = sv('text', { y: 15, 'text-anchor': 'middle', class: 'plaque-ancient' }, pl);
    t2.textContent = s.modern.startsWith(s.name) ? 'ancient port' : `ancient ${s.name}`;
    // Size the plaque to its text once fonts have laid out.
    requestAnimationFrame(() =>
      void document.fonts.ready.then(() => {
        const w = Math.max(t1.getComputedTextLength(), t2.getComputedTextLength()) + 28;
        if (w > 28) {
          rect.setAttribute('x', String(-w / 2));
          rect.setAttribute('width', String(w));
        }
      }),
    );
    g.addEventListener('click', () => this.onSiteTap(s.id));
  }

  /* ================================================================ */
  /* Requests                                                          */
  /* ================================================================ */

  private goodAvailable(goodId: string) {
    const t = this.ch.trades.find((t) => t.good === goodId);
    if (!t) return true;
    if (this.delivered.has(t.id)) return false;
    return !t.unlockedBy || this.delivered.has(t.unlockedBy);
  }

  private fillRequests() {
    if (this.delivered.size === 0 && this.active.length === 0) {
      this.active = [this.ch.trades[0].id]; // tutorial: one request first
    } else {
      const open = (t: Trade) =>
        !this.delivered.has(t.id) && !this.active.includes(t.id) && (!t.unlockedBy || this.delivered.has(t.unlockedBy));
      const chain = this.ch.trades.filter((t) => open(t) && t.unlockedBy);
      const base = this.ch.trades.filter((t) => open(t) && !t.unlockedBy);
      for (const t of [...chain, ...base]) {
        if (this.active.length >= MAX_REQUESTS) break;
        if (this.active.some((a) => this.trade[a].to === t.to)) continue; // one request per community
        this.active.push(t.id);
      }
    }
    if (!this.focus || !this.active.includes(this.focus)) this.focus = this.active[0] ?? null;
  }

  private renderRequests() {
    this.reqList.replaceChildren();
    this.layers.bubbles.replaceChildren();
    for (const id of this.active) {
      const t = this.trade[id];
      const s = this.site[t.to];
      const g = this.good[t.good];
      const card = el(
        'button',
        { class: `req${id === this.focus ? ' focus' : ''}`, onclick: () => this.setFocus(id) },
        el('div', { class: 'req-sil' }, art(g.art, '?', 'sil')),
        el('div', { class: 'req-body' }, el('b', {}, `${s.modern} asks:`), el('span', { class: 'req-ancient' }, `ancient ${s.name}`), el('p', {}, `“${t.clue}”`)),
      );
      this.reqList.append(card);

      const [x, y] = this.sitePx[t.to];
      const [ox, oy] = s.bubbleOffset ?? [52, -84];
      const bx = x + ox;
      const by = y + oy;
      const outer = sv('g', { transform: `translate(${bx} ${by})` }, this.layers.bubbles);
      const b = sv('g', { class: `bubble${id === this.focus ? ' focus' : ''}` }, outer);
      sv('path', { d: 'M-38,-34 h76 a10,10 0 0 1 10,10 v52 a10,10 0 0 1 -10,10 h-46 l-18,18 l2,-18 h-14 a10,10 0 0 1 -10,-10 v-52 a10,10 0 0 1 10,-10 z', class: 'bubble-shape' }, b);
      const im = sv('image', { href: g.art, x: -28, y: -30, width: 56, height: 56, class: 'sil-svg' }, b);
      im.addEventListener('error', () => {
        im.remove();
        const q = sv('text', { y: 12, 'text-anchor': 'middle', class: 'bubble-q' }, b);
        q.textContent = '?';
      });
      sv('circle', { cx: 40, cy: -32, r: 12, class: 'bubble-dot' }, b);
      b.addEventListener('click', () => this.setFocus(id));
    }
    if (!this.active.length)
      this.reqList.append(el('p', { class: 'req-empty' }, this.delivered.size === this.ch.trades.length ? 'All requests delivered!' : 'Your canoe is on its way…'));
  }

  private setFocus(id: string) {
    sfx.tap();
    this.focus = id;
    this.renderRequests();
    const t = this.trade[id];
    this.pulseSite(t.to);
    this.guide.say(`${this.place(t.to)}: “${t.clue}”`, 'talk');
  }

  /* ================================================================ */
  /* Goods tokens & dragging                                           */
  /* ================================================================ */

  private tokenPos(goodId: string): [number, number] {
    const g = this.good[goodId];
    const [x, y] = this.sitePx[g.from];
    const [ox, oy] = this.site[g.from].tokenOffset;
    return [Math.min(MAP_W - 50, Math.max(50, x + ox)), Math.min(MAP_H - 50, Math.max(50, y + oy))];
  }

  private renderTokens() {
    this.layers.tokens.replaceChildren();
    for (const id of this.inStock) this.renderToken(id, false);
  }

  private renderToken(goodId: string, fresh: boolean) {
    const g = this.good[goodId];
    const [x, y] = this.tokenPos(goodId);
    const t = sv('g', { class: `token${fresh ? ' fresh' : ''}${this.selected === goodId ? ' selected' : ''}`, 'data-good': goodId, transform: `translate(${x} ${y})` }, this.layers.tokens);
    const body = sv('g', { class: 'token-body' }, t);
    sv('circle', { r: 44, class: 'token-disc' }, body);
    svgArt(body, g.art, 0, 0, 74, g.name);
    const w = Math.max(80, g.name.length * 8.6 + 22);
    sv('rect', { x: -w / 2, y: 44, width: w, height: 26, rx: 13, class: 'token-pill' }, body);
    const tx = sv('text', { y: 62, 'text-anchor': 'middle', class: 'token-name' }, body);
    tx.textContent = g.name;
    t.addEventListener('pointerdown', (e) => this.onTokenDown(e, goodId, t));
  }

  private toSvg(e: PointerEvent): [number, number] {
    const pt = this.svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(this.svg.getScreenCTM()!.inverse());
    return [p.x, p.y];
  }

  private nearestSite(p: [number, number], exclude: string): string | null {
    let best: string | null = null;
    let bd = 100;
    for (const [id, [x, y]] of Object.entries(this.sitePx)) {
      if (id === exclude) continue;
      const d = Math.hypot(p[0] - x, p[1] - y);
      if (d < bd) {
        bd = d;
        best = id;
      }
    }
    return best;
  }

  private onTokenDown(e: PointerEvent, goodId: string, tokenEl: SVGGElement) {
    if (this.busy || overlayOpen()) return;
    e.preventDefault();
    this.idleMs = 0;
    const from = this.good[goodId].from;
    const start = this.toSvg(e);
    const origin = this.tokenPos(goodId);
    let dragging = false;
    let target: string | null = null;
    let ghost: SVGGElement | null = null;
    let rope: SVGPathElement | null = null;
    let windTag: SVGGElement | null = null;

    const move = (ev: PointerEvent) => {
      const p = this.toSvg(ev);
      if (!dragging && Math.hypot(p[0] - start[0], p[1] - start[1]) > 10) {
        dragging = true;
        sfx.pick();
        this.selectGood(null);
        tokenEl.classList.add('lifted');
        rope = sv('path', { class: 'rope' }, this.layers.drag);
        ghost = sv('g', { class: 'ghost' }, this.layers.drag);
        sv('circle', { r: 46, class: 'token-disc' }, ghost);
        svgArt(ghost, this.good[goodId].art, 0, 0, 80, this.good[goodId].name);
        windTag = sv('g', { class: 'wind-tag' }, this.layers.drag);
        sv('rect', { x: -78, y: -18, width: 156, height: 36, rx: 18 }, windTag);
        sv('text', { y: 7, 'text-anchor': 'middle' }, windTag);
      }
      if (!dragging || !ghost || !rope || !windTag) return;
      ghost.setAttribute('transform', `translate(${p[0]} ${p[1]})`);
      const mx = (origin[0] + p[0]) / 2;
      const my = (origin[1] + p[1]) / 2 - 40;
      rope.setAttribute('d', `M${origin[0]},${origin[1]} Q${mx},${my} ${p[0]},${p[1]}`);
      const t = this.nearestSite(p, from);
      if (t !== target) {
        if (target) this.siteEl(target)?.classList.remove('target');
        target = t;
        if (target) this.siteEl(target)?.classList.add('target');
      }
      if (target) {
        const fair = fairWind(this.site[from].at, this.site[target].at, this.season);
        windTag.setAttribute('class', `wind-tag show ${fair ? 'fair' : 'foul'}`);
        windTag.setAttribute('transform', `translate(${p[0]} ${p[1] - 74})`);
        windTag.querySelector('text')!.textContent = fair ? '⛵ Fair wind' : 'Against the wind';
      } else {
        windTag.setAttribute('class', 'wind-tag');
      }
    };

    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (target) this.siteEl(target)?.classList.remove('target');
      if (!dragging) {
        this.selectGood(this.selected === goodId ? null : goodId);
        return;
      }
      const g = ghost as SVGGElement | null;
      rope?.remove();
      windTag?.remove();
      tokenEl.classList.remove('lifted');
      if (target) {
        g?.remove();
        void this.resolve(goodId, target);
      } else if (g) {
        // float back home
        const p = this.toSvg(ev);
        g.animate(
          [{ transform: `translate(${p[0]}px, ${p[1]}px)` }, { transform: `translate(${origin[0]}px, ${origin[1]}px)` }],
          { duration: 280, easing: 'ease-out' },
        ).onfinish = () => g.remove();
        sfx.drop();
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  private selectGood(id: string | null) {
    this.selected = id;
    this.layers.tokens.querySelectorAll('.token').forEach((t) => t.classList.toggle('selected', (t as SVGElement).dataset.good === id));
    if (id) {
      sfx.pick();
      this.guide.say(`You’re holding the ${this.good[id].name}. Now tap the community that needs it.`, 'point');
    }
  }

  private onSiteTap(siteId: string) {
    if (this.busy || overlayOpen()) return;
    this.idleMs = 0;
    if (this.selected) {
      const g = this.selected;
      if (this.good[g].from === siteId) return;
      this.selectGood(null);
      void this.resolve(g, siteId);
      return;
    }
    const req = this.active.find((a) => this.trade[a].to === siteId);
    if (req) this.setFocus(req);
    else this.guide.say(`${this.site[siteId].modern} — ancient ${this.site[siteId].name}: ${this.site[siteId].sub}.`, 'talk');
  }

  /** Today's place name without the country, for guide speech. */
  private place(id: string) {
    return this.site[id].modern.split(',')[0];
  }

  private siteEl(id: string) {
    return this.layers.sites.querySelector<SVGGElement>(`[data-site="${id}"]`);
  }

  private pulseSite(id: string) {
    const s = this.siteEl(id);
    if (!s) return;
    s.classList.remove('pulse');
    void s.getBoundingClientRect();
    s.classList.add('pulse');
  }

  /* ================================================================ */
  /* Resolving a drop                                                  */
  /* ================================================================ */

  private async resolve(goodId: string, siteId: string) {
    const reqId = this.active.find((a) => this.trade[a].to === siteId);
    const [sx, sy] = this.stagePos(this.sitePx[siteId]);
    if (!reqId) {
      sfx.drop();
      this.guide.say(`${this.place(siteId)} isn’t asking for anything right now. Look for a speech bubble on the map.`, 'think');
      return;
    }
    const t = this.trade[reqId];
    if (t.good !== goodId) {
      sfx.wrong();
      this.stats.wrongs++;
      this.wrongOn[t.id] = (this.wrongOn[t.id] ?? 0) + 1;
      this.siteEl(siteId)?.classList.add('shake');
      setTimeout(() => this.siteEl(siteId)?.classList.remove('shake'), 500);
      this.guide.say(t.wrong, 'think');
      if (this.mode === 'expedition') {
        this.supplies = Math.max(0, this.supplies - 1);
        floater('−1 supply', sx, sy - 40, 'bad');
        this.updateHud();
        if (this.supplies === 0) await this.end(false);
      }
      return;
    }
    await this.deliver(t);
  }

  private stagePos([x, y]: [number, number]): [number, number] {
    // map-area is at stage (0,0) and 1:1 with the SVG viewBox
    return [x, y];
  }

  private async deliver(t: Trade) {
    this.busy = true;
    this.idleMs = 0;
    const g = this.good[t.good];
    const from = this.site[g.from];
    const to = this.site[t.to];
    const fair = fairWind(from.at, to.at, this.season);
    const first = !this.wrongOn[t.id];

    this.inStock.delete(g.id);
    this.renderTokens();
    this.active = this.active.filter((a) => a !== t.id);
    this.renderRequests();
    this.guide.say(fair ? 'Fair winds — she flies!' : 'Sailing against the wind… this will be slow.', fair ? 'happy' : 'think');

    await this.sail(t, fair);

    this.delivered.add(t.id);
    this.collection.push({ name: g.name, art: g.art });
    const [sx, sy] = this.stagePos(this.sitePx[t.to]);
    sfx.success();
    this.sparkle(this.sitePx[t.to]);
    this.siteEl(t.to)?.classList.add('celebrate', 'traded');
    setTimeout(() => this.siteEl(t.to)?.classList.remove('celebrate'), 900);
    this.score += 100;
    floater('+100', sx, sy - 70, 'good');
    if (fair) {
      this.stats.fair++;
      this.score += 50;
      setTimeout(() => floater('Fair winds +50', sx, sy - 30, 'gold'), 250);
    }
    if (first) {
      this.stats.firstTry++;
      this.score += 50;
      setTimeout(() => floater('First try +50', sx, sy + 10, 'gold'), 500);
    }
    if (this.mode === 'expedition') this.supplies = Math.max(0, this.supplies - (fair ? 1 : 2));
    this.updateHud();
    this.guide.say(PRAISE[Math.floor(Math.random() * PRAISE.length)], 'happy');
    await wait(900);

    await this.factCard(t);
    const riddle = this.ch.riddles.find((r) => r.afterTrade === t.id);
    if (riddle) await this.riddle(riddle);

    // New goods come into stock
    const unlocked = this.ch.trades.filter((x) => x.unlockedBy === t.id).map((x) => x.good);
    for (const u of unlocked) {
      this.inStock.add(u);
      this.renderToken(u, true);
      sfx.pick();
      this.guide.say(`New cargo! ${this.place(this.good[u].from)} now has ${this.good[u].name} to trade.`, 'surprised');
    }

    this.fillRequests();
    this.renderRequests();
    this.busy = false;

    if (this.delivered.size === this.ch.trades.length) return this.finale();
    if (this.mode === 'expedition' && this.supplies === 0) return this.end(false);
    if (!unlocked.length) {
      const n = this.trade[this.focus!];
      if (n) this.guide.say(`Next: ${this.place(n.to)} asks — “${n.clue}”`, 'talk');
    }
  }

  private routePoints(t: Trade): [number, number][] {
    const from = this.site[this.good[t.good].from];
    return [from.at, ...t.via, this.site[t.to].at].map((p) => this.map.project(p));
  }

  private async sail(t: Trade, fair: boolean) {
    const pts = this.routePoints(t);
    const d = smoothPath(pts);
    const route = sv('path', { d, class: 'route sailing' }, this.layers.routes);
    const len = route.getTotalLength();
    route.style.strokeDasharray = `${len}`;
    route.style.strokeDashoffset = `${len}`;
    const boat = sv('g', { class: 'boat' }, this.layers.voyage);
    const bi = sv('g', {}, boat);
    svgArt(bi, 'art/boat_outrigger.png', 0, -18, 88, 'canoe');
    const cargo = sv('g', { transform: 'translate(0 -66)' }, boat);
    sv('circle', { r: 20, class: 'token-disc small' }, cargo);
    svgArt(cargo, this.good[t.good].art, 0, 0, 34, '');
    sfx.sail();

    const dur = Math.min(5200, Math.max(1800, len * (fair ? 2.1 : 3.6)));
    await new Promise<void>((resolve) => {
      const t0 = performance.now();
      let lastX = pts[0][0];
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const p = route.getPointAtLength(e * len);
        const dir = p.x < lastX - 0.3 ? -1 : p.x > lastX + 0.3 ? 1 : 0;
        if (dir) bi.setAttribute('transform', `scale(${dir} 1)`);
        lastX = p.x;
        boat.setAttribute('transform', `translate(${p.x} ${p.y})`);
        route.style.strokeDashoffset = `${len * (1 - e)}`;
        if (k < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
    boat.remove();
    route.style.strokeDasharray = '';
    route.style.strokeDashoffset = '';
    route.setAttribute('class', 'route done');
    if (t.portage) {
      const [a, b] = t.portage;
      sv('path', { d: `M${pts[a][0]},${pts[a][1]} L${pts[b][0]},${pts[b][1]}`, class: 'route portage' }, this.layers.routes);
    }
  }

  private sparkle([x, y]: [number, number]) {
    const g = sv('g', { class: 'sparkles', transform: `translate(${x} ${y})` }, this.layers.voyage);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const c = sv('circle', { r: 5 + (i % 3) * 2, class: `spark s${i % 3}` }, g);
      c.animate(
        [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * 110}px, ${Math.sin(a) * 110}px) scale(0.2)`, opacity: 0 }],
        { duration: 900, easing: 'cubic-bezier(.2,.7,.3,1)' },
      );
    }
    setTimeout(() => g.remove(), 950);
  }

  /** Ghost token glides from the cargo to its destination, twice. */
  private async demo(goodId: string, siteId: string) {
    const a = this.tokenPos(goodId);
    const b = this.sitePx[siteId];
    for (let i = 0; i < 2; i++) {
      const g = sv('g', { class: 'ghost demo' }, this.layers.drag);
      sv('circle', { r: 46, class: 'token-disc' }, g);
      svgArt(g, this.good[goodId].art, 0, 0, 80, '');
      sv('circle', { r: 16, cx: 26, cy: 30, class: 'finger' }, g);
      const anim = g.animate(
        [
          { transform: `translate(${a[0]}px, ${a[1]}px)`, opacity: 0 },
          { transform: `translate(${a[0]}px, ${a[1]}px)`, opacity: 1, offset: 0.15 },
          { transform: `translate(${b[0]}px, ${b[1]}px)`, opacity: 1, offset: 0.85 },
          { transform: `translate(${b[0]}px, ${b[1]}px)`, opacity: 0 },
        ],
        { duration: 2200, easing: 'ease-in-out' },
      );
      await anim.finished.catch(() => undefined);
      g.remove();
    }
  }

  /* ================================================================ */
  /* Wind                                                              */
  /* ================================================================ */

  private setSeason(s: Season, announce = true) {
    this.season = s;
    this.seasonMs = 0;
    this.dial.arrow.style.transform = `rotate(${s === 'NE' ? 225 : 45}deg)`;
    this.dial.label.textContent = s === 'NE' ? 'North-east monsoon' : 'South-west monsoon';
    this.dial.sub.textContent = s === 'NE' ? 'Winter · blows toward the south-west' : 'Summer · blows toward the north-east';
    this.windLayer.className = `wind-layer ${s.toLowerCase()}`;
    if (announce) {
      sfx.wind();
      this.guide.say(
        s === 'NE'
          ? 'The wind has turned! The north-east monsoon now carries ships south and west.'
          : 'The wind has turned! The south-west monsoon now carries ships north and east.',
        'surprised',
      );
    }
  }

  private turnSeason() {
    this.setSeason(this.season === 'NE' ? 'SW' : 'NE');
  }

  /* ================================================================ */
  /* Hints                                                             */
  /* ================================================================ */

  private useHint() {
    if (this.busy || overlayOpen() || !this.focus) return;
    this.idleMs = 0;
    const t = this.trade[this.focus];
    const g = this.good[t.good];
    const lvl = (this.hintLevel[t.id] ?? 0) + 1;
    this.hintLevel[t.id] = lvl;
    this.stats.hints++;
    sfx.tap();
    if (lvl === 1) {
      this.guide.say(`Hmm… ${t.nudge}`, 'think');
    } else {
      this.guide.say(`Try the ${g.name} from ${this.place(g.from)}. Drag it to ${this.place(t.to)}.`, 'point');
      const tok = this.layers.tokens.querySelector(`[data-good="${g.id}"]`);
      tok?.classList.add('hinted');
      setTimeout(() => tok?.classList.remove('hinted'), 4000);
      this.pulseSite(g.from);
      if (lvl >= 3) void this.demo(g.id, t.to);
    }
  }

  /* ================================================================ */
  /* Cards                                                             */
  /* ================================================================ */

  private introDialog() {
    let i = 0;
    return overlay<void>((close) => {
      const text = el('p', { class: 'dlg-text' }, this.ch.intro[0]);
      const btn = el('button', { class: 'btn btn-primary btn-big' }, 'Next');
      const dots = el('div', { class: 'dots' }, ...this.ch.intro.map((_, k) => el('i', { class: k === 0 ? 'on' : '' })));
      btn.addEventListener('click', () => {
        sfx.tap();
        i++;
        if (i >= this.ch.intro.length) return close();
        text.textContent = this.ch.intro[i];
        dots.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === i));
        if (i === this.ch.intro.length - 1) btn.textContent = 'Set sail!';
      });
      return el(
        'div',
        { class: 'card dialog' },
        guidePortrait('talk', 'dlg-face'),
        el('div', { class: 'dlg-body' }, el('span', { class: 'kicker' }, 'Dr. Tala · your guide'), text, el('div', { class: 'dlg-foot' }, dots, btn)),
      );
    });
  }

  private factCard(t: Trade) {
    const g = this.good[t.good];
    const from = this.site[g.from];
    const to = this.site[t.to];
    return overlay<void>((close) => {
      const more = el('p', { class: 'fact-more' }, t.more);
      const moreBtn = el('button', { class: 'btn btn-ghost' }, 'Learn more');
      moreBtn.addEventListener('click', () => {
        sfx.tap();
        more.classList.toggle('open');
        moreBtn.textContent = more.classList.contains('open') ? 'Show less' : 'Learn more';
      });
      return el(
        'div',
        { class: 'card fact' },
        t.photo
          ? el('div', { class: 'fact-art has-photo' }, photoFigure(t.photo, { art: g.art, name: g.name }), el('div', { class: 'fact-route' }, `${from.modern} → ${to.modern}`))
          : el('div', { class: 'fact-art' }, art(g.art, g.name, 'fact-img'), el('div', { class: 'fact-route' }, `${from.modern} → ${to.modern}`)),
        el(
          'div',
          { class: 'fact-body' },
          el('div', { class: 'fact-meta' }, el('span', { class: 'chip' }, t.date), el('span', { class: 'chip chip-jade' }, '✦ Added to your collection')),
          el('h2', {}, t.title),
          el('p', { class: 'fact-short' }, t.short),
          more,
          el('div', { class: 'fact-foot' }, moreBtn, el('button', { class: 'btn btn-primary btn-big', onclick: () => (sfx.tap(), close()) }, 'Continue')),
        ),
      );
    });
  }

  private riddle(r: Chapter['riddles'][number]) {
    const right = r.options[0];
    return overlay<void>((close) => {
      const opts = el('div', { class: 'riddle-opts' });
      const after = el('div', { class: 'riddle-after' });
      for (const o of shuffle([...r.options])) {
        const b = el('button', { class: 'btn btn-option' }, o);
        b.addEventListener('click', () => {
          if (opts.classList.contains('answered')) return;
          opts.classList.add('answered');
          const ok = o === right;
          b.classList.add(ok ? 'right' : 'wrong');
          opts.querySelectorAll('button').forEach((x) => x.textContent === right && x.classList.add('right'));
          if (ok) {
            sfx.success();
            this.stats.riddles++;
            this.score += 100;
            this.updateHud();
          } else sfx.wrong();
          after.replaceChildren(
            el('p', {}, el('b', {}, ok ? 'Correct! +100  ' : 'Not quite.  '), r.explain),
            el('button', { class: 'btn btn-primary btn-big', onclick: () => (sfx.tap(), close()) }, 'Continue'),
          );
          after.classList.add('open');
        });
        opts.append(b);
      }
      return el(
        'div',
        { class: 'card riddle' },
        guidePortrait('think', 'riddle-face'),
        el('div', { class: 'riddle-body' }, el('span', { class: 'kicker' }, 'Trader’s riddle · +100'), el('h2', {}, r.q), opts, after),
      );
    });
  }

  private confirmQuit() {
    if (overlayOpen()) return;
    void overlay<boolean>((close) =>
      el(
        'div',
        { class: 'card confirm' },
        el('h2', {}, 'Leave this voyage?'),
        el('p', {}, 'Your progress on this route will be lost.'),
        el(
          'div',
          { class: 'confirm-actions' },
          el('button', { class: 'btn btn-big', onclick: () => close(false) }, 'Keep sailing'),
          el('button', { class: 'btn btn-primary btn-big', onclick: () => close(true) }, 'Leave'),
        ),
      ),
    ).then((yes) => {
      if (yes) void this.end(false, true);
    });
  }

  /* ================================================================ */
  /* End                                                               */
  /* ================================================================ */

  private async finale() {
    this.busy = true;
    clearInterval(this.tick);
    sfx.fanfare();
    this.svg.classList.add('finale');
    this.guide.say(this.ch.outro, 'happy');
    await wait(1800);
    await overlay<void>((close) =>
      el(
        'div',
        { class: 'card bonus' },
        el('span', { class: 'kicker' }, 'Network restored!'),
        el('h2', {}, 'Bonus artifact'),
        this.ch.bonus.photo
          ? photoFigure(this.ch.bonus.photo, { art: this.ch.bonus.art, name: this.ch.bonus.name }, 'bonus-photo')
          : art(this.ch.bonus.art, this.ch.bonus.name, 'bonus-img'),
        el('h3', {}, this.ch.bonus.name),
        el('p', {}, this.ch.bonus.text),
        el('button', { class: 'btn btn-primary btn-big', onclick: () => (sfx.tap(), close()) }, 'See my results'),
      ),
    );
    this.collection.push({ name: this.ch.bonus.name, art: this.ch.bonus.art });
    await this.end(true);
  }

  private async end(completed: boolean, quit = false) {
    clearInterval(this.tick);
    this.busy = true;
    if (!completed && !quit && this.mode === 'expedition') {
      this.guide.say('We’re out of supplies — time to head home. You did well!', 'surprised');
      await wait(1800);
    }
    const secs = Math.round(this.elapsedMs / 1000);
    const breakdown: [string, number][] = [
      [`Deliveries × ${this.delivered.size}`, this.delivered.size * 100],
      [`Fair winds × ${this.stats.fair}`, this.stats.fair * 50],
      [`First tries × ${this.stats.firstTry}`, this.stats.firstTry * 50],
      [`Riddles × ${this.stats.riddles}`, this.stats.riddles * 100],
    ];
    if (this.mode === 'expedition' && completed) {
      breakdown.push([`Supplies left × ${this.supplies}`, this.supplies * 25]);
      breakdown.push(['Speed bonus', Math.max(0, 420 - secs) * 2]);
    }
    const score = breakdown.reduce((s, [, v]) => s + v, 0);
    let stars = 0;
    if (completed) stars = this.stats.wrongs <= 1 && this.stats.hints <= 1 ? 3 : this.stats.wrongs <= 4 ? 2 : 1;
    else if (this.delivered.size >= 3) stars = 1;
    this.finish({
      chapter: this.ch,
      mode: this.mode,
      completed,
      quit,
      score,
      stars,
      delivered: this.delivered.size,
      total: this.ch.trades.length,
      seconds: secs,
      breakdown,
      collection: this.collection,
    });
  }

  private updateHud() {
    this.hud.score.textContent = String(this.score);
    this.hud.delivered.textContent = `${this.delivered.size} / ${this.ch.trades.length}`;
    this.hud.supplies.textContent = String(this.supplies);
    this.hud.supplies.parentElement?.classList.toggle('low', this.supplies <= 3);
  }
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}
