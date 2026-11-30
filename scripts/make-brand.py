#!/usr/bin/env python3
"""
Gera os icones de plugin da suite dsh-suite a partir da marca E F Cunha Soft House.

Identidade
----------
A marca canonica vive em `brand/efcunha-mark.png`: o cubo isometrico com as
letras E e F e as trilhas de circuito, no gradiente azul da casa. O arquivo
`brand/efcunha-logo.png` guarda o logo completo (marca + wordmark) e
`brand/efcunha-wordmark.png` o texto sozinho. O `brand/` guarda os arquivos
fonte e este script e a forma de gerar os icones, para que a identidade nunca
dependa de um PNG opaco editado a mao.

Cada plugin recebe o mesmo cubo com o emblema da sua funcao sobreposto:

    dsh-sql           cilindro de banco de dados
    dsh-redis         pilha de barras (empilhamento de tipos do Redis)
    dsh-docker        container (caixa em isometrico)
    dsh-code-security escudo com marca de verificacao

O emblema fica num disco no canto inferior direito, sobre o proprio cubo: o
cubo e o elemento de marca e o emblema identifica a funcao do plugin. O
quadrado e um tile arredondado claro, porque a marca e azul escuro sobre
fundo branco e o tile escuro engoliria a base do cubo.

Uso
---
    python scripts/make-brand.py            # gera os quatro icones
    python scripts/make-brand.py --preview  # gera tambem um contato visual
"""
from __future__ import annotations

import argparse
import base64
import io
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BRAND = os.path.join(ROOT, "brand", "efcunha-mark.png")
WORDMARK = os.path.join(ROOT, "brand", "efcunha-wordmark.png")

SIZE = 256            # saida final do icone
TILE = 224            # tile do quadrado dentro do canvas
RADIUS = 52           # raio do tile
MARK_SIZE = 126       # lado do cubo dentro do tile
BADGE = 116           # diametro do disco do emblema
BADGE_MARGIN = 8      # distancia do disco ate a borda do tile

# Paleta amostrada da propria marca (cubo E F Cunha).
NAVY = (1, 44, 100)       # base escura do cubo
BLUE = (1, 118, 195)      # meio do gradiente
CYAN = (16, 173, 232)     # ponta clara do gradiente
INK = (10, 26, 71)        # texto sobre fundo claro
MUTED = (78, 97, 137)
FAINT = (120, 138, 172)
TILE_TOP = (255, 255, 255)
TILE_BOTTOM = (231, 240, 252)
TILE_STROKE = (198, 216, 240)
DISC_RING = (255, 255, 255)
DISC_FILL = NAVY

# Texto de marca de cada plugin. O subtitulo e a legenda sao em ingles de
# proposito: a capa e usada tanto na documentacao em portugues quanto em
# ingles, e um asset de marca precisa servir aos dois.
PACKAGE_BRAND = {
    "sql": {
        "title": "dsh-sql",
        "tagline": "DATABASE WORKBENCH",
        "caption": "PostgreSQL · MySQL · SQLite",
    },
    "docker": {
        "title": "dsh-docker",
        "tagline": "CONTAINER OPERATIONS",
        "caption": "Inspect · Logs · Approved execution",
    },
    "code-security": {
        "title": "dsh-code-security",
        "tagline": "CODE SECURITY WORKBENCH",
        "caption": "Static analysis · Secrets · Dependencies · Git diff",
    },
}

SUITE_LABEL = "E F CUNHA SOFT HOUSE · DSH-SUITE"

FONT_BOLD = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", "segoeuib.ttf")
FONT_SEMIBOLD = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", "seguisb.ttf")
FONT_REGULAR = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", "segoeui.ttf")


def solid_fill(mask: Image.Image, color: tuple[int, int, int]) -> Image.Image:
    """Preenche uma mascara L com uma cor solida."""
    fill = Image.new("RGBA", mask.size, color + (255,))
    fill.putalpha(mask)
    return fill


def vertical_gradient(size: tuple[int, int], top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    """Degradee vertical de uma cor para outra."""
    import numpy as np

    width, height = size
    top_array = np.array(top, dtype=np.float32)
    bottom_array = np.array(bottom, dtype=np.float32)
    ramp = np.linspace(0.0, 1.0, height, dtype=np.float32)[:, None]
    canvas = top_array[None, None, :] * (1 - ramp[:, :, None]) + bottom_array[None, None, :] * ramp[:, :, None]
    canvas = np.repeat(canvas, width, axis=1)
    return Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8), "RGB").convert("RGBA")


def load_mark() -> Image.Image:
    """Carrega a marca (cubo) e recorta a borda transparente."""
    mark = Image.open(BRAND).convert("RGBA")
    bbox = mark.getbbox()
    if bbox is not None:
        mark = mark.crop(bbox)
    return mark


def emblem_sql(size: tuple[int, int]) -> Image.Image:
    """Cilindro de banco de dados com duas linhas divisórias."""
    width, height = size
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    radius = width // 2
    body_height = int(height * 0.72)
    top = int(height * 0.16)
    draw.ellipse([radius - width // 2, top, radius + width // 2, top + height // 6], fill=255)
    draw.rectangle([radius - width // 2, top + height // 12, radius + width // 2, top + body_height], fill=255)
    draw.ellipse(
        [radius - width // 2, top + body_height - height // 12, radius + width // 2, top + body_height + height // 6],
        fill=255,
    )
    detail = ImageDraw.Draw(mask)
    for offset in (0.36, 0.62):
        y = top + int(body_height * offset)
        detail.rectangle([radius - width // 2, y, radius + width // 2, y + max(2, height // 22)], fill=0)
    return mask


def emblem_redis(size: tuple[int, int]) -> Image.Image:
    """Pilha de barras: os tipos empilhados do Redis."""
    width, height = size
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    bars = 3
    bar_height = int(height * 0.17)
    gap = int(height * 0.09)
    total = bars * bar_height + (bars - 1) * gap
    top = (height - total) // 2
    left = int(width * 0.16)
    right = int(width * 0.84)
    for index in range(bars):
        y0 = top + (bars - 1 - index) * (bar_height + gap)
        draw.rounded_rectangle([left, y0, right, y0 + bar_height], radius=bar_height // 2, fill=255)
    draw.rounded_rectangle(
        [left, top + bar_height, left + bar_height, top + total - bar_height],
        radius=bar_height // 2,
        fill=255,
    )
    return mask


def emblem_docker(size: tuple[int, int]) -> Image.Image:
    """Caixa em isometrico: o container que o plugin opera."""
    width, height = size
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    cx, cy = width / 2, height / 2
    half_w = width * 0.40
    half_h = height * 0.40
    top = (cx, cy - half_h)
    upper_right = (cx + half_w, cy - half_h / 2)
    lower_right = (cx + half_w, cy + half_h / 2)
    bottom = (cx, cy + half_h)
    lower_left = (cx - half_w, cy + half_h / 2)
    upper_left = (cx - half_w, cy - half_h / 2)
    draw.polygon([top, upper_right, lower_right, bottom, lower_left, upper_left], fill=255)
    stroke = max(2, int(width * 0.055))
    middle = (cx, cy)
    for edge in (top, lower_left, lower_right):
        draw.line([edge, middle], fill=0, width=stroke)
    return mask


def emblem_security(size: tuple[int, int]) -> Image.Image:
    """Escudo com marca de verificacao."""
    width, height = size
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    left, right = int(width * 0.18), int(width * 0.82)
    top, bottom = int(height * 0.10), int(height * 0.90)
    middle = (left + right) // 2
    draw.polygon(
        [
            (left, top),
            (right, top),
            (right, top + int((bottom - top) * 0.46)),
            (middle, bottom),
            (left, top + int((bottom - top) * 0.46)),
        ],
        fill=255,
    )
    stroke = max(3, width // 16)
    draw.line(
        [
            (int(width * 0.36), int(height * 0.47)),
            (int(width * 0.46), int(height * 0.58)),
            (int(width * 0.66), int(height * 0.36)),
        ],
        fill=0,
        width=stroke,
        joint="curve",
    )
    return mask


EMBLEMS = {
    "sql": emblem_sql,
    "redis": emblem_redis,
    "docker": emblem_docker,
    "code-security": emblem_security,
}


def tracked_text(draw: ImageDraw.ImageDraw, position: tuple[int, int], text: str, font, fill, tracking: int) -> int:
    """Escreve texto com espacamento entre letras. Devolve a largura usada."""
    x, y = position
    for character in text:
        draw.text((x, y), character, font=font, fill=fill)
        x += int(draw.textlength(character, font=font)) + tracking
    return x - position[0] - tracking


def background(width: int, height: int, glow_at: tuple[int, int]) -> Image.Image:
    """Fundo da marca: degradee vertical, brilho radial e grade discreta."""
    import numpy as np

    top = np.array((247, 250, 255), dtype=np.float32)
    bottom = np.array((223, 234, 250), dtype=np.float32)
    ramp = np.linspace(0.0, 1.0, height, dtype=np.float32)[:, None]
    canvas = top[None, None, :] * (1 - ramp[:, :, None]) + bottom[None, None, :] * ramp[:, :, None]
    canvas = np.repeat(canvas, width, axis=1)

    ys, xs = np.mgrid[0:height, 0:width]
    distance = np.sqrt((xs - glow_at[0]) ** 2 + (ys - glow_at[1]) ** 2)
    radius = max(width, height) * 0.55
    falloff = np.clip(1 - distance / radius, 0.0, 1.0) ** 2
    canvas -= np.stack([falloff * 6, falloff * 14, falloff * 10], axis=2).astype(np.float32)

    image = Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8), "RGB").convert("RGBA")

    grid = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid)
    step = 64
    for x in range(0, width, step):
        grid_draw.line([(x, 0), (x, height)], fill=(40, 90, 160, 14), width=1)
    for y in range(0, height, step):
        grid_draw.line([(0, y), (width, y)], fill=(40, 90, 160, 14), width=1)
    image.alpha_composite(grid)
    return image


def build_icon(package: str) -> Image.Image:
    """Icone do plugin: tile claro, cubo da marca e disco do emblema."""
    # Tile arredondado claro: a marca e azul escuro e precisa de fundo claro.
    tile_box = [(SIZE - TILE) // 2, (SIZE - TILE) // 2, (SIZE + TILE) // 2, (SIZE + TILE) // 2]
    mask = Image.new("L", (SIZE, SIZE), 0)
    ImageDraw.Draw(mask).rounded_rectangle(tile_box, radius=RADIUS, fill=255)
    tile = vertical_gradient((SIZE, SIZE), TILE_TOP, TILE_BOTTOM).convert("RGBA")
    tile.putalpha(mask)
    ImageDraw.Draw(tile).rounded_rectangle(tile_box, radius=RADIUS, outline=TILE_STROKE + (255,), width=2)

    # Cubo da marca, recuado para o canto superior esquerdo e atenuado: ele
    # identifica a casa, mas nao pode competir com o emblema da funcao.
    mark = load_mark()
    scale = MARK_SIZE / max(mark.size)
    mark = mark.resize((int(mark.width * scale), int(mark.height * scale)), Image.LANCZOS)
    mark_alpha = mark.getchannel("A").point(lambda value: int(value * 0.62))
    mark.putalpha(mark_alpha)
    mark_x = tile_box[0] + (TILE - mark.width) // 2 - 26
    mark_y = tile_box[1] + (TILE - mark.height) // 2 - 32
    tile.alpha_composite(mark, (mark_x, mark_y))

    # Disco do emblema: anel branco sobre a marca, preenchido de azul marinho.
    emblem_size = (int(BADGE * 0.62), int(BADGE * 0.62))
    emblem = EMBLEMS[package](emblem_size)
    filled = solid_fill(emblem, (255, 255, 255))

    badge_center = (tile_box[2] - BADGE_MARGIN - BADGE // 2, tile_box[3] - BADGE_MARGIN - BADGE // 2)
    badge = Image.new("RGBA", (BADGE, BADGE), (0, 0, 0, 0))
    badge_draw = ImageDraw.Draw(badge)
    badge_draw.ellipse([0, 0, BADGE - 1, BADGE - 1], fill=DISC_RING + (255,))
    badge_draw.ellipse([5, 5, BADGE - 6, BADGE - 6], fill=DISC_FILL + (255,))
    badge.alpha_composite(filled, ((BADGE - emblem_size[0]) // 2, (BADGE - emblem_size[1]) // 2))
    tile.alpha_composite(badge, (badge_center[0] - BADGE // 2, badge_center[1] - BADGE // 2))
    return tile


def build_cover(package: str) -> Image.Image:
    """Capa do plugin: fundo de marca, marca grande e o nome do plugin."""
    brand = PACKAGE_BRAND[package]
    width, height = 1600, 900
    canvas = background(width, height, (1230, 430))

    mark = load_mark()
    mark_width = 620
    mark = mark.resize((mark_width, int(mark.height * mark_width / mark.width)), Image.LANCZOS)
    canvas.alpha_composite(mark, (width - mark_width - 110, height // 2 - mark.height // 2 - 20))

    draw = ImageDraw.Draw(canvas)
    tracked_text(draw, (110, 190), SUITE_LABEL, ImageFont.truetype(FONT_SEMIBOLD, 22), BLUE, 5)
    draw.text((110, 250), brand["title"], font=ImageFont.truetype(FONT_BOLD, 86), fill=INK)
    draw.rectangle([110, 380, 110 + 118, 380 + 6], fill=CYAN)
    draw.text((110, 420), brand["tagline"], font=ImageFont.truetype(FONT_SEMIBOLD, 30), fill=MUTED)
    draw.text((110, 480), brand["caption"], font=ImageFont.truetype(FONT_REGULAR, 25), fill=FAINT)

    wave = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    wave_draw = ImageDraw.Draw(wave)
    points = []
    for x in range(0, width + 1, 8):
        y = height - 120 + int(28 * math.sin(x / 160.0))
        points.append((x, y))
    wave_draw.line(points, fill=BLUE + (110,), width=5, joint="curve")
    canvas.alpha_composite(wave)
    return canvas


def build_banner(package: str) -> str:
    """Banner SVG do plugin, com a marca embutida e a paleta da suite."""
    brand = PACKAGE_BRAND[package]
    width, height = 1280, 640
    mark = load_mark()
    mark_width = 330
    mark = mark.resize((mark_width, int(mark.height * mark_width / mark.width)), Image.LANCZOS)
    buffer = io.BytesIO()
    mark.save(buffer, "PNG", optimize=True)
    encoded = base64.b64encode(buffer.getvalue()).decode("ascii")

    def hex_color(color: tuple[int, int, int]) -> str:
        return "#%02x%02x%02x" % color

    return f"""<svg xmlns='http://www.w3.org/2000/svg' width='{width}' height='{height}' viewBox='0 0 {width} {height}'>
  <defs>
    <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='{hex_color((247, 250, 255))}'/>
      <stop offset='100%' stop-color='{hex_color((223, 234, 250))}'/>
    </linearGradient>
    <linearGradient id='accent' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='{hex_color(CYAN)}'/>
      <stop offset='100%' stop-color='{hex_color(BLUE)}'/>
    </linearGradient>
  </defs>
  <rect width='{width}' height='{height}' fill='url(#bg)'/>
  <image x='120' y='140' width='{mark_width}' height='{mark.height}' href='data:image/png;base64,{encoded}'/>
  <text x='560' y='272' font-family='Segoe UI, Arial, sans-serif' font-size='22' font-weight='600' letter-spacing='5' fill='{hex_color(BLUE)}'>{SUITE_LABEL}</text>
  <text x='560' y='356' font-family='Segoe UI, Arial, sans-serif' font-size='72' font-weight='700' fill='{hex_color(INK)}'>{brand['title']}</text>
  <rect x='560' y='384' width='118' height='6' fill='url(#accent)'/>
  <text x='560' y='432' font-family='Segoe UI, Arial, sans-serif' font-size='26' font-weight='600' fill='{hex_color(MUTED)}'>{brand['tagline']}</text>
  <text x='560' y='474' font-family='Segoe UI, Arial, sans-serif' font-size='21' fill='{hex_color(FAINT)}'>{brand['caption']}</text>
  <path d='M0 560 q160 -50 320 0 t320 0 t320 0 t320 0' fill='none' stroke='{hex_color(BLUE)}' stroke-width='8' stroke-linecap='round' opacity='0.25'/>
</svg>
"""


def build_suite_card(icons: dict) -> Image.Image:
    """Cartao da suite: a marca e os quatro plugins, em uma unica imagem."""
    width, height = 1600, 900
    canvas = background(width, height, (800, 300))

    mark = load_mark()
    mark_width = 330
    mark = mark.resize((mark_width, int(mark.height * mark_width / mark.width)), Image.LANCZOS)
    canvas.alpha_composite(mark, (width // 2 - mark_width // 2, 90))

    draw = ImageDraw.Draw(canvas)
    draw.text((width // 2, 400), "E F Cunha Soft House", font=ImageFont.truetype(FONT_BOLD, 70), fill=INK, anchor="ma")
    tracked_text(
        draw,
        (width // 2 - 130, 500),
        "DSH-SUITE",
        ImageFont.truetype(FONT_SEMIBOLD, 24),
        BLUE,
        7,
    )

    labels = {"sql": "dsh-sql", "redis": "dsh-redis", "docker": "dsh-docker", "code-security": "dsh-code-security"}
    slot = 250
    start = width // 2 - slot * len(icons) // 2
    for index, (package, icon) in enumerate(icons.items()):
        size = 132
        scaled = icon.resize((size, size), Image.LANCZOS)
        x = start + index * slot + (slot - size) // 2
        canvas.alpha_composite(scaled, (x, 590))
        draw.text((x + size // 2, 750), labels[package], font=ImageFont.truetype(FONT_SEMIBOLD, 22), fill=MUTED, anchor="ma")
    return canvas


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--preview", action="store_true", help="grava um contato visual em scripts/brand-preview.png")
    arguments = parser.parse_args()

    icons = {}
    for package in EMBLEMS:
        icon = build_icon(package)
        icons[package] = icon
        target = os.path.join(ROOT, "packages", package, "assets", "plugin-icon.webp")
        os.makedirs(os.path.dirname(target), exist_ok=True)
        icon.save(target, "WEBP", quality=90, method=6)
        print("icone gerado:", os.path.relpath(target, ROOT), icon.size)

    for package, brand in PACKAGE_BRAND.items():
        cover = build_cover(package)
        cover_target = os.path.join(ROOT, "packages", package, "assets", "cover-efcunha.png")
        cover.save(cover_target, "PNG", optimize=True)
        print("capa gerada:", os.path.relpath(cover_target, ROOT), cover.size)

        banner_target = os.path.join(ROOT, "packages", package, "assets", "banner.svg")
        with open(banner_target, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(build_banner(package))
        print("banner gerado:", os.path.relpath(banner_target, ROOT))

    card = build_suite_card(icons)
    card_target = os.path.join(ROOT, "packages", "code-security", "docs", "assets", "intro", "brand-efcunha.webp")
    card.save(card_target, "WEBP", quality=90, method=6)
    print("cartao gerado:", os.path.relpath(card_target, ROOT), card.size)

    if arguments.preview:
        sheet = Image.new("RGBA", (SIZE * len(icons) + 40 * (len(icons) + 1), SIZE + 150), (255, 255, 255, 255))
        for index, (package, icon) in enumerate(icons.items()):
            sheet.alpha_composite(icon, (40 + index * (SIZE + 40), 40))
        dark = Image.new("RGBA", sheet.size, (24, 28, 36, 255))
        for index, (package, icon) in enumerate(icons.items()):
            small = icon.resize((36, 36), Image.LANCZOS)
            dark.alpha_composite(small, (40 + index * (SIZE + 40) + 8, 40 + SIZE + 40))
            tiny = icon.resize((30, 30), Image.LANCZOS)
            dark.alpha_composite(tiny, (40 + index * (SIZE + 40) + 60, 40 + SIZE + 40))
        target = os.path.join(ROOT, "scripts", "icon-preview.png")
        dark.save(target, "PNG")
        print("previa:", os.path.relpath(target, ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
