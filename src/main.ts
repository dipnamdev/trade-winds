import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import './styles.css';

import { JADE } from './data/jade';
import type { Chapter } from './data/types';
import { Play, type Mode } from './play';
import { attractScreen, chapterScreen, resultsScreen } from './screens';
import { clearOverlays, el, overlay } from './ui';

const CHAPTERS: Chapter[] = [JADE];
const IDLE_WARN_MS = 75_000;
const IDLE_GRACE_S = 15;

const stage = document.getElementById('stage')!;

/* ------------------------------------------------------------------ */
/* Fixed 1920×1080 stage, scaled to fit any screen                      */
/* ------------------------------------------------------------------ */
function fit() {
  const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `translate(-50%, -50%) scale(${s})`;
}
window.addEventListener('resize', fit);
fit();

// Kiosk hygiene: no context menu, no pinch zoom, no text selection.
window.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

/* ------------------------------------------------------------------ */
/* Screens                                                               */
/* ------------------------------------------------------------------ */
let current: { root: HTMLElement; dispose?: () => void } | null = null;
let play: Play | null = null;
let onAttract = true;

function show(root: HTMLElement, dispose?: () => void) {
  current?.dispose?.();
  current?.root.remove();
  current = { root, dispose };
  stage.append(root);
  requestAnimationFrame(() => root.classList.add('active'));
}

function goAttract() {
  clearOverlays();
  play?.destroy();
  play = null;
  onAttract = true;
  const facts = CHAPTERS.flatMap((c) => c.trades.map((t) => t.short));
  const a = attractScreen(facts, goChapters);
  show(a.root, a.dispose);
}

function goChapters() {
  onAttract = false;
  show(chapterScreen(CHAPTERS, startPlay, goAttract));
}

async function startPlay(ch: Chapter, mode: Mode) {
  clearOverlays();
  const p = new Play(ch, mode);
  play = p;
  if (import.meta.env.DEV) (window as unknown as { __play: Play }).__play = p;
  show(p.root, () => p.destroy());
  void p.start();
  const r = await p.done;
  if (play !== p) return; // reset by idle timeout
  play = null;
  if (r.quit) return goChapters();
  show(resultsScreen(r, () => startPlay(ch, mode), goAttract));
}

/* ------------------------------------------------------------------ */
/* Idle reset — return to the attract loop when a visitor walks away     */
/* ------------------------------------------------------------------ */
let lastTouch = Date.now();
let warning = false;
const touched = () => (lastTouch = Date.now());
['pointerdown', 'pointermove', 'keydown'].forEach((ev) => window.addEventListener(ev, touched, { passive: true }));

setInterval(() => {
  if (onAttract || warning || Date.now() - lastTouch < IDLE_WARN_MS) return;
  warning = true;
  let left = IDLE_GRACE_S;
  void overlay<boolean>((close) => {
    const n = el('b', { class: 'idle-count' }, String(left));
    const t = window.setInterval(() => {
      left--;
      n.textContent = String(left);
      if (left <= 0) {
        clearInterval(t);
        close(false);
      }
    }, 1000);
    return el(
      'div',
      { class: 'card idle' },
      el('h2', {}, 'Still exploring?'),
      el('p', {}, 'The voyage will reset for the next visitor in'),
      n,
      el('button', { class: 'btn btn-primary btn-big', onclick: () => (clearInterval(t), close(true)) }, 'I’m still here!'),
    );
  }, 'idle-overlay').then((stay) => {
    warning = false;
    touched();
    if (!stay) goAttract();
  });
}, 1000);

goAttract();
