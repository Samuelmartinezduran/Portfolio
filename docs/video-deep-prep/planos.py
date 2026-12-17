"""Vídeo de Deep Prep 2.2 para la portada: un plano por escena que se acerca al panel que importa y se queda quieto
para que se lea (en la portada el vídeo mide ~500 px en el ordenador y ~320 en el móvil). Sustituye al montaje de
fotos.py + montar.cjs, que enseñaba la ventana entera y no se leía.

1. Capturas a escala 2 con el Python de deep-prep (PySide6 6.12), sin abrir ninguna ventana:
     set QT_SCALE_FACTOR=2
     py -m deepprep.nativa --escena seleccion --sin-barra --captura c_seleccion.png 1500 950
     py -m deepprep.nativa --escena carga --sin-barra --captura c_carga_alta.png 1500 2100
     py -m deepprep.nativa --escena juego --sin-barra --captura c_juego.png 1500 950
     py -m deepprep.nativa --escena juego --sin-barra --overlay --captura c_overlay.png 1500 950
     py -m deepprep.nativa --escena juego --sin-barra --vista revisiones --captura c_revision.png 1500 1320
2. Fotogramas (Pillow): py planos.py <carpeta de las capturas>   -> <carpeta>/frames/0000.png…
3. Vídeo: ffmpeg -framerate 20 -i frames/%04d.png -c:v libx264 -preset veryslow -crf 30 -pix_fmt yuv420p
          -profile:v high -tune stillimage -movflags +faststart -an deep-prep-demo-2-2.mp4
   Póster: el fotograma 72 (selección ya ampliada), a 1200 y a 800 px en WebP.

Imprime los segundos en que empieza cada fase: son los `capitulos` de src/data/perfil.ts.
"""

import sys
from pathlib import Path
from PIL import Image
D = Path(sys.argv[1]); OUT = D / "frames"
W, H, FPS = 1200, 760, 20
R = W / H
FONDO = (12, 12, 13)

def lienzo(nombre):
    im = Image.open(D / nombre).convert("RGB")
    if im.width / im.height > R:  # más ancha que el vídeo (overlay): se centra en un lienzo oscuro
        alto = round(im.width / R)
        c = Image.new("RGB", (im.width, alto), FONDO)
        c.paste(im, (0, (alto - im.height) // 2))
        return c, (alto - im.height) // 2
    return im, 0

def caja(x, y, w):
    return (x, y, x + w, y + w / R)

# (imagen, caja inicial, caja final): la final, ~500 px lógicos de ancho (1000 px a escala 2)
planos = []
im, _ = lienzo("c_seleccion.png"); planos.append((im, caja(0, 0, 3000), caja(515, 545, 1000)))
im, _ = lienzo("c_carga_alta.png"); planos.append((im, caja(0, 0, 3000), caja(525, 2250, 1150)))
im, _ = lienzo("c_juego.png"); planos.append((im, caja(0, 0, 3000), caja(2285, 540, 660)))
im, dy = lienzo("c_overlay.png"); planos.append((im, caja(0, 0, im.width), caja(20, dy, 1000)))
im, _ = lienzo("c_revision.png"); planos.append((im, caja(0, 0, 3000), caja(1190, 1455, 1200)))

QUIETO, ZOOM, LECTURA, FUNDIDO = 0.7, 1.1, 2.4, 0.4
DUR = QUIETO + ZOOM + LECTURA
suave = lambda t: t * t * (3 - 2 * t)

def fotograma(plano, t):
    im, a, b = plano
    k = 0 if t < QUIETO else 1 if t > QUIETO + ZOOM else suave((t - QUIETO) / ZOOM)
    x0, y0, x1, y1 = (a[i] + (b[i] - a[i]) * k for i in range(4))
    return im.resize((W, H), Image.Resampling.LANCZOS, box=(x0, y0, x1, y1))

paso = DUR - FUNDIDO
total = paso * (len(planos) - 1) + DUR
n = round(total * FPS)
for f in range(n):
    t = f / FPS
    i = min(int(t // paso), len(planos) - 1)
    marco = fotograma(planos[i], t - i * paso)
    if i + 1 < len(planos) and t - i * paso > paso:  # fundido con el siguiente
        sig = fotograma(planos[i + 1], t - (i + 1) * paso)
        marco = Image.blend(marco, sig, (t - i * paso - paso) / FUNDIDO)
    marco.save(OUT / f"{f:04d}.png")
print(f"{n} fotogramas, {total:.2f} s; capítulos: " + ", ".join(f"{0 if i == 0 else i * paso + FUNDIDO:.1f}" for i in range(len(planos))))
