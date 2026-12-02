/* Small synthesised sound set — no audio files, works offline.
   Swap for recorded sounds later by replacing play(). */

let ctx: AudioContext | null = null;
let muted = false;

function ac(): AudioContext | null {
  if (muted) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.18) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function whoosh(dur = 1.2, vol = 0.12) {
  const c = ac();
  if (!c) return;
  const n = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / n);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(400, c.currentTime);
  f.frequency.linearRampToValueAtTime(900, c.currentTime + dur);
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(c.destination);
  src.start();
}

export const sfx = {
  pick: () => tone(660, 0, 0.12, 'triangle', 0.12),
  drop: () => tone(440, 0, 0.1, 'triangle', 0.1),
  sail: () => whoosh(1.4),
  wind: () => whoosh(2.2, 0.16),
  success: () => {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.35, 'triangle', 0.14));
  },
  wrong: () => {
    tone(220, 0, 0.22, 'sine', 0.16);
    tone(185, 0.12, 0.3, 'sine', 0.14);
  },
  tap: () => tone(880, 0, 0.06, 'sine', 0.08),
  fanfare: () => {
    [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.45, 'triangle', 0.14));
  },
};

export function setMuted(m: boolean) {
  muted = m;
}
export function isMuted() {
  return muted;
}
