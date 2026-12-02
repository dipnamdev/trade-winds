import type { Chapter, Photo } from './data/types';
import type { Mode, PlayResult } from './play';
import { el, art, overlay, guidePortrait } from './ui';
import { sfx } from './audio';
import { addEntry, loadBoard, type Entry } from './store';

/* ------------------------------------------------------------------ */
/* Attract screen — loops while nobody is playing                       */
/* ------------------------------------------------------------------ */

export function attractScreen(facts: string[], onStart: () => void): { root: HTMLElement; dispose: () => void } {
  const fact = el('p', { class: 'attract-fact' }, facts[0]);
  const top = loadBoard()[0];
  const root = el(
    'section',
    { class: 'screen attract', onpointerdown: () => (sfx.tap(), onStart()) },
    el('div', { class: 'attract-bg', style: "background-image:url(art/title_keyart.jpg), radial-gradient(ellipse at 50% 30%, #2d8a87, #0b3336 70%)" }),
    el('div', { class: 'attract-sea' }, el('img', { src: 'art/boat_outrigger.png', class: 'attract-boat', alt: '', onerror: hideSelf })),
    el(
      'div',
      { class: 'attract-title' },
      el('span', { class: 'kicker' }, 'An interactive voyage'),
      el('h1', {}, 'Trade ', el('em', {}, 'Winds')),
      el('p', { class: 'attract-sub' }, 'Rebuild the trade routes that connected the ancient world'),
    ),
    el('div', { class: 'attract-cta' }, el('span', { class: 'cta-ring' }), 'Touch anywhere to begin'),
    el('div', { class: 'attract-foot' }, el('div', { class: 'attract-dyk' }, el('span', { class: 'kicker' }, 'Did you know?'), fact), top ? el('div', { class: 'attract-top' }, el('span', { class: 'kicker' }, 'Today’s top trader'), el('b', {}, `${top.name} · ${top.score}`)) : null),
  );
  let i = 0;
  const timer = window.setInterval(() => {
    i = (i + 1) % facts.length;
    fact.classList.remove('in');
    void fact.offsetWidth;
    fact.textContent = facts[i];
    fact.classList.add('in');
  }, 7000);
  return { root, dispose: () => clearInterval(timer) };
}

function hideSelf(this: HTMLElement) {
  this.style.display = 'none';
}

/* ------------------------------------------------------------------ */
/* Route select                                                         */
/* ------------------------------------------------------------------ */

const COMING = [
  { name: 'The Roads of Ancient India', region: 'South Asia', twist: 'Overland caravans' },
  { name: 'The Amber Road', region: 'Europe', twist: 'Rivers & mountain passes' },
  { name: 'The Hopewell World', region: 'North America', twist: 'Archaeologist’s lab' },
  { name: 'Africa & the Indian Ocean', region: 'Africa · Indian Ocean', twist: 'Cowrie-shell money' },
  { name: 'The Ancient Americas', region: 'The Americas', twist: 'Hand-to-hand relay' },
];

export function chapterScreen(chapters: Chapter[], onPick: (c: Chapter, m: Mode) => void, onBack: () => void): HTMLElement {
  const pickMode = (c: Chapter) => {
    sfx.tap();
    void overlay<Mode | null>((close) =>
      el(
        'div',
        { class: 'card mode-card' },
        el('span', { class: 'kicker' }, c.region),
        el('h2', {}, c.name),
        el('p', {}, 'How would you like to sail?'),
        el(
          'div',
          { class: 'modes' },
          el(
            'button',
            { class: 'mode', onclick: () => close('explore') },
            el('span', { class: 'mode-ico' }, '🧭'),
            el('b', {}, 'Explore'),
            el('span', {}, 'Relaxed. No limits — take your time and enjoy the stories.'),
          ),
          el(
            'button',
            { class: 'mode mode-exp', onclick: () => close('expedition') },
            el('span', { class: 'mode-ico' }, '⛵'),
            el('b', {}, 'Expedition'),
            el('span', {}, 'Limited supplies and a clock. Sail with the wind for a high score!'),
          ),
        ),
        el('button', { class: 'btn btn-ghost', onclick: () => close(null) }, 'Back'),
      ),
    ).then((m) => m && onPick(c, m));
  };

  return el(
    'section',
    { class: 'screen chapters' },
    el(
      'header',
      { class: 'ch-head' },
      el('div', {}, el('span', { class: 'kicker' }, 'Choose your voyage'), el('h1', {}, 'Where will you trade?')),
      el(
        'div',
        { class: 'ch-actions' },
        el('button', { class: 'btn btn-ghost', onclick: () => (sfx.tap(), showCredits(chapters)) }, 'Image credits'),
        el('button', { class: 'btn btn-ghost', onclick: () => (sfx.tap(), onBack()) }, '← Back'),
      ),
    ),
    el(
      'div',
      { class: 'ch-grid' },
      ...chapters.map((c) =>
        el(
          'button',
          { class: 'ch-card open', onclick: () => pickMode(c) },
          el('div', { class: 'ch-cover', style: `background-image:url(${c.cover})` }),
          el('div', { class: 'ch-info' }, el('span', { class: 'kicker' }, c.region), el('b', {}, c.name), el('span', { class: 'ch-meta' }, `${c.trades.length} trades · ${c.era}`)),
          el('span', { class: 'ch-play' }, 'Play'),
        ),
      ),
      ...COMING.map((c) =>
        el(
          'div',
          { class: 'ch-card locked' },
          el('div', { class: 'ch-cover' }, el('span', { class: 'lock' }, 'Coming soon')),
          el('div', { class: 'ch-info' }, el('span', { class: 'kicker' }, c.region), el('b', {}, c.name), el('span', { class: 'ch-meta' }, c.twist)),
        ),
      ),
    ),
  );
}

function showCredits(chapters: Chapter[]) {
  const photos: Photo[] = chapters.flatMap((c) => [...c.trades.map((t) => t.photo), c.bonus.photo]).filter((p): p is Photo => !!p);
  void overlay<void>((close) =>
    el(
      'div',
      { class: 'card credits' },
      el('span', { class: 'kicker' }, 'Thank you'),
      el('h2', {}, 'Photographs of real objects'),
      el(
        'ul',
        {},
        ...photos.map((p) =>
          el('li', {}, el('img', { src: p.src, alt: '' }), el('div', {}, el('b', {}, p.caption), el('small', {}, `${p.credit} · ${p.license} · ${p.url}`))),
        ),
      ),
      el('p', {}, 'Illustrations were created for this game. Map data: Natural Earth (public domain).'),
      el('button', { class: 'btn btn-primary btn-big', onclick: () => (sfx.tap(), close()) }, 'Close'),
    ),
  );
}

/* ------------------------------------------------------------------ */
/* Results                                                              */
/* ------------------------------------------------------------------ */

export function resultsScreen(r: PlayResult, onAgain: () => void, onDone: () => void): HTMLElement {
  const stars = el('div', { class: 'stars' }, ...[0, 1, 2].map((i) => el('span', { class: i < r.stars ? 'on' : '', style: `animation-delay:${0.3 + i * 0.25}s` }, '★')));
  const headline = r.completed
    ? r.stars === 3
      ? 'Master Trader!'
      : r.stars === 2
        ? 'Skilled Trader!'
        : 'Network restored!'
    : 'Voyage over';

  // Initials picker (no keyboard on a kiosk)
  const letters = ['A', 'A', 'A'];
  const wheels = letters.map((_, i) => {
    const v = el('b', {}, letters[i]);
    const spin = (d: number) => {
      sfx.tap();
      const c = (letters[i].charCodeAt(0) - 65 + d + 26) % 26;
      letters[i] = String.fromCharCode(65 + c);
      v.textContent = letters[i];
    };
    return el('div', { class: 'wheel' }, el('button', { class: 'wheel-btn', 'aria-label': 'Next letter', onclick: () => spin(1) }, '▲'), v, el('button', { class: 'wheel-btn', 'aria-label': 'Previous letter', onclick: () => spin(-1) }, '▼'));
  });
  const board = el('ol', { class: 'board' });
  const renderBoard = (mine?: Entry) => {
    const list = loadBoard().slice(0, 8);
    board.replaceChildren(
      ...(list.length
        ? list.map((e, i) =>
            el('li', { class: e === mine || (mine && e.at === mine.at) ? 'me' : '' }, el('span', { class: 'rank' }, String(i + 1)), el('span', { class: 'who' }, e.name), el('span', { class: 'st' }, '★'.repeat(e.stars)), el('b', {}, String(e.score))),
          )
        : [el('li', { class: 'empty' }, 'Be the first on today’s board!')]),
    );
  };
  renderBoard();
  const save = el('button', { class: 'btn btn-primary btn-big' }, 'Save my score');
  const saveBox = el('div', { class: 'save-box' }, el('span', { class: 'kicker' }, 'Your initials'), el('div', { class: 'wheels' }, ...wheels), save);
  save.addEventListener('click', () => {
    sfx.success();
    const e: Entry = { name: letters.join(''), score: r.score, stars: r.stars, mode: r.mode, chapter: r.chapter.id, at: Date.now() };
    const rank = addEntry(e);
    renderBoard(e);
    saveBox.replaceChildren(el('p', { class: 'saved' }, rank === 0 ? '🏆 Top of today’s board!' : `Saved — you’re #${rank + 1} today!`));
  });

  return el(
    'section',
    { class: 'screen results' },
    el(
      'div',
      { class: 'res-left card' },
      el('div', { class: 'res-head' }, guidePortrait(r.stars >= 2 ? 'happy' : 'talk', 'res-face'), el('div', {}, el('span', { class: 'kicker' }, r.chapter.name), el('h1', {}, headline), stars)),
      el('div', { class: 'res-score' }, el('span', {}, 'Score'), el('b', {}, String(r.score))),
      el('ul', { class: 'breakdown' }, ...r.breakdown.map(([k, v]) => el('li', {}, el('span', {}, k), el('b', {}, `+${v}`)))),
      el('div', { class: 'shelf-box' }, el('span', { class: 'kicker' }, `Your collection · ${r.collection.length} artifacts`), el('div', { class: 'shelf' }, ...r.collection.map((c) => el('div', { class: 'shelf-item' }, art(c.art, c.name, 'shelf-img'), el('span', {}, c.name))))),
    ),
    el(
      'div',
      { class: 'res-right card' },
      r.quit ? null : saveBox,
      el('div', { class: 'board-box' }, el('span', { class: 'kicker' }, 'Today’s top traders · this kiosk'), board),
      el('div', { class: 'res-actions' }, el('button', { class: 'btn btn-big', onclick: () => (sfx.tap(), onAgain()) }, 'Sail again'), el('button', { class: 'btn btn-primary btn-big', onclick: () => (sfx.tap(), onDone()) }, 'Finish')),
    ),
  );
}
