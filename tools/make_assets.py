#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real atelier UI: dark plum, fuchsia neon, soundhole with
strings, repertoire as fretboard readiness rows, bench alert pills.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (22, 4, 26)
PANEL = (58, 16, 68)
LINE = (107, 33, 168)
FUCHSIA = (232, 121, 249)
FUCHSIA2 = (217, 70, 239)
DEEP = (162, 28, 175)
AMBER = (251, 191, 36)
TEXT = (253, 244, 255)
MUTED = (216, 167, 232)
RED = (251, 113, 133)
YELLOW = (250, 204, 21)

# (title, readiness %, status) — same values as the demo.
PIECES = [
    ("Ferryman's Dawn", 100, "Ready"),
    ("Harvest Reel", 75, "Rehearsing"),
    ("Lullaby for the Mill", 100, "Ready"),
    ("Wedding Procession", 40, "Learning"),
    ("Drought Chant", 40, "Learning"),
    ("Night Market Dance", 10, "Idea"),
    ("Rain on Tin Roofs", 75, "Rehearsing"),
    ("Farewell at the Station", 100, "Ready"),
]
ALERTS = [
    ("HIGH", "Missing instrument · berimbau", AMBER),
    ("HIGH", "Instrument condition · fiddle 38", AMBER),
    ("MEDIUM", "Retuning · Harvest Reel (open D)", YELLOW),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, grow=1.0, vib=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -280, w + 180, 320], fill=(217, 70, 239, 60))
    d.ellipse([-280, 340, 340, 820], fill=(162, 28, 175, 55))
    # soundhole with strings
    cx, cy, r = 104, 92, 58
    for rr, col in [(r, DEEP), (r - 12, (112, 26, 117)), (r - 24, (59, 10, 69)), (34, (13, 2, 16))]:
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=col)
    d.ellipse([cx - 46, cy - 46, cx + 46, cy + 46], outline=FUCHSIA, width=2)
    for i in range(6):
        x = cx - 30 + i * 12 + (vib if i % 2 else -vib)
        d.line([x, cy - 74, x, cy + 74], fill=AMBER, width=2)
    d.text((190, 44), "ARA 1329 · Traditional Music Atelier", font=font(38, True), fill=TEXT)
    d.text((192, 94), "Luthier's bench: repertoire, instruments, tunings, rehearsals, budget",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=FUCHSIA2)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(42, 10, 46))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # stats
    stats = [("75.04/100", "Project readiness · Nearly there"), ("37 min", "Set length · 8 pieces"),
             ("16.34h", "Rehearsal needed · 18h available"), ("629 USD", "Budget remaining")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 176, x + sw, 268], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 192), v, font=font(34, True), fill=FUCHSIA)
        d.text((x + 20, 238), k, font=font(15), fill=MUTED)
    # fretboard rows
    fx, fw, fy = 48, w - 96, 296
    rounded(d, [fx, fy, fx + fw, fy + 8 * 40 + 16], 22, fill=(42, 10, 46), outline=LINE, width=2)
    for i, (title, pct, status) in enumerate(PIECES):
        y = fy + 14 + i * 40
        d.text((fx + 22, y + 4), title, font=font(17, True), fill=TEXT)
        bx, bw = fx + 330, fw - 330 - 190
        rounded(d, [bx, y + 2, bx + bw, y + 24], 11, fill=(22, 4, 26))
        if pct:
            rounded(d, [bx, y + 2, bx + max(24, bw * pct / 100 * grow), y + 24], 11,
                    fill=FUCHSIA if pct == 100 else FUCHSIA2 if pct >= 75 else DEEP)
        for f in (0.25, 0.5, 0.75):  # fret ticks
            tx = bx + bw * f
            d.line([tx, y + 2, tx, y + 24], fill=BG, width=3)
        d.text((bx + bw + 16, y + 3), f"{pct}%  {status}", font=font(16, True), fill=FUCHSIA)
    # alert pills
    y = fy + 8 * 40 + 36
    x = 48
    for sev, label, color in ALERTS:
        full = f"{sev}  {label}"
        tw = int(d.textlength(full, font=font(15, True))) + 36
        if x + tw > w - 48:
            break
        rounded(d, [x, y, x + tw, y + 42], 14, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 36], fill=color)
        d.text((x + 18, y + 11), full, font=font(15, True), fill=TEXT)
        x += tw + 14
    d.text((48, h - 40),
           "Local only · 127.0.0.1:13290 · fictional demo project · credits and cultural context are the project's duty",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: readiness bars grow, strings vibrate
        grow = min(1.0, (i + 1) / 14)
        frames.append(draw_frame(grow=grow, vib=(i % 3) - 1)
                      .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
