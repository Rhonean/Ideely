"""Maakt een TikTok-pakket: 5 staande dia's (1080x1920) + bijschrift, en zet het op de pagina ideely.nl/tiktok/.
Gebruik: python3 scripts/tiktok_pack.py --book-id c-atomic-habits --date 2026-12-09 --hook "5 lessen uit Atomic Habits" --caption "..." [--ideas 0,2,3]
Dia 1 = haakje, dia 2-4 = drie ideeën (titel + eerste zinnen), dia 5 = verwijzing naar ideely.nl.
Uitvoer: site/tiktok/<datum>/1.png ... 5.png en site/tiktok/index.html (laatste 14 pakketten)."""
import argparse, json, os, re, html
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = os.path.join(ROOT, "scripts", "fonts", "literata-latin.ttf")
W, H, M = 1080, 1920, 96
GREEN, CREAM, PEACH = (30, 77, 71), (247, 246, 242), (246, 215, 195)

def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    try: f.set_variation_by_axes([weight])
    except Exception: pass
    return f

def wrap(d, text, f, width):
    lines, line = [], ""
    for w in text.split():
        t = (line + " " + w).strip()
        if d.textlength(t, font=f) <= width: line = t
        else: lines.append(line); line = w
    if line: lines.append(line)
    return lines

def brand(d):
    f = font(48, 700); d.text((M, M), "Ideely", font=f, fill=CREAM)
    d.text((M + d.textlength("Ideely", font=f), M), ".", font=f, fill=PEACH)

def slide_text(lines_spec, out, footer=None):
    img = Image.new("RGB", (W, H), GREEN); d = ImageDraw.Draw(img); brand(d)
    blocks = []
    for text, size, weight, color, gap in lines_spec:
        f = font(size, weight); blocks.append((wrap(d, text, f, W - 2 * M), f, color, int(size * 1.28), gap))
    total = sum(len(l) * lh + g for l, _, _, lh, g in blocks)
    y = max(320, (H - total) // 2 - 60)
    for lines, f, color, lh, gap in blocks:
        for ln in lines: d.text((M, y), ln, font=f, fill=color); y += lh
        y += gap
    if footer:
        f = font(36, 500); d.text((M, H - M - 60), footer, font=f, fill=(200, 214, 209))
    img.save(out, optimize=True)

def sentences(text, maxchars):
    out = ""
    for s in re.split(r"(?<=[.!?])\s+", text.strip()):
        if len(out) + len(s) > maxchars and out: break
        out = (out + " " + s).strip()
    return out

def main():
    a = argparse.ArgumentParser()
    a.add_argument("--book-id", required=True); a.add_argument("--date", required=True)
    a.add_argument("--hook", required=True); a.add_argument("--caption", required=True)
    a.add_argument("--ideas", default="")
    o = a.parse_args()
    src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    C = json.loads(re.search(r'id="catalog">(.*?)</script>', src, re.S).group(1))
    b = next(x for x in C if x["id"] == o.book_id)
    idx = [int(i) for i in o.ideas.split(",")] if o.ideas else [0, 1, 2]
    outdir = os.path.join(ROOT, "site", "tiktok", o.date); os.makedirs(outdir, exist_ok=True)
    by = f"{b['title']} · {b['author']}"
    slide_text([(o.hook, 92, 700, CREAM, 50), (by, 44, 500, PEACH, 0)], os.path.join(outdir, "1.png"), "Swipe »")
    for n, i in enumerate(idx[:3], start=2):
        t, body = re.sub(r"^\d+\.\s*", "", b["ideas"][i][0]), b["ideas"][i][1]
        slide_text([(f"{n - 1}.", 60, 700, PEACH, 10), (t, 76, 700, CREAM, 44), (sentences(body, 330), 44, 400, (230, 236, 233), 0)],
                   os.path.join(outdir, f"{n}.png"), by)
    rest = len(b["ideas"]) - 3
    slide_text([(f"Nog {rest} ideeën uit dit boek", 80, 700, CREAM, 40), ("Lees ze gratis op ideely.nl", 52, 500, PEACH, 30),
                ("Elke dag de kern van een goed boek, in 5 minuten.", 44, 400, (230, 236, 233), 0)], os.path.join(outdir, "5.png"), "Link in bio")
    open(os.path.join(outdir, "caption.txt"), "w", encoding="utf-8").write(o.caption)
    # overzichtspagina met de laatste 14 pakketten
    base = os.path.join(ROOT, "site", "tiktok")
    dates = sorted([x for x in os.listdir(base) if re.match(r"\d{4}-\d{2}-\d{2}$", x)], reverse=True)[:14]
    parts = []
    for dt in dates:
        cap = open(os.path.join(base, dt, "caption.txt"), encoding="utf-8").read() if os.path.exists(os.path.join(base, dt, "caption.txt")) else ""
        imgs = "".join(f'<a href="{dt}/{i}.png" download="ideely-{dt}-{i}.png"><img src="{dt}/{i}.png" alt="dia {i}"></a>' for i in range(1, 6))
        parts.append(f'<section><h2>{dt}</h2><div class="row">{imgs}</div><textarea readonly id="c{dt}">{html.escape(cap)}</textarea>'
                     f'<button onclick="navigator.clipboard.writeText(document.getElementById(\'c{dt}\').value);this.textContent=\'Gekopieerd ✓\'">Kopieer tekst</button></section>')
    page = f"""<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Ideely – TikTok-pakketten</title>
<style>body{{font-family:system-ui,sans-serif;margin:0;padding:16px;background:#f7f6f2;color:#15211e}}h1{{font-size:1.4rem}}
section{{background:#fff;border:1px solid #e3e3dc;border-radius:14px;padding:14px;margin:14px 0}}.row{{display:flex;gap:8px;overflow-x:auto}}
.row img{{height:220px;border-radius:8px}}textarea{{width:100%;height:120px;margin-top:10px;font:inherit}}button{{margin-top:6px;padding:10px 16px;border:0;border-radius:999px;background:#1e4d47;color:#fff;font-weight:600}}</style></head>
<body><h1>TikTok-pakketten voor @ideely</h1><p>Tik op een dia om hem op te slaan (of houd ingedrukt → Opslaan). Kies in TikTok <b>Foto</b>, selecteer de 5 dia's op volgorde, kies een liedje en plak de tekst.</p>{''.join(parts)}</body></html>"""
    open(os.path.join(base, "index.html"), "w", encoding="utf-8").write(page)
    print("klaar:", outdir)

if __name__ == "__main__":
    main()
