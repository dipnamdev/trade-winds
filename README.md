# Trade Winds — Rebuild the Ancient Trade Routes

A touchscreen museum game for all ages. Visitors play an ancient sea trader: they read what
each community is asking for, drag the right cargo across a real map, and sail with
the monsoon to rebuild a trade network piece by piece.

The previous version of the game is kept in `legacy/`.

---

## Running it

```bash
npm install
npm run dev          # http://localhost:5173 — development, with live reload
npm run build        # production build into dist/
npm run preview      # serve the production build at http://localhost:4173
```

## Adding new art

1. Drop the AI-generated PNGs into `assets/incoming/` (see `docs/ASSET_REQUESTS.md`
   for the file list and prompts).
2. Run `python tools/process_art.py`. This resizes them, makes the map textures
   tile seamlessly, cuts the sea-decoration and guide sheets into single images,
   and writes everything to `public/art/`.

Until an image arrives, the game shows a neat labelled placeholder in its place,
so nothing breaks.

## Checking the map

`node tools/check_routes.mjs` tests every sea lane in the chapter against real
coastline data (Natural Earth, via `world-atlas`) and reports any stretch that
crosses land. Run it after editing waypoints in `src/data/jade.ts`.

---

## How it plays

- **Requests** — communities show a speech bubble with the *silhouette* of what
  they want, plus a clue (never the name). Kids can match shapes; adults read clues.
- **Drag or tap** — drag cargo from where it's made to where it's wanted, or tap the
  cargo and then tap the community.
- **Chains** — some cargo only appears after an earlier delivery (raw jade →
  carved earrings; carnelian → glass beads; Chinese mirror → spices through Óc Eo).
- **The monsoon** — the wind flips between north-east (winter) and south-west
  (summer) every 40 s, or when the player taps *Wait for the wind to turn*. Sailing
  with the wind is faster and earns a bonus. Every route matches the monsoon that
  historically carried it.
- **Hints** — *Ask Dr. Tala*: first a nudge, then she points out the right cargo,
  then demonstrates the drag.
- **Fact cards** — one short sentence after every delivery, with *Learn more*.
- **Riddles** — two quick three-option questions per chapter.
- **Modes** — *Explore* (no limits) or *Expedition* (15 supplies; each voyage
  costs 1 with the wind or 2 against; a wrong drop costs 1; plus a clock).
- **Results** — stars, score breakdown, the artifacts collected, and initials
  entered with on-screen letter wheels.

## Kiosk behaviour

- Fixed 1920×1080 layout, scaled to fit any screen.
- **Attract loop** when idle: title art, sailing canoe, rotating "Did you know?" facts,
  and today's top score.
- **Idle reset**: after 75 s without a touch, a 15-second "Still exploring?"
  countdown, then back to the attract loop for the next visitor.
- **Leaderboard** lives only in this browser (`localStorage`) and is cleared
  each day automatically.
- No network requests — fonts, map data and art are all bundled.
- Right-click menu and pinch zoom are disabled.

### Setting up a kiosk PC

The production build must be served over HTTP (browsers block module scripts on
`file://`). Simplest setup on the kiosk machine:

```bash
npm run build
python -m http.server 8080 --directory dist
```

Then start Chrome full-screen with no browser UI:

```
chrome.exe --kiosk --noerrdialogs --disable-pinch --overscroll-history-navigation=0 http://localhost:8080
```

---

## Files

```
src/data/jade.ts     chapter content — sites, goods, trades, clues, facts, riddles
src/data/types.ts    content types (add a new chapter by following jade.ts)
src/play.ts          the play screen: map, dragging, requests, wind, scoring
src/screens.ts       attract loop, route select, results + leaderboard
src/geo.ts           map projection, coastlines, smooth routes, wind maths
src/ui.ts            DOM helpers, overlays, Dr. Tala, placeholders
src/audio.ts         small synthesised sound set (no audio files needed)
src/store.ts         today's leaderboard (localStorage)
tools/process_art.py raw AI images → game-ready art
tools/check_routes.mjs  sea-lane vs coastline checker
```
