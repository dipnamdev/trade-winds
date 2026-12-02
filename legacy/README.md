# Map-Based Trade Route Challenge

An interactive exhibit game for a digital museum of ancient native communities.
Players rebuild six real trade networks by moving goods between the place they
were made and the place archaeologists actually excavated them.

Built as plain HTML5 / CSS / JavaScript — **no dependencies, no build step, no
network requests**. Drop the folder on any web server, or open `index.html`
directly from disk.

---

## Running it

Any static server works:

```bash
python -m http.server 8123
```

Then open <http://localhost:8123>. Opening `index.html` from the filesystem
works too — nothing is fetched at runtime.

---

## Sharing it with someone (free hosting)

This is a static site with only relative paths, so any free static host works
and no build step or server runtime is needed. It has been verified to run
correctly from a nested subpath, so GitHub Pages project URLs
(`user.github.io/repo/`) work as-is.

### Fastest — Netlify Drop, no CLI and no git

1. Run `python tools/build.py` (optional — the multi-file version deploys fine too).
2. Go to <https://app.netlify.com/drop>.
3. Drag the whole project folder onto the page.
4. You get a public `https://<random-name>.netlify.app` link straight away.

Free tier, no card. Rename the site under *Site configuration → Change site
name* to get something like `trade-route-demo.netlify.app`. Re-dragging the
folder redeploys it.

Cloudflare Pages (<https://pages.cloudflare.com>) works the same way and has a
more generous free bandwidth allowance if the client shares it around.

### Best if you'll keep updating it — GitHub Pages

```bash
git init
git add .
git commit -m "Map-Based Trade Route Challenge"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source: Deploy from a branch →
`main` / `/ (root)`**. The site appears at
`https://<you>.github.io/<repo>/` within a minute or two, and every future
`git push` redeploys it.

### Single file, for email or a USB stick

`python tools/build.py` writes `dist/index.html` — the whole game inlined into
one ~120 KB file with no external requests. Email it, drop it in shared
storage, or open it straight from disk; it needs no server at all.

`dist/artifact.html` is the same content without the
`<!doctype>`/`<html>`/`<head>`/`<body>` wrapper, for hosts that supply their own
page skeleton.

### What to tell the client

- Works in any current browser, on desktop, tablet and phone.
- Scores are stored in that browser's `localStorage`, so the leaderboard is
  per-device — it is a demo of the mechanic, not a shared high-score table.
  A shared leaderboard would need a backend.
- Nothing is tracked and nothing is sent anywhere.

---

## The six networks

| Route | Region | Era | Difficulty | Mechanic |
|---|---|---|---|---|
| The Roads of Ancient India | South Asia | c. 2600 BCE – 500 CE | Easy — start here | goods → destination |
| The Amber Road | Europe | c. 1600 BCE – 400 CE | Challenging | goods → destination |
| The Maritime Jade Road | Southeast Asia | c. 2000 BCE – 500 CE | Moderate | goods → destination |
| The Hopewell Interaction Sphere | North America | c. 200 BCE – 500 CE | Easy | finds → **source** |
| Africa & the Indian Ocean World | Africa · Indian Ocean | c. 700 – 1500 CE | Moderate | goods → destination |
| Exchange in the Ancient Americas | The Americas | c. 900 BCE – 1500 CE | Moderate | goods → destination |

30 trade legs in total, each with a dated fact panel and a multiple-choice
question. The difficulty chip on each card reflects how tightly the drop
markers cluster at that route's zoom, plus how familiar the sites are.

**The South Asia route is entirely internal.** Every consignment is quarried,
dived for or carved somewhere in the subcontinent — Badakhshan lapis, Gujarat
carnelian, Chunar sandstone, Mathura ivory, Gulf of Mannar conch — and
delivered somewhere else in it, from Mohenjo-daro and Harappa to Lumbini,
Begram and Bengal. It has the most widely spaced markers of any route and the
longest clock, which makes it the natural first stop.

**Hopewell runs backwards on purpose.** Every Hopewell find comes from the same
few square kilometres of the Ohio valley, so "where did it end up?" is not a map
question. The puzzle instead asks where the raw material came from — which is
the question the archaeology actually asks. Any route can opt into this by
setting `direction: 'to-origin'`.

---

## How it plays

- Drag a consignment from the manifest onto the map, or tap it and then tap a
  site. Both paths work with mouse, touch and keyboard.
- Hovering or holding a card reveals its other end as a red pin.
- A correct placement animates the trade arc, awards points, and opens a fact +
  quiz panel.
- A wrong placement costs 25 points and 8 seconds, and breaks the streak.
- Dropping on open water is free — the consignment stays in hand.
- Three hints per round, 40 points each.

Scoring: 100 per placement, up to 60 for speed, +25 per streak step (capped at
100), 75 per correct quiz answer, and 2 points per second left when the round is
completed. Scores are kept per route in `localStorage`.

---

## Files

```
index.html          markup and screen structure
css/style.css       the whole theme
js/worldmap.js      coastline data, equirectangular projection, region framing
js/routes.js        all historical content — the file to edit for new material
js/icons.js         every trade good, drawn as an inline SVG glyph
js/game.js          game loop, drag handling, map rendering, scoring
tools/build.py      inlines everything into dist/ as a single HTML file
```

### Why there are no image files

The two things a map game normally needs licences for are the basemap and the
artefact pictures. Both are generated here instead:

- **The basemap** is hand-generalised coastline data in `worldmap.js`, rendered
  as closed Catmull-Rom splines so a modest number of points still reads as a
  flowing coastline at regional zoom.
- **The goods** are SVG glyphs in `icons.js`.

The projection is plain equirectangular, so every site is placed by its true
latitude and longitude. `boxForRoute()` frames each route from its own
coordinates — add a leg and the view reframes itself.

The map's geographic accuracy is checkable in the browser console: each
landmass is a filled path, so `isPointInFill` will tell you whether any lat/lon
is land or water.

---

## Adding or editing content

Everything a curator would want to change lives in `js/routes.js`. A leg looks
like this:

```js
{
  good: 'Baltic Amber',
  icon: 'amber',                                   // key in js/icons.js
  origin: { name: 'Sambian Peninsula', lon: 20.5, lat: 54.9 },
  dest:   { name: 'Aquileia', lon: 13.37, lat: 45.77, label: 'Aquileia' },
  date:   '1st c. CE',
  fact:   '…shown above the question…',
  quiz:   { q: '…', options: ['correct first', '…', '…', '…'], answer: 0 },
}
```

`label` is the short name drawn on the map; `name` is the full name used in
prose. Options are shuffled at runtime, so `answer` indexes the array as
written. New goods need a glyph added to `ICONS` in `js/icons.js`.

Markers that would overlap are relaxed apart automatically and keep a leader
line back to their true coordinate, and labels are placed into whichever slot is
free — so clustered sites stay readable and tappable without hand-tuning.

---

## Accessibility and kiosk notes

- Full keyboard path: cards and sites are focusable; Enter/Space picks up and
  places; Escape drops the held consignment.
- Touch targets grow on narrow screens; the layout stacks below 1000 px.
- `prefers-reduced-motion` disables the animations.
- Nothing is fetched, so it runs on an offline gallery machine.

---

## A note on the history

Sites, materials and dates come from published archaeology, and each leg carries
its own date because these networks were not contemporary with one another —
the Americas route spans Chavín (c. 900 BCE) to the Aztec empire (c. 1500 CE).

Two places where the brief's examples were deliberately not followed:

- **Mesoamerican obsidian at Mississippian sites** is not well supported, so it
  is not used. The Americas route uses sourced exchanges instead — Pachuca green
  obsidian at Kaminaljuyú, Ecuadorian *Spondylus* at Chavín de Huántar,
  Southwest turquoise at Chichén Itzá, scarlet macaws at Chaco Canyon.
- **Cowries and the Yoruba** are kept, as suggested, but framed carefully: the
  shells are Maldivian, the route is via the Indian Ocean and the Sahara, and
  the claim made is about their use as currency rather than a specific dig.
