"""
Gera o ícone do dsh-redis: um emblema original de "pilha de barras" (a forma que o Redis usa
para representar seus tipos de dado), desenhado em tamanho grande e reduzido com LANCZOS para
ficar nítido nos 30 e 36 pixels em que o host exibe o ícone.

A saída é um WebP 256x256 com fundo transparente, no mesmo formato do ícone do dsh-sql.
"""
from PIL import Image, ImageDraw

SIZE = 1024          # canvas de desenho
OUT = 256            # tamanho final
BARS = 3

INDIGO = (79, 107, 219, 255)      # #4f6bdb  - cor de acento do host
NAVY = (37, 49, 120, 255)        # contorno
CYAN = (38, 198, 218, 255)       # #26c6da - barra de topo
WHITE = (255, 255, 255, 255)

MARGIN = 0.10                    # fração da margem transparente de segurança
BAR_H = 0.155 * SIZE
GAP = 0.075 * SIZE
LEFT = 0.235 * SIZE
RIGHT = 0.815 * SIZE
OUTLINE = 0.030 * SIZE


def draw_stack() -> Image.Image:
    img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    total_h = BARS * BAR_H + (BARS - 1) * GAP
    top = (SIZE - total_h) / 2

    # Conector vertical à esquerda: une as barras e dá a leitura de "pilha".
    conn_left = LEFT
    conn_right = LEFT + BAR_H
    d.rounded_rectangle(
        [conn_left - OUTLINE, top + BAR_H - OUTLINE,
         conn_right + OUTLINE, top + total_h - BAR_H + OUTLINE],
        radius=(BAR_H + 2 * OUTLINE) / 2,
        fill=NAVY,
    )

    # Barras empilhadas, da mais baixa para a mais alta.
    for index in range(BARS):
        y0 = top + (BARS - 1 - index) * (BAR_H + GAP)
        y1 = y0 + BAR_H
        fill = CYAN if index == BARS - 1 else INDIGO
        d.rounded_rectangle(
            [LEFT - OUTLINE, y0 - OUTLINE, RIGHT + OUTLINE, y1 + OUTLINE],
            radius=(BAR_H + 2 * OUTLINE) / 2,
            fill=NAVY,
        )
        d.rounded_rectangle(
            [LEFT, y0, RIGHT, y1],
            radius=BAR_H / 2,
            fill=fill,
        )

    return img


def main() -> None:
    img = draw_stack()
    # Recorta pela área opaca e reduz mantendo a proporção dentro da margem segura.
    bbox = img.getbbox()
    if bbox is not None:
        img = img.crop(bbox)
    canvas = Image.new("RGBA", (OUT, OUT), (0, 0, 0, 0))
    inner = int(OUT * (1 - 2 * MARGIN))
    img = img.resize((inner, inner), Image.LANCZOS)
    canvas.paste(img, ((OUT - inner) // 2, (OUT - inner) // 2), img)
    canvas.save("assets/plugin-icon.webp", "WEBP", quality=90, method=6)
    print("ícone gerado:", canvas.size)


if __name__ == "__main__":
    main()
