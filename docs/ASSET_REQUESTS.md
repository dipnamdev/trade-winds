# Trade Winds — Image Requests (Batch 1: Jade Road prototype)

---

## INSTRUCTIONS FOR THE IMAGE-GENERATION AGENT — read fully before starting

You are producing the art for an educational **museum touchscreen game** for players of all ages.
Work through this file **from top to bottom**. For each image:

1. **Generate** it using the prompt given, with the **style reference image attached**
   (`00_style_sheet.png`, already approved — see below). Begin every prompt with:
   *"Match the art style, brush texture and colour palette of the attached reference image."*
2. **Review** the result against **(a)** the Global Reject Rules and **(b)** that image's own
   **Checks** list.
3. If **every** check passes → **approve**, save it with the **exact filename**, move on.
4. If **any** check fails → regenerate, changing the prompt to fix the specific failure.
   **Maximum 4 attempts per image.** If attempt 4 still fails, keep the best attempt,
   mark it **NEEDS REVIEW** in the report, and move on. Do not get stuck.
5. Don't skip images, don't rename files, don't add extra images.

### Image sizes

| Ratio in this file | Generate at |
|---|---|
| 1:1 | 1024 × 1024 |
| Landscape | 1536 × 1024 |

### Transparent backgrounds

Where an image says **Transparent: yes**, output a PNG with a **real transparent background**
(alpha channel) — not a checkerboard pattern drawn into the picture, not white.
If transparency truly fails after 2 attempts, fall back to a **perfectly flat plain white
(#FFFFFF) background with no shadow on it** and note "white bg" in the report.

### Global Reject Rules — reject the image if ANY of these is true

- Any **text, letters, numbers, signatures, labels or watermark** anywhere.
- A **frame, border, card, vignette or paper edge** around the picture (unless the prompt asks).
- The subject is **cropped** by the image edge (except the seamless textures and wide scenes).
- **Style drift:** looks like 3D render, photo, vector flat-art, anime or pixel art instead of
  the warm hand-painted gouache look of the reference.
- **Heavy gold:** gold covering large areas. Gold is for small accents only.
- **Anachronisms:** anything modern or from the wrong place/time — metal saws, nails,
  glass windows, Western-style sails on upright masts, European ships, modern clothing,
  bricks on village huts (bricks only where the prompt says so).
- **Disrespectful depictions of people:** caricature, exaggerated features, "tribal" costume
  clichés, feathered headdresses, spears/war paint, near-nudity. People should look ordinary,
  dignified and busy with everyday work.
- More or fewer objects than asked for.

### Report (deliver at the end)

Give back a table with one row per file:

| File | Status (APPROVED / NEEDS REVIEW) | Attempts | Notes |
|---|---|---|---|

Deliver all images with their exact filenames (a single zip is ideal).

---

## STYLE — applies to every image

**Reference:** `00_style_sheet.png` — **already approved, do NOT regenerate it.** Attach it to
every generation.

**Style line** (already inside every prompt below):

> warm hand-painted storybook illustration, gouache texture, soft clean outlines, earthy palette
> of ochre, terracotta and jade green with deep teal water and small gold accents, gentle
> top-left lighting, clear readable silhouette, friendly for all ages, no text, no letters, no watermark

**Why readability matters:** most images will be shown **small (about 80–160 px) on a kiosk
screen**. Prefer bold, simple shapes and clear contrast over fine detail.

---

## A — Map dressing (4 images)

The coastlines will be drawn separately from real geographic data. These images only give the
map its painted look. **Do not draw any coastlines, islands or maps.**

### A1 — `map_sea_tile.png` · 1:1 · Transparent: no
```
A square texture of a calm painted sea seen from directly above, deep teal and blue-green
with faint, sparse lighter brush strokes and subtle paper grain. Very low contrast and even
across the whole square so it can be repeated as a tile. Flat even lighting. No horizon,
no waves breaking, no foam, no objects, no shoreline. Warm hand-painted storybook gouache
style, no text, no letters, no watermark.
```
**Checks:** ☐ seen straight from above · ☐ even colour edge to edge, no bright or dark corner
· ☐ calm, no white wave crests · ☐ nothing in it but water texture.

### A2 — `map_land_tile.png` · 1:1 · Transparent: no
```
A square texture of painted land seen from directly above, like an old hand-painted map:
soft ochre and pale sage green patches with faint brush strokes and paper grain. Very low
contrast and even across the whole square so it can be repeated as a tile. Flat even
lighting. No objects, trees, mountains, rivers, roads or shoreline. Warm hand-painted
storybook gouache style, no text, no letters, no watermark.
```
**Checks:** ☐ seen straight from above · ☐ even colour edge to edge · ☐ no objects or features
· ☐ light enough that dark icons placed on top would stand out.

### A3 — `map_compass.png` · 1:1 · Transparent: yes
```
A simple, elegant compass rose in the style of an old painted sea chart, eight points,
ochre and terracotta with a small jade-green centre and thin gold accents, seen flat from
directly above, centred, filling about 80% of the image. Isolated on a transparent
background. Warm hand-painted storybook gouache style, soft clean outlines, no letters,
no N/S/E/W markings, no text, no watermark.
```
**Checks:** ☐ no letters at all (very common failure — check closely) · ☐ flat top-down,
not tilted · ☐ transparent background · ☐ eight points.

### A4 — `map_sea_decor.png` · Landscape · Transparent: yes
```
A sprite sheet of six small decorative sea elements for a painted map, arranged in a neat
grid of 3 columns and 2 rows with wide empty gaps between them, each element roughly the
same size: a leaping dolphin, a sea turtle, a curling wave crest, a small cluster of reef
rocks, a flying seabird, a whale tail. Slight top-down angle. Isolated on a transparent
background. Warm hand-painted storybook illustration, gouache texture, soft clean outlines,
teal, white and ochre palette, no text, no letters, no watermark.
```
**Checks:** ☐ exactly six elements · ☐ 3×2 grid · ☐ no element touches or overlaps another
· ☐ transparent background.

---

## B — Settlements (9 images)

All **1:1 · Transparent: yes.** Each is a **small diorama seen from a 3/4 top-down angle, like a
board-game piece**, sitting on a small round patch of ground.

**All nine must look like one set:** same camera angle, same size of ground patch (about 75%
of the image width), same lighting, same level of detail. Compare each new one with the ones
already approved.

**Template** — replace `[DESCRIPTION]`:
```
A small diorama of [DESCRIPTION], seen from a 3/4 top-down angle like a board-game piece,
sitting on a small round patch of ground that fills about 75% of the image width, centred.
A few tiny, simple, ordinary people doing everyday work are fine. Isolated on a transparent
background. Warm hand-painted storybook illustration, gouache texture, soft clean outlines,
earthy palette of ochre, terracotta and jade green with teal water and small gold accents,
gentle top-left lighting, clear readable silhouette, friendly for all ages, no text,
no letters, no watermark.
```

**Checks for every settlement:** ☐ 3/4 top-down angle matching the others · ☐ round ground
patch, centred, not cropped · ☐ transparent background · ☐ recognisable at small size (one or
two strong landmark shapes) · ☐ no anachronisms (see Global Rules) · ☐ the item-specific check below.

| File | [DESCRIPTION] | Item-specific check |
|---|---|---|
| `site_fengtian.png` | a hillside jade-working village in eastern Taiwan around 500 BCE: thatched wooden houses, green jade boulders being worked on the ground, forested mountain slope behind | ☐ green jade stones clearly visible |
| `site_sahuynh.png` | a coastal village in central Vietnam around 300 BCE: thatched stilt houses on a sandy shore, several large reddish clay burial jars standing nearby, fishing canoes pulled up on the beach | ☐ large clay jars clearly visible |
| `site_tabon.png` | a limestone cliff headland on Palawan island in the Philippines with a large dark cave mouth facing the sea, tropical trees on top, a small canoe on the water below | ☐ cave mouth is the obvious focal point · ☐ no buildings |
| `site_dongson.png` | a riverside village in the Red River delta of northern Vietnam around 300 BCE: stilt houses with tall boat-shaped saddle roofs that curve up at both ends, green rice paddies, a small bronze-casting fire | ☐ roofs curve up at both ends |
| `site_sangeang.png` | a small volcanic island in eastern Indonesia: a green cone-shaped volcano with a thin wisp of smoke, a little shoreline village of thatched stilt houses, surrounded by a ring of teal water | ☐ volcano is the obvious focal point |
| `site_khambhat.png` | a busy bead-making port town in Gujarat, western India, around 200 BCE: flat-roofed mud-brick houses, a small wooden jetty with wooden sailing boats, piles of orange-red stones | ☐ flat roofs (not thatched) · ☐ orange-red stones visible |
| `site_khaosamkaeo.png` | a hilltop trading town on the Thai peninsula around 300 BCE: thatched wooden workshops on low green hills above a river mouth, small boats at the shore | ☐ hills clearly visible |
| `site_panyu.png` | a Han dynasty Chinese port city around 100 BCE: a section of rammed-earth city wall, grey tiled roofs with gently upturned eaves, a river jetty with wooden boats | ☐ grey tiled roofs (not thatched) · ☐ looks clearly different from the villages |
| `site_oceo.png` | an ancient canal port city in the Mekong delta around 200 CE: wooden stilt houses and low brick temple foundations along straight canals, small boats in the canals | ☐ straight canals clearly visible |

---

## C — Trade goods (8 images)

All **1:1 · Transparent: yes.** One object, centred, filling about **70% of the image**, slight
3/4 angle, like a game inventory icon. **All eight must look like one icon set** (same angle,
same size in frame, same lighting).

**Template** — replace `[OBJECT]`:
```
A single [OBJECT], centred and filling about 70% of the image, shown at a slight 3/4 angle
like a game inventory icon, with a small soft shadow directly beneath it. Isolated on a
transparent background. Warm hand-painted storybook illustration, gouache texture, soft
clean outlines, gentle top-left lighting, bold readable silhouette, no text, no letters,
no watermark.
```

**Checks for every good:** ☐ exactly one object (a bead string or heap counts as one) · ☐ centred,
not cropped · ☐ transparent background · ☐ readable as a 100 px icon · ☐ the item-specific check below.

| File | [OBJECT] | Item-specific check |
|---|---|---|
| `good_nephrite.png` | rough boulder of dark green nephrite jade with a soft waxy, matte surface (not glassy, not faceted like a gemstone, no gold veins), with one smooth sawn and polished face showing deep green colour | ☐ matte and waxy, NOT a shiny faceted gem · ☐ no gold veins |
| `good_lingling_o.png` | ancient jade "lingling-o" earring: a flat green jade ring with three short pointed knobs sticking out evenly around its outer edge, and one narrow slit cut through the ring | ☐ exactly three knobs on the OUTER edge · ☐ visible slit · ☐ flat, not a round bangle |
| `good_dongson_drum.png` | ancient Dong Son bronze drum, green-bronze patina, shaped like a wide mushroom: a flat top wider than the body, a bulging upper body, a narrow waist, then a flared base. The flat top has a central many-pointed star and concentric rings of long-beaked flying birds. Two pairs of flat braided strap handles near the top (not round rings) | ☐ mushroom profile: wide top, bulge, narrow waist, flared base · ☐ star on top surface visible · ☐ strap handles, NOT round rings |
| `good_carnelian_beads.png` | short string of polished orange-red carnelian beads and banded agate beads, some long barrel shapes, some round, on a plain cord | ☐ orange-red colour dominates · ☐ some long barrel-shaped beads |
| `good_han_mirror.png` | ancient Chinese Han dynasty bronze mirror seen from the back: round, green-bronze patina, a small central knob, raised geometric "TLV" pattern in rings around it | ☐ round disc with central knob · ☐ shown from the decorated back, not a reflective face |
| `good_glass_beads.png` | small heap of tiny round glass trade beads in bright red, blue, yellow and green | ☐ several distinct colours · ☐ beads clearly tiny and round |
| `good_cloves.png` | small bundle of dried brown clove buds tied with a strip of palm leaf | ☐ recognisable as cloves (small nail-shaped buds) |
| `good_sahuynh_jar.png` | tall ancient Sa Huynh clay burial jar, reddish-brown earthenware with a domed lid | ☐ tall jar with separate domed lid · ☐ plain earthenware, no glaze shine |

---

## D — Boat (2 images)

### D1 — `boat_outrigger.png` · 1:1 · Transparent: yes
```
An ancient Austronesian outrigger sailing canoe seen from a 3/4 top-down angle, moving to
the right: a slim plain wooden hull, one outrigger float joined by two booms, and a
crab-claw sail — a V-shaped woven pandanus sail held between two curved spars that meet at
a point near the bottom of the hull, with the open curved edge at the top (NOT a triangular
or square western sail on an upright mast). Two small simple sailors. Small white wake
behind it. Centred, filling about 75% of the image. Isolated on a transparent background.
Warm hand-painted storybook illustration, gouache texture, soft clean outlines, gentle
top-left lighting, clear readable silhouette, friendly for all ages, no text, no letters,
no watermark.
```
**Checks:** ☐ **crab-claw sail: V-shape, two curved spars meeting LOW, open edge at TOP** —
this is the most important check; reject any normal mast-and-triangle sail · ☐ one outrigger
float · ☐ moving to the right · ☐ hull mostly plain wood, little or no gold · ☐ transparent background.

### D2 — `boat_outrigger_docked.png` · 1:1 · Transparent: yes
Use the **approved D1 image as an extra reference** and the same prompt, but replace
"moving to the right… Small white wake behind it." with:
*"at rest, facing right, crab-claw sail lowered and rolled along its spars, no sailors, no wake."*

**Checks:** ☐ clearly the same boat as D1 · ☐ sail lowered · ☐ no wake, no people · ☐ transparent background.

---

## E — Guide character (1 sheet)

### E1 — `guide_sheet.png` · Landscape · Transparent: yes
```
A character sheet showing the same friendly middle-aged archaeologist in five poses, in a
single row with wide empty gaps between them, each from the waist up and the same height:
1) talking with an open hand, 2) smiling happily with a thumbs-up, 3) thinking with a hand on
the chin, 4) surprised with eyebrows raised, 5) pointing to the right. Warm brown skin, short
curly grey-black hair, round glasses, a sun-faded khaki field shirt with rolled sleeves,
a small notebook in a chest pocket, a canvas satchel strap. Kind, curious expression.
Identical face, outfit and proportions in all five poses. Isolated on a transparent
background. Warm hand-painted storybook illustration, gouache texture, soft clean outlines,
gentle top-left lighting, friendly for all ages, no text, no letters, no numbers, no watermark.
```
**Checks:** ☐ exactly five poses in one row · ☐ **same face, hair, glasses and outfit in all five**
· ☐ poses do not touch or overlap · ☐ no numbers under the poses · ☐ pose 5 points to the right
· ☐ transparent background.

---

## F — Screens (2 images)

These are generated at 1536 × 1024 and will be **cropped to widescreen (16:9)**, losing about
80 px at the top and bottom. Keep everything important away from the top and bottom edges.

### F1 — `title_keyart.png` · Landscape · Transparent: no
```
Wide key art for a museum game about ancient trade routes around the world: a painted world
seen from high above with glowing golden routes connecting coasts and islands, an outrigger
canoe with a V-shaped crab-claw sail on a teal sea in the foreground, a camel caravan
crossing dunes in the middle distance, mountains and forests beyond. Keep the upper third
calm and uncluttered (soft sky or sea) so a title can be placed there later. Keep important
details away from the very top and bottom edges. Warm hand-painted storybook illustration,
gouache texture, soft clean outlines, earthy palette of ochre, terracotta and jade green with
deep teal water and gold accents, golden-hour lighting, friendly for all ages, no text,
no letters, no watermark.
```
**Checks:** ☐ upper third calm and empty enough for a title · ☐ canoe sail is crab-claw, not
a western sail · ☐ nothing important at the very top or bottom · ☐ no text.

### F2 — `chapter_jade.png` · Landscape · Transparent: no
```
Wide illustration of ancient Southeast Asian seafarers around 300 BCE: two outrigger canoes
with V-shaped crab-claw sails on a bright teal sea between green volcanic islands, one
carrying green jade stones in woven baskets. Morning light, calm mood. Keep the left third
calm (sea and sky only) so text can be placed there later. Keep important details away from
the very top and bottom edges. Warm hand-painted storybook illustration, gouache texture, soft
clean outlines, earthy palette with jade green and teal, friendly for all ages, no text,
no letters, no watermark.
```
**Checks:** ☐ left third calm and empty · ☐ both canoes have crab-claw sails · ☐ jade baskets
visible · ☐ people ordinary and dignified · ☐ no text.

---

## Delivery checklist (27 files)

| # | File | Transparent |
|---|---|---|
| A1 | `map_sea_tile.png` | – |
| A2 | `map_land_tile.png` | – |
| A3 | `map_compass.png` | ✔ |
| A4 | `map_sea_decor.png` | ✔ |
| B | `site_fengtian.png`, `site_sahuynh.png`, `site_tabon.png`, `site_dongson.png`, `site_sangeang.png`, `site_khambhat.png`, `site_khaosamkaeo.png`, `site_panyu.png`, `site_oceo.png` | ✔ |
| C | `good_nephrite.png`, `good_lingling_o.png`, `good_dongson_drum.png`, `good_carnelian_beads.png`, `good_han_mirror.png`, `good_glass_beads.png`, `good_cloves.png`, `good_sahuynh_jar.png` | ✔ |
| D | `boat_outrigger.png`, `boat_outrigger_docked.png` | ✔ |
| E | `guide_sheet.png` | ✔ |
| F | `title_keyart.png`, `chapter_jade.png` | – |

`00_style_sheet.png` is already done — do not include it.

---

## Not for the agent — handled in the game code

Accurate coastlines (from public-domain map data), real museum photos of the artifacts (CC0
open-access collections), buttons and panels, animations, sound. Don't generate any of these.
