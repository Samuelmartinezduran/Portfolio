# Dirección visual y editorial

## Objetivo

La web presenta a Samuel Martínez como desarrollador a quien contrata o selecciona: qué ha construido, con
qué, cómo se comprueba y cómo contactar. No vende servicios ni menciona Veldria. Lleva su estética: oscura, con
algo de streetwear y de manga, y distinta de la de cualquier portfolio de programador.

## Voz

- Primera persona, frases cortas y datos que se pueden comprobar (pruebas, cobertura, latencia, enlaces al
  código).
- Decir el estado real de cada proyecto: publicada, beta, demo. Lo que no está probado se dice.
- Sin adjetivos de relleno («apasionado», «innovador», «premium»).
- El cambio personal no se cuenta: se nota en el estilo, no en el texto. Nada del LoL en «Fuera del
  código»: música (Spotify en directo), la serie que él eligió y el teclado con el que escribe.

## Dirección: «Antimagia»

Sale de tres referencias que eligió él (tablero del 12/12/2026): **Cav Empt** (el texto que gira en espiral
alrededor de la prenda, su favorita), **Chainsaw Man** (tinta salpicada sobre negro y titulares condensados) y
**Vibe Studio** (letras enormes que caen y se amontonan). El lema es «sin magia, todo comprobado», y el kanji
反魔法 (hanmahō, «antimagia») lo resume.

De arriba abajo, la portada es:

1. El nombre, SAMUEL MARTÍNEZ, en letras que caen y se quedan amontonadas (la Í en rojo), sobre tinta y una captura
   de Deep Prep oscurecida y desenfocada. Al lado, 反魔法 dibujándose trazo a trazo dentro de dos anillos de texto
   que giran en sentidos contrarios: «SIN MAGIA ● TODO COMPROBADO» y, en rojo, «HANMAHŌ · SIN MAGIA» (en la web no
   pone «antimagia»: no le gusta como texto). El h1 es el nombre completo, en Inter, debajo.
   Encima caen tres piezas que se cogen y se lanzan: un trébol rojo de cinco hojas, otro negro de tres y un 反.
2. Una cinta de papel inclinada con las tecnologías, desplazándose.
3. El contador: todas las pruebas automatizadas de los seis proyectos (se suman de los datos), con su desglose.
4. Los tres proyectos destacados, cada uno como pieza en el centro, con sus cifras girando alrededor: el vídeo de Deep Prep, el informe de un
   agente de Cryptonite en papel delante de la captura que sacó y la llamada del asistente con la agenda real de su
   panel detrás. Número enorme en rojo y nombre en
   Anton. Al pasar el ratón, la pieza se acerca y se inclina hacia el cursor. Cada una lleva a su página.
5. Una cinta roja: «Sin magia ● Todo comprobado».
6. «Fuera del código», en una banda de papel: lo que suena en Spotify, la serie que está viendo y el teclado con el que escribe.
7. «Quién»: el párrafo de presentación (el de los buscadores y asistentes de IA), la ficha, la trayectoria y las
   herramientas. Después, «Otros proyectos»: agenteval y Latrisco, que tienen página, Duelos, Boba Bounce, Desk y Lowmark.
8. «ESCRÍBEME→» enorme sobre tinta, los datos de contacto y el pie.

Reglas:

- **Sin cajas ni bordes a los lados.** Las secciones se separan con aire, con las cintas y con la banda de papel.
- **Un solo color:** el rojo. Sobre papel, uno más oscuro.
- **Anton para los titulares** y el nombre; Inter para leer; Geist Mono para rótulos y datos; Shippori Mincho solo
  para 反魔法.
- **Sin mascota.** Se probó un diablillo (Null) y se descartó. La 404 lleva solo dos ojos rojos que parpadean en la
  oscuridad, y el favicon son esos ojos.
- Todo lo que se enseña es real: el tráiler de Deep Prep (montado con capturas de la app), el informe de un agente de Cryptonite y la captura que
  sacó otro, el guion de la llamada del asistente y la agenda de su panel, y, en su página, la nota de agenteval. La única consola que queda es la de «Pruébalo», en las páginas de proyecto.
- La lectura no depende del adorno: los anillos, la tinta, las letras caídas y el kanji son `aria-hidden`, y lo que
  dicen está en el texto. Sin JavaScript o con movimiento reducido se ve todo quieto y entero.
- La paleta de comandos (Ctrl/Cmd+K) y los atajos (1, 2, 3, C, G, L) siguen; los de una tecla se desactivan desde
  la paleta. Se anuncian solo en el botón «Ctrl K comandos» de la barra, arriba a la derecha (la paleta enseña la
  tecla de cada atajo); debajo del nombre no hay ninguna pista.

## Sistema visual

| Pieza | Regla |
|---|---|
| Tipografía | Inter (400, 500, 600) para leer; Geist Mono 400 para rótulos, datos y la consola; **Anton** para titulares, el nombre, los números de pieza, el contador y las cintas; **Shippori Mincho 700** solo para el kanji. Anton y la mincho van recortadas a los caracteres que se usan (15 y 5 KB, en `src/assets/fuentes` con su licencia OFL) y se precargan. |
| Fondos | Negro `#111112`; superficie `#1B1C1F`; código y consola `#0C0C0D`; la 404, `#0B0B0C`. |
| Texto | Blanco `#EEF0F3` para titulares; corrido `#C7CBD1` (11,4:1); secundario `#A9AEB6` (8,5:1); rótulos y fechas `#8E939B` (6:1). Nada por debajo de 4,5:1. |
| Acento | Rojo `#FF4433` (5,3:1 sobre el fondo). Sobre papel, `#C8201A` (4,8:1). |
| Papel | La cinta de tecnologías, «Fuera del código», las tablas de las páginas de proyecto, los bocadillos del cliente: `#ECEAE4`, texto `#111112`, secundario `#4A4B50` (7,6:1). |
| Tinta | Dos texturas grises sobre negro (`src/assets/tinta`, generadas con Nano Banana 3), fundidas con `mix-blend-mode: screen`; sobre papel, invertidas y con `multiply`. Siempre detrás y decorativas. |
| Anillos | `Anillo.astro`: el texto se reparte justo sobre la vuelta (`textLength`) y gira el SVG entero, nunca un grupo de dentro, para que lo mueva la tarjeta gráfica sin repintar (girar por dentro subía el TBT a 110 ms y bajaba Lighthouse a 99). |
| Cintas | Inclinadas ±1,5°, a todo el ancho, con el texto desplazándose con `transform` (sin repintar). |
| Sin | Cajas con borde, sombras, cristal, texto con degradado, emojis. Excepción: las capturas reales llevan un filo de 1 px para separarse de la tinta, y la agenda del asistente, además, una sombra, porque flota detrás de la llamada. |
| Movimiento | Letras que caen al entrar (1 s), kanji que se dibuja (unos 3 s), anillos y cintas que giran y corren despacio, vídeo de la pieza que solo corre cuando se ve (con botón de pausa), charla que sale línea a línea al llegar, contador que cuenta hasta su cifra al verlo y ecualizador rojo en «Suena ahora en mi Spotify» mientras suena algo en Spotify; la tarjeta cambia sola de canción y el título nuevo vuelve a entrar. Al bajar, las secciones entran desde abajo (`.revela`, `.revela-escala`: animaciones ligadas al scroll, solo CSS). Al pasar el ratón por una pieza, su anillo da un acelerón y se pone rojo (gira su envoltorio, no el texto), la pieza central (vídeo, informe o charla) se acerca un 5 % y se inclina hacia el cursor hasta 7° (se inclina una capa del tamaño del escenario, `.pieza__plano`, para girar sobre su centro) y el brillo rojo de detrás sube. Solo con ratón (`hover: hover` y `pointer: fine`). Entre la portada y un proyecto, el número y el nombre «viajan» con View Transitions entre documentos (`view-transition-name` `numero-<id>` y `nombre-<id>`), sin JavaScript. Con `prefers-reduced-motion` no se mueve nada, el vídeo no arranca solo y no hay transición. |
| Física | Solo en la portada y solo tres piezas (con catorce competía con el anillo y quedaba recargada). Las letras del nombre, los textos, el anillo y la cinta son sólidos. Una caída normal no rompe nada; un lanzamiento fuerte agrieta la letra en rojo (la Í, en negro) y a la tercera grieta se suelta. «↺ recomponer» aparece solo si hay algo roto. Al bajar, la cinta las suelta y vuelven a caer sobre «ESCRÍBEME→»: entre medias no hay nada encima del contenido, y nunca tapan un enlace. En el móvil se cogen moviendo de lado; de arriba abajo sigue siendo el scroll. |
| Estabilidad | Nada empuja el contenido al animarse ni al llegar las fuentes: las letras caídas van en una caja de tamaño fijo en em y solo se mueven con `transform`, y el contador cuenta sobre un «fantasma» con la cifra final que reserva su ancho (CLS 0). |
| Carga de la física | `matter-js` va en su propio archivo (unos 35 KB comprimido) y se pide después de cargar la página, cuando han caído las letras y el navegador está libre. El bucle se para cuando todo está quieto. Con `prefers-reduced-motion` ni se descarga. |
| Rendimiento | Las secciones de abajo de la portada (`.lejos`) llevan `content-visibility: auto`: no se colocan ni se pintan hasta que se acercan. Sin eso, el primer cálculo de la página tardaba 81 ms y Lighthouse daba 99. Como su altura es una estimación hasta entonces, antes de cualquier salto (llegar con #ancla, volver atrás o recargar, enlaces a secciones, atajos y paleta) se dibujan todas para caer en el sitio exacto. El fondo de la portada viene ya en gris, contrastado y desenfocado (`src/assets/fondo-portada.webp`, 3,5 KB), sin filtros CSS. |
| Páginas de proyecto | Cabecera a todo el ancho sobre tinta: número y nombre enormes en Anton y, al lado, su cifra principal dentro de un anillo con las demás cifras girando. Después, la demostración, las cifras, el índice, una cinta de papel con su stack y siete apartados con el número y el rótulo en Anton (el rótulo, fijo a la izquierda en el ordenador). Cada decisión es un bloque grande con su número en Anton y en rojo, y «Descartado», «Por qué» o «Coste» en rojo; los límites, un «!» en rojo; la consola, el $ en rojo; las tablas, en papel. Termina con la cinta roja, el siguiente proyecto a pantalla completa sobre tinta y el contacto. |
| Privacidad | Igual que una página de proyecto: cabecera sobre tinta con «PRIVACIDAD **Y COOKIES**» en Anton, cinta de papel con lo esencial y los apartados numerados en rojo (la cuenta la lleva CSS). |
| Titulares en varias líneas | Interlineado 1,18 en los titulares en Anton que pueden partirse (`.titular`, nombres de proyecto, apartados): la Ó de Anton sube 1,10 em sobre la línea base, así que con 1 o 1,12 la tilde de «TELEFÓNICO» o «CÓDIGO» tocaba la línea de arriba en el móvil. |
| Deep Prep | El vídeo es una interfaz negra, así que va montado en papel como una foto (76 % del escenario; 70 % en el móvil), con la versión y «datos de demostración» al pie y el botón de pausa en negro. Debajo del resumen, en pequeño, de quién es el arte de los campeones; en su página, el aviso completo de Riot Games al final. El vídeo nunca lleva pista de audio. |
| Lados de la pieza | Desde 75rem de ancho, la pieza va en tres columnas: el texto con su enlace, el anillo y sus tres cifras en Anton, quietas (en las pares, al revés). El anillo se ajusta al alto de la ventana para que el proyecto quepa entero en una pantalla. Por debajo, las cifras solo van en el anillo y en la página del proyecto. |
| Entrada a cada proyecto | «Ver el proyecto →» en Anton, blanco con la flecha roja: es lo principal de la pieza. El código y el resto, en monoespaciada. |
| Quién | En el ordenador, dos columnas: el texto, la ficha y las herramientas a la izquierda, y la trayectoria a la derecha. En el móvil, texto, trayectoria y herramientas. |
| Asistente | La pieza junta la llamada y su resultado: la agenda real del panel del restaurante (captura de su proyecto, con datos de demostración) inclinada detrás y la charla delante, abajo a la derecha. Al inclinarse con el ratón, la agenda se aleja y la llamada se acerca. En el móvil, la agenda sube para que asome su cabecera con las cifras del día. |
| Cryptonite | Igual que el asistente: la captura del combate, inclinada detrás, y delante, abajo a la derecha, su informe en papel (dos comprobaciones, la que falla en rojo, y el total), corto para que se vea el combate. En su página, el informe va entero en papel (seis comprobaciones y el hallazgo) junto a la captura, y en «Qué hace», una galería a dos columnas: las cuatro regiones y las cuatro estaciones a todo el ancho, dos combates, un ataque y una megaevolución. Encima de la galería, el tráiler con sus mandos: no arranca solo ni se descarga hasta pulsarlo. Sin logos ni tipografía de Pokémon, y la palabra solo en el texto. |
| Móvil | Por debajo de 40rem, el escenario de cada pieza mide el 125 % del ancho y sangra por los lados (lo recorta `.web`): la charla del asistente cabe dentro del anillo y el vídeo de Deep Prep se ve más grande. El correo se parte por la @. Revisado pantalla a pantalla a 390 px y sin desbordes a 320 px en todas las páginas. |
| 404 | Dos ojos rojos rasgados que brillan y parpadean, «AQUÍ NO HAY NADA.» en Anton y la ruta pedida. |
| Imagen para redes | `public/og.png`, desde `docs/og.html`: el nombre caído, tinta y 反魔法 en su anillo. |
| Favicon | Los dos ojos rojos (`public/favicon.svg`) y sus PNG de 48 y 180 px. |

## Comprobar antes de publicar

1. `npm run verify` sin errores y `npm run prueba:navegador` en verde.
2. Lighthouse en móvil: 100 en las cuatro notas en la portada y las páginas de proyecto.
3. Capturas a 1440 y 390 px de ancho: nada desborda y las cifras se leen.
4. Cada cifra de `src/data/perfil.ts` coincide con su repositorio y con el CV.
5. «Fuera del código» sin huecos `[pendiente]`.
