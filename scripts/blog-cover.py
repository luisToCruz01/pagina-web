"""Portada tipográfica para un artículo del blog RDMD (1600x900 webp, sin costo).

Reemplaza a las fotos de Higgsfield desde 2026-12-14. Estilo de la marca:
fondo #0A0A0A, categoría en dorado, título en Cormorant crema, línea dorada
y "RDMD & Co." abajo.

Uso (desde la carpeta del repo):
  python scripts/blog-cover.py <slug> "<título>" "<categoría>"
Sale en public/blog/<slug>.webp (para el sitio) y public/blog/<slug>.jpg (para Google
Business, que no acepta webp).

Requiere Python con playwright (chromium instalado) y Pillow. Necesita internet
para cargar las fuentes de Google Fonts.
"""

import html
import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

W, H = 1600, 900

TEMPLATE = """<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=DM+Sans:wght@400;500&display=block" rel="stylesheet">
<style>
html,body{{margin:0;width:{w}px;height:{h}px;background:#0A0A0A;overflow:hidden}}
body{{background:radial-gradient(ellipse 70% 60% at 80% 0%,rgba(200,151,59,.12) 0%,transparent 65%),#0A0A0A}}
.wrap{{position:absolute;left:120px;right:160px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}}
.cat{{font-family:'DM Sans',sans-serif;font-weight:500;font-size:22px;letter-spacing:.32em;text-transform:uppercase;color:#C8973B}}
.title{{margin-top:34px;font-family:'Cormorant Garamond',serif;font-weight:400;color:#F5F0E8;line-height:1.06;letter-spacing:-.01em;font-size:{size}px}}
.line{{width:120px;height:3px;background:#C8973B;margin-top:48px}}
.brand{{position:absolute;left:120px;bottom:70px;font-family:'Cormorant Garamond',serif;font-size:34px;color:#F5F0E8}}
.brand span{{color:#C8973B}}
</style></head><body><div class="wrap">
<div class="cat">{cat}</div><div class="title">{title}</div><div class="line"></div>
</div><div class="brand">RDMD <span>&amp;</span> Co.</div></body></html>"""


def font_size(title: str) -> int:
    n = len(title)
    if n <= 45:
        return 96
    if n <= 70:
        return 84
    if n <= 95:
        return 72
    return 62


def main() -> int:
    if len(sys.argv) != 4:
        print(__doc__)
        return 1
    slug, title, cat = sys.argv[1:]
    out = Path("public/blog") / f"{slug}.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    page_html = TEMPLATE.format(w=W, h=H, size=font_size(title), title=html.escape(title), cat=html.escape(cat))
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": W, "height": H})
        page.set_content(page_html, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(400)
        png = page.screenshot()
        browser.close()
    img = Image.open(io.BytesIO(png)).convert("RGB")
    img.save(out, "WEBP", quality=88)
    img.save(out.with_suffix(".jpg"), "JPEG", quality=88)
    print(f"ok {out} + {out.with_suffix('.jpg')}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
