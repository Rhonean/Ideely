"""Maakt een deelafbeelding (1080x1350, Instagram-formaat) van één idee uit een boek.
Gebruik: python3 scripts/share_image.py --title "..." --body "..." --book "Atomic Habits" --author "James Clear" --out pad.png
De tekst wordt ingekort tot hele zinnen die passen."""
import argparse, re, os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, "fonts", "literata-latin.ttf")
W, H, M = 1080, 1350, 90
GREEN, CREAM, PEACH, ACCENT = (30, 77, 71), (247, 246, 242), (246, 215, 195), (194, 65, 12)

def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    try: f.set_variation_by_axes([weight])
    except Exception: pass
    return f

def wrap(draw, text, f, width):
    lines, line = [], ""
    for w in text.split():
        t = (line + " " + w).strip()
        if draw.textlength(t, font=f) <= width: line = t
        else: lines.append(line); line = w
    if line: lines.append(line)
    return lines

def main():
    a = argparse.ArgumentParser()
    for k in ("title", "body", "book", "author", "out"): a.add_argument("--" + k, required=True)
    a.add_argument("--n", default="")
    o = a.parse_args()
    img = Image.new("RGB", (W, H), GREEN); d = ImageDraw.Draw(img)
    # kop: merk
    d.text((M, M - 10), "Ideely", font=font(46, 700), fill=CREAM)
    d.text((M + d.textlength("Ideely", font=font(46, 700)), M - 10), ".", font=font(46, 700), fill=PEACH)
    # titel van het idee
    y = 250; ft = font(76, 650)
    for ln in wrap(d, o.title, ft, W - 2 * M)[:4]:
        d.text((M, y), ln, font=ft, fill=CREAM); y += 92
    y += 30; d.rectangle((M, y, M + 90, y + 6), fill=PEACH); y += 50
    # tekst: zoveel hele zinnen als passen
    fb = font(40, 400); maxy = H - 300
    sents = re.split(r"(?<=[.!?])\s+", o.body.strip()); text = ""
    for s in sents:
        t = (text + " " + s).strip()
        if y + len(wrap(d, t, fb, W - 2 * M)) * 58 > maxy: break
        text = t
    if not text: text = sents[0]
    for ln in wrap(d, text, fb, W - 2 * M):
        if y > maxy: break
        d.text((M, y), ln, font=fb, fill=(230, 236, 233)); y += 58
    # voet: boek en site
    fy = H - 190
    d.text((M, fy), o.book, font=font(40, 650), fill=PEACH)
    d.text((M, fy + 54), o.author, font=font(34, 400), fill=(200, 214, 209))
    site = "ideely.nl"; fs = font(34, 600)
    d.text((W - M - d.textlength(site, font=fs), fy + 54), site, font=fs, fill=CREAM)
    img.save(o.out, optimize=True)

if __name__ == "__main__":
    main()
