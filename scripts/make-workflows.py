#!/usr/bin/env python3
"""
Gera os diagramas de workflow dos plugins em `docs/assets/intro/`.

Cada pacote publica quatro variantes do mesmo diagrama (claro, escuro e as duas
versoes moveis) em dois idiomas. O diagrama carrega o icone do plugin embutido
em base64 e usa a linguagem visual da E F Cunha Soft House: fundo claro com
grade de pontos, hexagonos em contorno, a curva de crescimento com o foguete
e o cubo da casa como marca.

Este script desenha o SVG do zero, sem depender de um gabarito: a geometria
vem das medidas do banner oficial (`brand/efcunha-banner.png`), e o texto de
cada passo e do rodape vem do dicionario TEXTS. Rodar de novo produz os
mesmos arquivos.

Variantes moveis (ate 640 px de largura) empilham os tres passos em coluna e
encolhem o cabecalho; as demais ficam com os passos em linha.

Uso
---
    python scripts/make-workflows.py
"""
from __future__ import annotations

import base64
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

VARIANTS = ["light", "dark", "mobile-light", "mobile-dark"]

BRAND = os.path.join(ROOT, "brand")
ROCKET = os.path.join(BRAND, "efcunha-rocket.png")
ROCKET_LIGHT = os.path.join(BRAND, "efcunha-rocket-light.png")

# Paleta da casa, amostrada do banner oficial.
NAVY = (1, 32, 82)        # titulo e texto forte
BLUE = (2, 86, 168)       # azul da marca: numeros de passo e curva
CYAN = (16, 173, 232)     # ponta clara da curva
STEEL = (150, 178, 214)   # legendas

# Tema claro: fundo quase branco com grade de pontos azul palido.
LIGHT = {
    "bg_top": (255, 255, 255),
    "bg_bottom": (238, 246, 255),
    "dot": (206, 226, 249),
    "hex": (203, 224, 248),
    "card": (255, 255, 255),
    "card_border": (206, 226, 249),
    "title": NAVY,
    "muted": (92, 119, 158),
    "step_number": BLUE,
    "step_text": NAVY,
    "curve": BLUE,
    "curve_tip": CYAN,
    "rocket": True,
}

# Tema escuro: fundo azul profundo, a casa ao contrario.
DARK = {
    "bg_top": (6, 18, 48),
    "bg_bottom": (2, 8, 26),
    "dot": (34, 62, 116),
    "hex": (26, 50, 96),
    "card": (12, 26, 60),
    "card_border": (30, 58, 110),
    "title": (234, 242, 255),
    "muted": (140, 163, 201),
    "step_number": CYAN,
    "step_text": (226, 236, 252),
    "curve": CYAN,
    "curve_tip": (120, 214, 255),
    "rocket": False,
}

# Texto de cada pacote e idioma.
TEXTS = {
    "code-security": {
        "en": {
            "title": "Code Security",
            "subtitle": ["Inspect security findings and verify the fixes."],
            "subtitle_mobile": ["Inspect security findings", "and verify the fixes."],
            "steps": ["Scan code or Git diff", "LED radar & Microscope", "Fix prompt & recheck"],
            "footer": "E F Cunha Soft House · DSH community plugin · workflow illustration",
        },
        "ptbr": {
            "title": "Code Security",
            "subtitle": ["Enxergue os problemas de segurança nas alterações e confira a correção."],
            "subtitle_mobile": ["Enxergue os problemas de segurança", "nas alterações e confira a correção."],
            "steps": ["Varredura do código ou do diff", "Radar de LED e microscópio", "Correção e revalidação"],
            "footer": "E F Cunha Soft House · plugin da comunidade DSH · fluxo ilustrado",
        },
    },
    "docker": {
        "en": {
            "title": "Docker",
            "subtitle": ["Inspect containers and diagnose problems from DSH."],
            "subtitle_mobile": ["Inspect containers and diagnose", "problems from DSH."],
            "steps": ["Check the engine", "Inspect status and logs", "Approve changes"],
            "footer": "E F Cunha Soft House · DSH community plugin · workflow illustration",
        },
        "ptbr": {
            "title": "Docker",
            "subtitle": ["No DSH, veja o estado dos contêineres e resolva problemas."],
            "subtitle_mobile": ["No DSH, veja o estado dos contêineres", "e resolva problemas."],
            "steps": ["Verifique o engine", "Inspecione estado e logs", "Aprove as mudanças"],
            "footer": "E F Cunha Soft House · plugin da comunidade DSH · fluxo ilustrado",
        },
    },
    "sql": {
        "en": {
            "title": "SQL",
            "subtitle": ["Inspect the schema, then answer questions with data."],
            "subtitle_mobile": ["Inspect the schema, then answer", "questions with data."],
            "steps": ["Check the connection", "Run bounded reads", "Approve writes separately"],
            "footer": "E F Cunha Soft House · DSH community plugin · workflow illustration",
        },
        "ptbr": {
            "title": "SQL",
            "subtitle": ["Veja o esquema antes de responder com consultas."],
            "subtitle_mobile": ["Veja o esquema antes de responder", "com consultas."],
            "steps": ["Verifique a conexão", "Consulta somente leitura", "Grave só após aprovar"],
            "footer": "E F Cunha Soft House · plugin da comunidade DSH · fluxo ilustrado",
        },
    },
}

FONT = "Segoe UI, Arial, sans-serif"


def hex_color(color: tuple[int, int, int]) -> str:
    return "#%02x%02x%02x" % color


def escape(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def icon_data(package: str) -> str:
    path = os.path.join(ROOT, "packages", package, "assets", "plugin-icon.webp")
    with open(path, "rb") as handle:
        return base64.b64encode(handle.read()).decode("ascii")


def rocket_data(light: bool = False) -> str:
    path = ROCKET_LIGHT if light else ROCKET
    if not os.path.exists(path):
        return ""
    with open(path, "rb") as handle:
        return base64.b64encode(handle.read()).decode("ascii")


def hexagon(cx: float, cy: float, radius: float, color: str, width: float = 2.0) -> str:
    """Hexagono em contorno, como no banner da casa."""
    points = []
    for index in range(6):
        angle = math.radians(60 * index - 30)
        points.append("%.1f,%.1f" % (cx + radius * math.cos(angle), cy + radius * math.sin(angle)))
    return (
        f"  <polygon points='{' '.join(points)}' fill='none' stroke='{color}' "
        f"stroke-width='{width}' stroke-linejoin='round'/>"
    )


def growth_curve(x0: float, y0: float, x1: float, y1: float, color: str, tip: str) -> list[str]:
    """A curva de crescimento com os nos e o foguete, como no banner."""
    parts = []
    # A curva sobe em tres segmentos, com um no em cada virada.
    points = [
        (x0, y0),
        (x0 + (x1 - x0) * 0.32, y0 + (y1 - y0) * 0.06),
        (x0 + (x1 - x0) * 0.56, y0 + (y1 - y0) * 0.42),
        (x1, y1),
    ]
    path = "M %.1f %.1f" % points[0]
    for index in range(1, len(points)):
        previous = points[index - 1]
        current = points[index]
        middle_x = (previous[0] + current[0]) / 2
        path += f" C {middle_x:.1f} {previous[1]:.1f}, {middle_x:.1f} {current[1]:.1f}, {current[0]:.1f} {current[1]:.1f}"
    parts.append(f"  <path d='{path}' fill='none' stroke='{color}' stroke-width='7' stroke-linecap='round'/>")
    # Nos: circulos vazados com anel da marca.
    for index in (1, 2):
        cx, cy = points[index]
        parts.append(f"  <circle cx='{cx:.1f}' cy='{cy:.1f}' r='11' fill='none' stroke='{color}' stroke-width='6'/>")
    # A ponta da curva afina para o ciano.
    parts.append(
        f"  <circle cx='{points[-1][0]:.1f}' cy='{points[-1][1]:.1f}' r='6' fill='{tip}'/>"
    )
    return parts


def build(package: str, language: str, variant: str) -> str:
    theme = DARK if variant.endswith("dark") else LIGHT
    mobile = variant.startswith("mobile")
    block = TEXTS[package][language]
    subtitle = block["subtitle_mobile"] if mobile else block["subtitle"]
    steps = block["steps"]

    width, height = (720, 900) if mobile else (1200, 360)
    parts: list[str] = []
    parts.append(
        f"<svg xmlns='http://www.w3.org/2000/svg' width='{width}' height='{height}' "
        f"viewBox='0 0 {width} {height}' role='img' aria-label='{escape(block['title'])}'>"
    )
    parts.append("  <defs>")
    parts.append(
        f"    <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>"
        f"<stop offset='0%' stop-color='{hex_color(theme['bg_top'])}'/>"
        f"<stop offset='100%' stop-color='{hex_color(theme['bg_bottom'])}'/>"
        f"</linearGradient>"
    )
    parts.append(
        f"    <pattern id='dots' width='26' height='26' patternUnits='userSpaceOnUse'>"
        f"<circle cx='4' cy='4' r='2' fill='{hex_color(theme['dot'])}'/>"
        f"</pattern>"
    )
    parts.append("  </defs>")
    parts.append(f"  <rect width='{width}' height='{height}' rx='22' fill='url(#bg)'/>")
    parts.append(f"  <rect width='{width}' height='{height}' rx='22' fill='url(#dots)'/>")

    # Hexagonos de fundo: a malha da casa, em contorno palido.
    if mobile:
        parts.append(hexagon(width * 0.88, height * 0.06, 52, hex_color(theme["hex"]), 2.5))
        parts.append(hexagon(width * 0.94, height * 0.94, 58, hex_color(theme["hex"]), 2.5))
    else:
        parts.append(hexagon(width * 0.905, height * 0.10, 92, hex_color(theme["hex"]), 2.5))
        parts.append(hexagon(width * 0.975, height * 0.92, 110, hex_color(theme["hex"]), 2.5))

    # Foguete e curva: o grafico de crescimento.
    # No tema escuro o foguete usa a variante clara, para nao sumir no fundo.
    # No mobile a curva sobe pela direita dos cartoes empilhados.
    rocket = rocket_data(light=variant.endswith("dark"))
    if rocket:
        if mobile:
            # No mobile a curva fica so no cabecalho, acima dos cartoes.
            curve_x0 = width * 0.56
            curve_x1 = width * 0.92
            curve_y0 = height * 0.215
            curve_y1 = height * 0.075
        else:
            curve_x0 = width * 0.80
            curve_x1 = width * 0.955
            curve_y0 = height * 0.86
            curve_y1 = height * 0.30
        parts.extend(growth_curve(curve_x0, curve_y0, curve_x1, curve_y1,
                                  hex_color(theme["curve"]), hex_color(theme["curve_tip"])))
        rocket_size = 62 if not mobile else 54
        parts.append(
            f"  <image x='{curve_x1 - rocket_size * 0.55:.0f}' y='{curve_y1 - rocket_size * 0.86:.0f}' "
            f"width='{rocket_size}' height='{round(rocket_size * 120 / 116)}' "
            f"href='data:image/png;base64,{rocket}'/>"
        )

    # Cabecalho: icone do plugin, titulo e subtitulo.
    icon_x, icon_y, icon_size = 40, 40, 150 if not mobile else 108
    parts.append(
        f"  <rect x='{icon_x - 12}' y='{icon_y - 12}' width='{icon_size + 24}' height='{icon_size + 24}' "
        f"rx='26' fill='{hex_color(theme['card'])}' stroke='{hex_color(theme['card_border'])}' stroke-width='2'/>"
    )
    parts.append(
        f"  <image x='{icon_x}' y='{icon_y}' width='{icon_size}' height='{icon_size}' "
        f"href='data:image/webp;base64,{icon_data(package)}'/>"
    )

    text_x = icon_x + icon_size + 34
    if mobile:
        parts.append(
            f"  <text x='{text_x}' y='{icon_y + 56}' font-family='{FONT}' font-size='34' font-weight='700' "
            f"fill='{hex_color(theme['title'])}'>{escape(block['title'])}</text>"
        )
        for index, line in enumerate(subtitle):
            parts.append(
                f"  <text x='{text_x}' y='{icon_y + 92 + index * 26}' font-family='{FONT}' font-size='16' "
                f"fill='{hex_color(theme['muted'])}'>{escape(line)}</text>"
            )
    else:
        parts.append(
            f"  <text x='{text_x}' y='{icon_y + 58}' font-family='{FONT}' font-size='34' font-weight='700' "
            f"fill='{hex_color(theme['title'])}'>{escape(block['title'])}</text>"
        )
        parts.append(
            f"  <text x='{text_x}' y='{icon_y + 94}' font-family='{FONT}' font-size='19' "
            f"fill='{hex_color(theme['muted'])}'>{escape(subtitle[0])}</text>"
        )

    # Os tres passos.
    if mobile:
        card_width = width - 80
        card_height = 108
        top = 250
        for index, step in enumerate(steps):
            y = top + index * (card_height + 22)
            parts.append(
                f"  <rect x='40' y='{y}' width='{card_width}' height='{card_height}' rx='20' "
                f"fill='{hex_color(theme['card'])}' stroke='{hex_color(theme['card_border'])}' stroke-width='2'/>"
            )
            parts.append(
                f"  <circle cx='84' cy='{y + 38}' r='19' fill='none' stroke='{hex_color(theme['step_number'])}' stroke-width='3'/>"
            )
            parts.append(
                f"  <text x='84' y='{y + 45}' text-anchor='middle' font-family='{FONT}' font-size='17' "
                f"font-weight='700' fill='{hex_color(theme['step_number'])}'>0{index + 1}</text>"
            )
            parts.append(
                f"  <text x='120' y='{y + 44}' font-family='{FONT}' font-size='19' font-weight='600' "
                f"fill='{hex_color(theme['step_text'])}'>{escape(step)}</text>"
            )
            # A seta liga um passo ao seguinte.
            if index < len(steps) - 1:
                parts.append(
                    f"  <path d='M 84 {y + card_height + 4} L 84 {y + card_height + 16}' "
                    f"stroke='{hex_color(theme['step_number'])}' stroke-width='3' stroke-linecap='round'/>"
                )
        footer_y = height - 30
    else:
        card_width = 268
        card_height = 118
        top = 176
        left = 40
        gap = 24
        for index, step in enumerate(steps):
            x = left + index * (card_width + gap)
            parts.append(
                f"  <rect x='{x}' y='{top}' width='{card_width}' height='{card_height}' rx='20' "
                f"fill='{hex_color(theme['card'])}' stroke='{hex_color(theme['card_border'])}' stroke-width='2'/>"
            )
            parts.append(
                f"  <circle cx='{x + 34}' cy='{top + 34}' r='19' fill='none' stroke='{hex_color(theme['step_number'])}' stroke-width='3'/>"
            )
            parts.append(
                f"  <text x='{x + 34}' y='{top + 41}' text-anchor='middle' font-family='{FONT}' font-size='17' "
                f"font-weight='700' fill='{hex_color(theme['step_number'])}'>0{index + 1}</text>"
            )
            # O texto do passo pode ocupar duas linhas: a quebra e no meio da frase.
            words = step.split()
            half = len(words) // 2
            lines = [" ".join(words[:half]), " ".join(words[half:])] if len(words) > 4 else [step]
            for line_index, line in enumerate(lines):
                parts.append(
                    f"  <text x='{x + 22}' y='{top + 84 + line_index * 26}' font-family='{FONT}' font-size='18' "
                    f"font-weight='600' fill='{hex_color(theme['step_text'])}'>{escape(line)}</text>"
                )
            # A seta liga um passo ao seguinte.
            if index < len(steps) - 1:
                arrow_x = x + card_width + gap / 2
                parts.append(
                    f"  <path d='M {arrow_x - 7:.0f} {top + card_height / 2 - 6:.0f} L {arrow_x + 5:.0f} {top + card_height / 2:.0f} "
                    f"L {arrow_x - 7:.0f} {top + card_height / 2 + 6:.0f}' fill='none' "
                    f"stroke='{hex_color(theme['step_number'])}' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/>"
                )
        footer_y = height - 28

    parts.append(
        f"  <text x='40' y='{footer_y}' font-family='{FONT}' font-size='12' "
        f"fill='{hex_color(theme['muted'])}'>{escape(block['footer'])}</text>"
    )
    parts.append("</svg>")
    return "\n".join(parts) + "\n"


def main() -> int:
    for package in TEXTS:
        for language in TEXTS[package]:
            for variant in VARIANTS:
                content = build(package, language, variant)
                target = os.path.join(
                    ROOT, "packages", package, "docs", "assets", "intro", f"workflow-{language}-{variant}.svg"
                )
                os.makedirs(os.path.dirname(target), exist_ok=True)
                with open(target, "w", encoding="utf-8", newline="\n") as handle:
                    handle.write(content)
                print("workflow gerado:", os.path.relpath(target, ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
