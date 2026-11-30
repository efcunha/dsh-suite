#!/usr/bin/env python3
"""
Gera os diagramas de workflow dos plugins em `docs/assets/intro/`.

Cada pacote publica quatro variantes do mesmo diagrama (claro, escuro e as duas
versoes moveis) em dois idiomas. O diagrama carrega o icone do plugin embutido
em base64, usa a paleta da suite e traz o texto do passo a passo.

Este script reescreve os arquivos a partir de um unico gabarito por pacote:
troca o icone embutido pelo icone atual do plugin, aplica a paleta da marca
e escreve o texto de cada idioma. Rodar de novo produz os mesmos arquivos.

Quando a versao em portugues ainda nao existe, o arquivo em ingles serve de
gabarito: o desenho e o mesmo, so o texto muda.

Uso
---
    python scripts/make-workflows.py
"""
from __future__ import annotations

import base64
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

VARIANTS = ["light", "dark", "mobile-light", "mobile-dark"]

# Paleta da suite. O diagrama mantem o desenho original (cartao, tres passos e
# rodape) e troca so as cores, para nao divergir do layout ja publicado.
# As cores seguem a marca E F Cunha: azul da casa e azul marinho do emblema.
PALETTE = {
    "light": {
        "#edf3ff": "#f4f8fe",   # fundo do cartao
        "#d7e3f4": "#d3e0f2",   # borda do cartao e dos passos
        "#14284d": "#0a1a47",   # titulo e titulo dos passos
        "#526783": "#4c6189",   # legendas
        "#ffffff": "#ffffff",   # fundo dos cartoes de passo
        "step": "#0176c3",      # numero do passo, na cor da marca
    },
    "dark": {
        "#111b2d": "#050a1e",
        "#31445e": "#1b2c58",
        "#eef3ff": "#eaf2ff",
        "#a9bbd5": "#8ca3c9",
        "#1b2a42": "#0c1738",
        "step": "#10ade8",
    },
}

# Texto de cada pacote e idioma. A ordem e a dos elementos <text> do arquivo:
# titulo, subtitulo (uma ou duas linhas na versao movel), os tres passos e o
# rodape.
TEXTS = {
    "code-security": {
        "en": {
            "title": "Code Security",
            "subtitle": ["Inspect security findings and verify the fixes."],
            "subtitle_mobile": ["Inspect security findings and verify the", "fixes."],
            "steps": ["Scan code or Git diff", "LED radar & Microscope", "Fix prompt & recheck"],
            "footer": "E F Cunha Soft House · DSH community plugin · workflow illustration",
        },
        "ptbr": {
            "title": "Code Security",
            "subtitle": ["Enxergue os problemas de segurança nas alterações e confira o resultado da correção."],
            "subtitle_mobile": ["Enxergue os problemas de segurança nas alterações", "e confira o resultado da correção."],
            "steps": ["Varredura do código ou do diff do Git", "Radar de LED e microscópio", "Prompt de correção e revalidação"],
            "footer": "E F Cunha Soft House · plugin da comunidade DSH · fluxo ilustrado",
        },
    },
    "docker": {
        "en": {
            "title": "Docker",
            "subtitle": ["Inspect containers and diagnose problems from DSH."],
            "subtitle_mobile": ["Inspect containers and diagnose problems from", "DSH."],
            "steps": ["Check the engine", "Inspect status and logs", "Approve changes"],
            "footer": "E F Cunha Soft House · DSH community plugin · workflow illustration",
        },
        "ptbr": {
            "title": "Docker",
            "subtitle": ["No DSH, veja o estado dos contêineres, leia logs e resolva problemas."],
            "subtitle_mobile": ["No DSH, veja o estado dos contêineres, leia logs", "e resolva problemas."],
            "steps": ["Verifique o engine", "Inspecione estado e logs", "Aprove as mudanças"],
            "footer": "E F Cunha Soft House · plugin da comunidade DSH · fluxo ilustrado",
        },
    },
    "sql": {
        "en": {
            "title": "SQL",
            "subtitle": ["Inspect the schema, then answer questions with data."],
            "subtitle_mobile": ["Inspect the schema, then answer questions with", "data."],
            "steps": ["Check the connection", "Run bounded reads", "Approve writes separately"],
            "footer": "E F Cunha Soft House · DSH community plugin · workflow illustration",
        },
        "ptbr": {
            "title": "SQL",
            "subtitle": ["Veja o esquema antes de responder com consultas."],
            "subtitle_mobile": ["Veja o esquema antes de responder com consultas."],
            "steps": ["Verifique a conexão", "Consulta somente leitura", "Grave só após aprovar"],
            "footer": "E F Cunha Soft House · plugin da comunidade DSH · fluxo ilustrado",
        },
    },
}

TEXT_PATTERN = re.compile(r"(<text\b[^>]*>)(.*?)(</text>)", re.S)
IMAGE_PATTERN = re.compile(r'(<image\b[^>]*href="data:image/webp;base64,)([A-Za-z0-9+/=]+)(")')


def escape(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def icon_data(package: str) -> str:
    path = os.path.join(ROOT, "packages", package, "assets", "plugin-icon.webp")
    with open(path, "rb") as handle:
        return base64.b64encode(handle.read()).decode("ascii")


def desired_texts(package: str, language: str, variant: str) -> list[str]:
    block = TEXTS[package][language]
    mobile = variant.startswith("mobile")
    content = [block["title"], *(block["subtitle_mobile"] if mobile else block["subtitle"])]
    for index, step in enumerate(block["steps"], start=1):
        content.append(f"0{index}")
        content.append(step)
    content.append(block["footer"])
    return content


def template_for(package: str, language: str, variant: str) -> str:
    """Caminho do gabarito: o proprio arquivo, ou o ingles quando o ptbr falta."""
    directory = os.path.join(ROOT, "packages", package, "docs", "assets", "intro")
    target = os.path.join(directory, f"workflow-{language}-{variant}.svg")
    if os.path.exists(target):
        return target
    source = os.path.join(directory, f"workflow-en-{variant}.svg")
    if not os.path.exists(source):
        raise SystemExit(f"faltou o gabarito: {source}")
    shutil.copyfile(source, target)
    return target


def build(package: str, language: str, variant: str) -> str:
    with open(template_for(package, language, variant), encoding="utf-8") as handle:
        source = handle.read()

    # 1. Icone embutido: o icone do plugin com a marca E F Cunha.
    encoded = icon_data(package)
    source, count = IMAGE_PATTERN.subn(lambda match: match.group(1) + encoded + match.group(3), source)
    if count != 1:
        raise SystemExit(f"{package}/{language}/{variant}: esperava um icone embutido, achei {count}")

    # 2. Paleta da marca.
    theme = "dark" if variant.endswith("dark") else "light"
    palette = PALETTE[theme]
    for old, new in palette.items():
        if old != "step":
            source = source.replace(f'"{old}"', f'"{new}"')

    # 3. Numero do passo na cor da marca. O rodape usa a mesma cor de legenda,
    #    entao o alvo e o elemento de fonte menor.
    muted = palette["#526783"] if theme == "light" else palette["#a9bbd5"]
    source = re.sub(
        r'(<text\b[^>]*font-size="13"[^>]*fill=")' + re.escape(muted) + r'(")',
        lambda match: match.group(1) + palette["step"] + match.group(2),
        source,
    )

    # 4. Textos do idioma.
    wanted = desired_texts(package, language, variant)
    index = 0

    def replace(match: re.Match) -> str:
        nonlocal index
        if index >= len(wanted):
            raise SystemExit(f"{package}/{language}/{variant}: sobraram elementos <text> sem texto novo")
        new_text = wanted[index]
        index += 1
        return match.group(1) + escape(new_text) + match.group(3)

    result = TEXT_PATTERN.sub(replace, source)
    if index != len(wanted):
        raise SystemExit(f"{package}/{language}/{variant}: esperava {len(wanted)} elementos <text>, achei {index}")
    return result


def main() -> int:
    for package in TEXTS:
        for language in TEXTS[package]:
            for variant in VARIANTS:
                content = build(package, language, variant)
                target = os.path.join(
                    ROOT, "packages", package, "docs", "assets", "intro", f"workflow-{language}-{variant}.svg"
                )
                with open(target, "w", encoding="utf-8", newline="\n") as handle:
                    handle.write(content)
                print("workflow gerado:", os.path.relpath(target, ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
