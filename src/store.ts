/* Today's leaderboard, kept only on this kiosk (localStorage).
   Boards from previous days are removed automatically. */

export interface Entry {
  name: string;
  score: number;
  stars: number;
  mode: 'explore' | 'expedition';
  chapter: string;
  at: number;
}

const PREFIX = 'tradewinds.board.';

function todayKey() {
  const d = new Date();
  return PREFIX + `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function prune() {
  try {
    const keep = todayKey();
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX) && k !== keep) localStorage.removeItem(k);
    }
  } catch {
    /* storage unavailable */
  }
}

export function loadBoard(): Entry[] {
  prune();
  try {
    return JSON.parse(localStorage.getItem(todayKey()) ?? '[]') as Entry[];
  } catch {
    return [];
  }
}

/** Adds an entry and returns its rank (0-based) in today's sorted board. */
export function addEntry(e: Entry): number {
  const board = loadBoard();
  board.push(e);
  board.sort((a, b) => b.score - a.score || a.at - b.at);
  const trimmed = board.slice(0, 50);
  try {
    localStorage.setItem(todayKey(), JSON.stringify(trimmed));
  } catch {
    /* storage unavailable */
  }
  return trimmed.indexOf(e);
}
