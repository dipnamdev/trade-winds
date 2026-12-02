"""Turn the raw AI images in assets/incoming/ into game-ready files in public/art/.

Run:  python tools/process_art.py
Safe to re-run any time new images arrive; missing files are skipped.

- Trims empty transparent margins and resizes sprites for a 1920x1080 kiosk.
- Makes the sea/land textures tile seamlessly (2x2 mirror).
- Cuts sprite sheets (sea decorations, guide poses) into separate files.
- Crops the landscape key art to 16:9.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "incoming"
OUT = ROOT / "public" / "art"
OUT.mkdir(parents=True, exist_ok=True)


def trim(im: Image.Image, pad: int = 6) -> Image.Image:
    if im.mode != "RGBA":
        return im
    box = im.getchannel("A").point(lambda a: 255 if a > 12 else 0).getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def fit(im: Image.Image, size: int) -> Image.Image:
    im = im.copy()
    im.thumbnail((size, size), Image.LANCZOS)
    return im


def save(im: Image.Image, name: str) -> None:
    im.save(OUT / name, optimize=True)
    print("  ->", name, im.size)


def split_by_gaps(im: Image.Image, axis: str) -> list[Image.Image]:
    """Split an RGBA sheet into pieces separated by fully transparent columns/rows."""
    a = im.getchannel("A")
    w, h = im.size
    px = a.load()
    n = w if axis == "x" else h
    filled = []
    for i in range(n):
        if axis == "x":
            filled.append(any(px[i, y] > 20 for y in range(0, h, 2)))
        else:
            filled.append(any(px[x, i] > 20 for x in range(0, w, 2)))
    runs, start = [], None
    for i, f in enumerate(filled + [False]):
        if f and start is None:
            start = i
        elif not f and start is not None:
            if i - start > 24:  # ignore specks
                runs.append((start, i))
            start = None
    pieces = []
    for s, e in runs:
        crop = im.crop((s, 0, e, h)) if axis == "x" else im.crop((0, s, w, e))
        pieces.append(trim(crop))
    return pieces


def mirror_tile(im: Image.Image, size: int) -> Image.Image:
    im = im.convert("RGB").resize((size, size), Image.LANCZOS)
    tile = Image.new("RGB", (size * 2, size * 2))
    tile.paste(im, (0, 0))
    tile.paste(im.transpose(Image.FLIP_LEFT_RIGHT), (size, 0))
    tile.paste(im.transpose(Image.FLIP_TOP_BOTTOM), (0, size))
    tile.paste(im.transpose(Image.ROTATE_180), (size, size))
    return tile


def cover_16x9(im: Image.Image, w: int = 1920, h: int = 1080) -> Image.Image:
    im = im.convert("RGB")
    scale = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    l, t = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((l, t, l + w, t + h))


def src(name: str):
    p = SRC / name
    return Image.open(p) if p.exists() else None


def main() -> None:
    print("Processing", SRC)

    for name, size in [("map_sea_tile.png", 384), ("map_land_tile.png", 384)]:
        if (im := src(name)):
            save(mirror_tile(im, size), name)

    if (im := src("map_compass.png")):
        save(fit(trim(im.convert("RGBA")), 256), "map_compass.png")

    if (im := src("map_sea_decor.png")):
        im = im.convert("RGBA")
        k = 0
        for row in split_by_gaps(im, "y"):
            for piece in split_by_gaps(row, "x"):
                save(fit(piece, 160), f"decor_{k}.png")
                k += 1

    for p in sorted(SRC.glob("site_*.png")):
        save(fit(trim(Image.open(p).convert("RGBA")), 320), p.name)

    for p in sorted(SRC.glob("good_*.png")):
        save(fit(trim(Image.open(p).convert("RGBA")), 256), p.name)

    for p in sorted(SRC.glob("boat_*.png")):
        save(fit(trim(Image.open(p).convert("RGBA")), 220), p.name)

    if (im := src("guide_sheet.png")):
        sheet = trim(im.convert("RGBA"))
        poses = split_by_gaps(sheet, "x")
        if len(poses) != 5:
            # Poses touch somewhere: fall back to five equal columns.
            print("  .. gaps found", len(poses), "pieces; using 5 equal columns")
            cw = sheet.width / 5
            a = sheet.getchannel("A").load()

            def ink(x: int) -> int:
                return sum(1 for y in range(0, sheet.height, 2) if a[x, y] > 20)

            cuts = [0]
            for i in range(1, 5):
                c = round(i * cw)
                cuts.append(min(range(max(0, c - 60), min(sheet.width, c + 60)), key=ink))
            cuts.append(sheet.width)
            poses = []
            for i in range(5):
                piece = trim(sheet.crop((cuts[i], 0, cuts[i + 1], sheet.height)))
                parts = split_by_gaps(piece, "x")  # drop specks from the neighbouring pose
                poses.append(max(parts, key=lambda p: p.width) if parts else piece)
        names = ["talk", "happy", "think", "surprised", "point"]
        for n, piece in zip(names, poses):
            save(fit(piece, 420), f"guide_{n}.png")

    # Real museum photos (assets/photos/ -> public/photos/), see docs/PHOTO_CREDITS.md
    photos_out = ROOT / "public" / "photos"
    photos_out.mkdir(parents=True, exist_ok=True)
    for p in sorted((ROOT / "assets" / "photos").glob("*.jpg")):
        im = Image.open(p).convert("RGB")
        im.thumbnail((900, 900), Image.LANCZOS)
        im.save(photos_out / p.name, quality=85, optimize=True)
        print("  ->", "photos/" + p.name, im.size)

    for name in ["title_keyart.png", "chapter_jade.png"]:
        if (im := src(name)):
            out = cover_16x9(im)
            out.save(OUT / name.replace(".png", ".jpg"), quality=86, optimize=True)
            print("  ->", name.replace(".png", ".jpg"), out.size)


if __name__ == "__main__":
    main()
