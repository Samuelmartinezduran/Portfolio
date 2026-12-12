# Dirección visual y editorial

## Objetivo

La web presenta a Samuel Martínez como desarrollador a quien contrata o selecciona: qué ha construido, con
qué, cómo se comprueba y cómo contactar. No vende servicios ni menciona Veldria. Desde el 12/12/2026 además lleva su
estética: oscura, con algo de streetwear y de manga, y distinta de la de cualquier portfolio de programador.

## Voz

- Primera persona, frases cortas y datos que se pueden comprobar (pruebas, cobertura, latencia, enlaces al
  código).
- Decir el estado real de cada proyecto: publicada, beta, demo. Lo que no está probado se dice.
- Sin adjetivos de relleno («apasionado», «innovador», «premium»).
- El cambio personal no se cuenta: se nota en el estilo, no en el texto.

## Dirección: «Colección»

La web se presenta como una colección de ropa dibujada en viñetas de manga. Cada proyecto es una **pieza**
(001 / 003) con su demostración y su **etiqueta**, como la de una prenda, donde van sus cifras, de qué está hecha y
dónde está el código. La etiqueta lleva estampado el sello 検証 («comprobado»): cada cifra sale de su repositorio.
Es la misma regla que su ropa (`proyecto_personaje/estilo_personal/guia_estilo.md`): base negra lavada, plata y el
color solo en el detalle.

Reglas:

- **Uno o dos detalles japoneses por página, nunca todos.** En la portada, el kanji en vertical 反魔法 (hanmahō,
  «antimagia»: sin magia, todo comprobado) y el sello 検証 de las etiquetas. Los kanji son adorno
  (`aria-hidden`); lo que significan está en el texto o en `docs/mascota`.
- **La gótica solo en tres sitios:** el nombre, el «Escríbeme» y la nota grande de agenteval (y el titular de la
  404). Todo lo demás, Inter y Geist Mono.
- **Un solo color:** el rojo. Rótulos, números de pieza, el kanji, la flecha de «Escríbeme» y poco más.
- **Null, la mascota,** sale como mucho en dos o tres sitios: saludando junto al «Escríbeme» y de brazos cruzados
  en la 404. Es un dibujo, no un asistente que aparece en pantalla. Ver `docs/mascota/README.md`.
- Todo lo que se enseña es real: la grabación de Deep Prep, el guion de la llamada del asistente y un caso del YAML
  de agenteval con su nota. La única consola que queda es la de «Pruébalo», con los comandos de verdad.
- La lectura no depende del adorno: los textos largos van en Inter, y sin JavaScript o con movimiento reducido se
  ve todo el contenido de golpe.
- La paleta de comandos (Ctrl/Cmd+K) y los atajos (1, 2, 3, C, G, L) siguen; los de una tecla se desactivan desde
  la paleta.

## Sistema visual

| Pieza | Regla |
|---|---|
| Tipografía | Inter (400, 500, 600) para titulares y texto; Geist Mono 400 para rótulos, rutas, etiquetas y la consola; **Grenze Gotisch 800** para el nombre, «Escríbeme», la nota de agenteval y la 404; **Shippori Mincho 700** para los kanji. La gótica y la mincho van recortadas a los caracteres que se usan (13 y 5 KB, en `src/assets/fuentes` con su licencia OFL) y se precargan. |
| Fondos | Negro lavado `#141415` con un grano fijo encima (6 % de opacidad); superficie `#1E1F23`; código y consola `#0F0F10`. |
| Texto | Blanco `#EEF0F3`; secundario `#A9AEB6` (8,3:1); rótulos y fechas `#8E939B` (5,8:1). Nada por debajo de 4,5:1. |
| Acento | Rojo `#FF4433` (5,2:1 sobre el fondo). Sobre papel, la tinta del sello `#C8201A` (4,8:1). |
| Papel | Etiquetas, ficha, tablas, reserva de la agenda, bocadillos del cliente y aviso de cookies: `#ECEAE4`, texto `#141415`, secundario `#55565B` (6,2:1), líneas discontinuas `#A8A79F`. |
| Viñetas | Bordes plateados `#BFC3C9` de 2 px: son el fondo que asoma por un hueco de 2 px (`.vinetas`), así quedan bien en una fila o en varias. Entre grupos de viñetas, 12 px. Sin esquinas redondeadas. |
| Trama y líneas de acción | Trama de puntos (`.trama`) en una esquina de algunas viñetas y detrás de las etiquetas; líneas de acción (`.lineas-accion`) solo detrás del «Escríbeme». Nunca detrás de texto largo: los textos que van encima llevan fondo liso. |
| Composición | Contenedor de 72 rem, múltiplos de 8 px. |
| Sin | Degradados de color, sombras, cristal, texto con degradado, emojis. |
| Movimiento | Vídeo en bucle que se pausa con un botón y solo corre cuando se ve; la llamada del asistente que se escribe una vez al llegar (con «↻ repetir»); las barras de agenteval que se llenan una vez; transiciones cortas al pasar el ratón. Con `prefers-reduced-motion` no se mueve nada y el vídeo no arranca solo. |
| Estabilidad | Nada empuja el contenido al animarse ni al llegar las fuentes: la gótica tiene alto fijo por línea y no se parte (CLS 0). |
| Piezas (portada) | Cabecera con número, nombre, etiqueta y resumen; la demostración a todo el ancho; debajo, el detalle a la izquierda y la etiqueta de papel con el sello a la derecha. |
| Llamada del asistente | Como una página de manga: lo que dice el cliente en bocadillos de papel, lo que dice el asistente en bocadillos con borde y las herramientas en cuadros de narración. Al lado, la agenda con la reserva en papel. |
| Otros proyectos | «Fuera de colección»: lista compacta con nombre, dos o tres líneas, stack con sus pruebas y el enlace al código. Sin demostración ni página. |
| Páginas de proyecto | Mismo arranque en viñetas (cabecera grande, demostración, cuatro cifras e índice numerado) y siete apartados separados por una línea plateada, con el número en rojo y el rótulo a la izquierda, fijo en el ordenador. Las decisiones llevan «Descartado», «Por qué» o «Coste» en rojo; los límites, un «!» en rojo; la consola, el $ en rojo. Termina con la siguiente pieza sobre trama y el contacto. |
| Aviso de cookies | Etiqueta de papel abajo a la izquierda, con «Aceptar» y «Rechazar» iguales. Solo aparece si hay GA4. |
| Imagen para redes | `public/og.png`, desde `docs/og.html`: el nombre en gótica, el kanji en rojo y Null saludando. |
| Favicon | La cabeza de Null en SVG (`public/favicon.svg`) y sus PNG de 48 y 180 px. |

## Comprobar antes de publicar

1. `npm run verify` sin errores y `npm run prueba:navegador` en verde.
2. Lighthouse en móvil: 100 en las cuatro notas en la portada y las páginas de proyecto.
3. Capturas a 1280 y 390 px de ancho: nada desborda y las cifras se leen.
4. Cada cifra de `src/data/perfil.ts` coincide con su repositorio y con el CV.
