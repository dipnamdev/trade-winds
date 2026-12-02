export type LonLat = [number, number];

export interface Site {
  id: string;
  /** Archaeological / historical name, used in the stories. */
  name: string;
  /** Where it is today — shown as the main label on the map. */
  modern: string;
  /** One short line under the name, e.g. "Taiwan · jade quarry". */
  sub: string;
  at: LonLat;
  art: string;
  /** Where the goods token sits relative to the settlement, in map px. */
  tokenOffset: [number, number];
  /** Where the request bubble sits relative to the settlement (default [52, -84]). */
  bubbleOffset?: [number, number];
  /** Where the name plaque sits: below (default) or above. */
  label?: 'below' | 'above';
  /** Extra nudge for the name plaque, in map px, to avoid neighbours. */
  labelShift?: [number, number];
}

/** A real photograph of a real object, shown on the fact card. */
export interface Photo {
  src: string;
  /** What the object is, where it is now. */
  caption: string;
  /** Photographer / institution. */
  credit: string;
  license: 'CC0' | 'Public domain' | 'CC BY-SA 2.0' | 'CC BY-SA 3.0';
  /** Source page, for the credits list. */
  url: string;
}

export interface Good {
  id: string;
  name: string;
  art: string;
  /** Site that makes / supplies it. */
  from: string;
}

export interface Trade {
  id: string;
  good: string;
  to: string;
  /** Trade that must be delivered before this good is in stock. */
  unlockedBy?: string;
  /** What the community says — a riddle, never the good's name. */
  clue: string;
  /** Hint level 1: a nudge in plain words. */
  nudge: string;
  /** Said when the player drops the wrong good on this community. */
  wrong: string;
  /** Sea lanes between origin and destination (excluding the end points). */
  via: LonLat[];
  /** Overland stretch drawn dashed (portage): [from, to] indices into the full
   *  path [origin, ...via, destination]. */
  portage?: [number, number];
  date: string;
  /** Fact card headline. */
  title: string;
  /** One sentence, readable by a ten-year-old. */
  short: string;
  /** "Learn more" text. */
  more: string;
  photo?: Photo;
}

export interface Riddle {
  afterTrade: string;
  q: string;
  /** First option is correct; shuffled at runtime. Keep lengths similar. */
  options: [string, string, string];
  explain: string;
}

export interface Chapter {
  id: string;
  name: string;
  region: string;
  era: string;
  cover: string;
  intro: string[];
  outro: string;
  bounds: { lon: [number, number]; lat: [number, number] };
  sites: Site[];
  goods: Good[];
  trades: Trade[];
  riddles: Riddle[];
  /** Bonus artifact awarded when every trade is delivered. */
  bonus: { name: string; art: string; text: string; photo?: Photo };
  /** Sea decorations: art index (decor_N.png) at a position. */
  decor: { i: number; at: LonLat; size: number; flip?: boolean }[];
  /** Short place labels painted on the sea. */
  seaLabels: { text: string; at: LonLat; size?: number }[];
}
