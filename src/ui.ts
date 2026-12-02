/* DOM helpers, overlays and the guide character. */
import type { Photo } from './data/types';

type Attrs = Record<string, string | number | boolean | undefined | null | EventListener>;
type Child = Node | string | null | undefined | false;

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'class') e.className = String(v);
    else if (k === 'html') e.innerHTML = String(v);
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children) if (c != null && c !== false) e.append(c);
  return e;
}

const SVGNS = 'http://www.w3.org/2000/svg';
export function sv<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number | undefined> = {},
  parent?: Element,
): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, String(v));
  parent?.append(e);
  return e;
}

/** <img> that turns into a labelled placeholder if the art file isn't there yet. */
export function art(src: string, label: string, cls = ''): HTMLElement {
  const img = el('img', { src, alt: label, class: cls, draggable: 'false' });
  img.addEventListener('error', () => {
    const ph = el('div', { class: `${cls} placeholder` }, el('span', {}, label));
    img.replaceWith(ph);
  });
  return img;
}

/** SVG <image> with the same fallback, centred on (cx, cy). */
export function svgArt(parent: Element, href: string, cx: number, cy: number, w: number, label: string, cls = '') {
  const g = sv('g', { class: cls }, parent);
  const img = sv('image', { href, x: cx - w / 2, y: cy - w / 2, width: w, height: w }, g);
  img.addEventListener('error', () => {
    img.remove();
    sv('circle', { cx, cy, r: w * 0.36, class: 'ph-disc' }, g);
    const t = sv('text', { x: cx, y: cy + 5, class: 'ph-text', 'text-anchor': 'middle' }, g);
    t.textContent = label.length > 14 ? label.slice(0, 13) + '…' : label;
  });
  return g;
}

/** A real museum photo in a frame, with caption and licence credit.
 *  `inset` shows the game's illustration of the same object in the corner. */
export function photoFigure(p: Photo, inset?: { art: string; name: string }, cls = ''): HTMLElement {
  const frame = el(
    'div',
    { class: 'photo-frame' },
    el('div', { class: 'photo-blur', style: `background-image:url(${p.src})` }),
    el('img', { src: p.src, alt: p.caption, class: 'photo-img', draggable: 'false' }),
    el('span', { class: 'photo-badge' }, '📷 Real object'),
    inset ? el('div', { class: 'photo-inset' }, art(inset.art, inset.name, 'photo-inset-img')) : null,
  );
  return el(
    'figure',
    { class: `photo ${cls}` },
    frame,
    el('figcaption', {}, el('span', {}, p.caption), el('small', {}, `${p.credit} · ${p.license}`)),
  );
}

export function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* ------------------------------------------------------------------ */
/* Overlays                                                             */
/* ------------------------------------------------------------------ */

let overlayCount = 0;
export const overlayOpen = () => overlayCount > 0;

/** Shows a modal card; resolves with whatever `close` was called with. */
export function overlay<T = void>(build: (close: (v: T) => void) => HTMLElement, cls = ''): Promise<T> {
  const stage = document.getElementById('stage')!;
  return new Promise<T>((resolve) => {
    overlayCount++;
    const back = el('div', { class: `overlay ${cls}` });
    const close = (v: T) => {
      back.classList.add('leaving');
      setTimeout(() => back.remove(), 260);
      overlayCount--;
      resolve(v);
    };
    back.append(build(close));
    stage.append(back);
    requestAnimationFrame(() => back.classList.add('shown'));
  });
}

export function clearOverlays() {
  document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
  overlayCount = 0;
}

/* ------------------------------------------------------------------ */
/* Guide — Dr. Tala                                                     */
/* ------------------------------------------------------------------ */

export type Mood = 'talk' | 'happy' | 'think' | 'surprised' | 'point';

export function guidePortrait(mood: Mood, cls = 'guide-img'): HTMLElement {
  const img = el('img', { src: `art/guide_${mood}.png`, alt: 'Dr. Tala, your guide', class: cls, draggable: 'false' });
  img.addEventListener('error', () => {
    img.replaceWith(el('div', { class: `${cls} guide-ph` }, el('span', {}, 'Dr. Tala')));
  });
  return img;
}

export class Guide {
  root: HTMLElement;
  private face: HTMLElement;
  private bubble: HTMLElement;
  private mood: Mood = 'talk';

  constructor() {
    this.face = guidePortrait('talk');
    this.bubble = el('div', { class: 'guide-bubble' });
    this.root = el('div', { class: 'guide' }, el('div', { class: 'guide-face' }, this.face), this.bubble);
  }

  say(text: string, mood: Mood = 'talk') {
    if (mood !== this.mood) {
      const next = guidePortrait(mood);
      this.face.replaceWith(next);
      this.face = next;
      this.mood = mood;
    }
    this.bubble.classList.remove('pop');
    void this.bubble.offsetWidth;
    this.bubble.textContent = text;
    this.bubble.classList.add('pop');
  }
}

/* Floating "+100" style text in stage coordinates. */
export function floater(text: string, x: number, y: number, kind: 'good' | 'bad' | 'gold' = 'good') {
  const stage = document.getElementById('stage')!;
  const f = el('div', { class: `floater ${kind}`, style: `left:${x}px;top:${y}px` }, text);
  stage.append(f);
  setTimeout(() => f.remove(), 1700);
}
