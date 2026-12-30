# samuelmartinez.dev

Portfolio de Samuel Martínez Durán, desarrollador web. Web estática hecha con Astro, en negro con tinta salpicada:
el nombre en letras enormes que caen y se amontonan, el kanji 反魔法 («antimagia») dentro de un texto que gira, un
contador con todas las pruebas y tres proyectos destacados en el centro con sus cifras girando alrededor. Sin cajas ni bordes y
con un solo rojo.
Mantiene la paleta de comandos (Ctrl/Cmd+K) y tiene una página propia para Deep Prep, Cryptonite, el
asistente de reservas, agenteval y Latrisco. Se publica en
Vercel desde la rama `main`. Reglas en `DESIGN.md`.

## Desarrollo

Requiere Node.js 22.12 o superior dentro de la 22, o la 24 (la que usa Vercel; ver `engines` en `package.json`).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run verify             # astro check + astro build
npm run preview            # sirve dist/ después de compilar
npm run prueba:navegador   # 115 pruebas en Edge o Chrome (ver «Pruebas»)
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Textos, proyectos, experiencia y cifras | `src/data/perfil.ts` (sale del CV; si cambia uno, cambiar el otro) |
| La portada, con su JavaScript (paleta y atajos) | `src/pages/index.astro` |
| Piezas que caen sobre el nombre y se lanzan (`matter-js`) | `src/lib/fisica/` (`carga.ts` decide cuándo; `fisica.ts`, el mundo; `formas.ts`, el dibujo) |
| Páginas de proyecto y su contenido | `src/pages/proyectos/[id].astro` y `src/data/paginas.ts` (sale de los repositorios) |
| Cabecera, demostración, etiqueta y cifras de un proyecto (portada y su página) | `src/components/proyecto/` |
| Barra de arriba y cierre con el contacto y el pie | `src/components/Ventana.astro` y `src/components/Contacto.astro` |
| Metadatos, Open Graph, datos estructurados y Vercel Web Analytics | `src/components/Cabeza.astro` (los nodos de cada proyecto, en `src/lib/esquema.ts`) |
| Cuándo se carga Vercel Web Analytics y la marca de tráfico interno | `src/lib/analitica.ts` |
| Documento HTML común | `src/layouts/Pagina.astro` |
| Privacidad y cookies | `src/pages/privacidad.astro` |
| Página de error | `src/pages/404.astro` |
| Pruebas de navegador | `pruebas/navegador.mjs` |
| Fuentes, colores y piezas comunes | `src/styles/global.css` (reglas en `DESIGN.md`) |
| `llms.txt` y `sitemap.xml` | `src/pages/llms.txt.ts` y `src/pages/sitemap.xml.ts`, generados con los mismos datos |
| Vídeo de Deep Prep y capturas | `public/proyectos/` (MP4 y WebP; las capturas salen de `docs/img` de deep-prep y el vídeo es el tráiler de la 3.0 sin pista de audio, ver el ADR «Deep Prep 3.0») |
| CV en PDF | `public/cv/CV_Samuel_Martinez_Duran.pdf`, copia del de `Documents/CV` (el original es `cv.html`, con su README) |
| Imagen para redes | `public/og.png` (1200 × 630), hecha con `docs/og.html` |
| Anillo de texto que gira (portada y piezas) | `src/components/Anillo.astro` |
| Texturas de tinta (generadas con Nano Banana 3) | `src/assets/tinta/` |
| «Fuera del código» (música, serie y teclado) | `fueraDelCodigo` en `src/data/perfil.ts` |
| Lo que suena en Spotify (la tarjeta «Suena ahora») | `api/sonando.js` (función de Vercel) y `herramientas/spotify-token.mjs` |
| Logo de Spotify (oficial, sin tocar: `Full_Logo_Black_RGB.svg` del paquete de sus pautas de diseño) | `src/assets/marcas/spotify-logo-negro.svg` |
| Agenda real del asistente (captura de su panel, datos de demostración; sale de `video/public/shots/after-agenda.png` de su proyecto en el Mac) | `src/assets/asistente/agenda.png` |
| Página del asistente (contenido de su README, TASKS.md y ADR.md; la agenda en `public/proyectos/asistente-agenda*.webp`, 1440 y 800 px) | `"asistente-reservas"` en `src/data/paginas.ts` |
| Anton y el kanji recortados, con su licencia OFL | `src/assets/fuentes/` |
| Redirecciones de las páginas antiguas y caché | `vercel.json` |

Las fuentes se sirven desde la propia web: Inter y Geist Mono vienen de Fontsource; Anton y Shippori Mincho,
recortadas a los caracteres que se usan, de Google Fonts (si se añade un carácter raro en Anton o un kanji, hay
que volver a recortarlas: ver el ADR «Dirección Antimagia»).

## Publicar

Vercel compila cada push. `main` va a producción en samuelmartinez.dev; cualquier otra rama genera una
vista previa. En el proyecto de Vercel el preset debe ser **Astro** (lo fija `vercel.json`). Ya no hacen
falta las variables `RESEND_API_KEY`, `CONTACT_EMAIL` ni `VITE_GA_MEASUREMENT_ID`: se pueden borrar.

## Analítica

- **Vercel Web Analytics** cuenta visitas sin cookies. Está activado en el proyecto de Vercel (comprobado el
  08/11/2026: el script se sirve desde una ruta propia del despliegue). Los datos se ven en el panel de
  Vercel → Analytics, separados por entorno. En local no se carga.
- **Sin Google Analytics desde el 17/12/2026** (ADR «Sin GA4: solo Vercel Web Analytics»): no hay cookies ni aviso.
  Pendiente: medir los clics en el correo y las descargas del CV sin cookies (por ejemplo, con Umami Cloud). Si se
  añade algo que mida, actualiza `/privacidad/`.

## Spotify en directo

La tarjeta «Suena ahora» de «Fuera del código» enseña lo que suena en el Spotify de Samuel o, si no suena nada,
lo último que sonó (en pausa, la canción pausada), con «Escuchar en Spotify», y cambia sola en unos 3 s al saltar,
pausar o reanudar una canción: mientras está a la vista y la pestaña abierta, la portada pide `/api/sonando` justo
cuando caduca su respuesta en la CDN (cada 3 s; lo sabe por la cabecera `Age`) y al volver a la pestaña o a la
ventana. Si nadie toca la página en 10 min, pregunta cada 30 s (y al acabar la canción) hasta el siguiente gesto. No
pregunta con la tarjeta fuera de la vista ni con la pestaña en segundo plano. `/api/sonando` es una función de
Vercel (`api/sonando.js`) que pregunta a Spotify con tres variables de entorno del proyecto de Vercel:
`SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` y `SPOTIFY_REFRESH_TOKEN`. Sin ellas, o en local, la tarjeta dice
«En silencio»; si Spotify falla, «No disponible».

Para conectarlo (una sola vez):

1. En el panel de desarrolladores de Spotify, crea una app con la API web y esta URI de redirección exacta:
   `http://127.0.0.1:8888/callback`.
2. Copia `.env.example` como `.env` (está en `.gitignore`) y rellena `SPOTIFY_CLIENT_ID` y
   `SPOTIFY_CLIENT_SECRET`. En el archivo, nunca en la consola: PowerShell guarda en su historial lo que escribes.
3. `npm run spotify:token`: se abre Spotify para autorizar la app (solo lectura de lo que suena y de lo último que
   sonó), el token de refresco se guarda en `.env` sin salir en pantalla y se comprueba que la API responde. Si
   falla, dice la causa probable.
4. En Vercel → Settings → Environment Variables → Import .env, sube `.env` para Production y Preview, y vuelve a
   desplegar.

La app es «samuelmartinez.dev» (nivel Personal), creada el 13/12/2026 en el panel de desarrolladores de Spotify.
**El token de refresco caduca a los 180 días** (lo dice la ficha de la app): el primero, hacia el 11/06/2027. Cuando
caduque, la tarjeta dirá «No disponible» y los registros de Vercel, que el token no es válido; se renueva repitiendo
los pasos 3 y 4.

### Reglas de Spotify que sigue

Resumen propio de sus pautas para apps de nivel Personal
([Build with Agents](https://developer.spotify.com/personal/documentation/web-api/tutorials/building-with-ai)):

- Solo endpoints de la [especificación Personal](https://developer.spotify.com/reference/web-api/open-api-schema-personal.yaml):
  `/me/player/currently-playing` y `/me/player/recently-played`, con los permisos justos
  (`user-read-currently-playing`, `user-read-recently-played`).
- La app es para uso personal: la usan su dueño y como mucho 5 cuentas de «User Management». El dueño necesita
  Premium o todo da 403.
- Flujo Authorization Code con el secreto en el servidor (Vercel); el secreto nunca llega al navegador ni al chat.
- Caché en la CDN de Vercel de 3 s (`FRESCO` en la función), sin servir respuestas viejas: Spotify recibe como mucho
  una consulta cada 3 s por región de Vercel, y solo mientras alguien tiene la tarjeta a la vista (despacio, cada
  30 s, si nadie toca la página en 10 min), la vea quien la vea. En pausa no hace falta una segunda consulta, y el
  token de acceso se reutiliza durante su hora de vida. La cuota de las apps Personal no se publica: si alguna vez
  llega un `QUOTA_EXCEEDED`, sube `FRESCO` en `api/sonando.js` y en `src/pages/index.astro`. Un 429 se guarda lo que diga `Retry-After` y, si es
  `QUOTA_EXCEEDED`, no se reintenta hasta entonces. Ante 401, 403 o 429 deja de llamar a Spotify, la tarjeta
  dice «No disponible» y los registros de Vercel explican la causa probable.
- Lo que viene de Spotify va con su logo completo oficial (en negro sobre el papel, a 88 × 24 px: más de los 70 px
  de mínimo, con el icono por encima de 21 px y medio icono libre alrededor; el archivo no se modifica) y enlazado
  a Spotify; el título se puede cortar, pero se lee entero al pasar el ratón. Nada de Spotify se usa para entrenar
  modelos.

## Pruebas

`npm run prueba:navegador` compila una copia como la de producción, la sirve en local (con la 404 de Astro, como
Vercel) y la recorre con el navegador del sistema (Edge en Windows, Chrome en macOS; otro con `NAVEGADOR=/ruta`).

- **Portada:** que no haya aviso de cookies ni se pida nada a Google, la paleta, los atajos, el vídeo y sus fases, la
  charla del asistente con la agenda real detrás, el contador (que cuadre con su desglose), los anillos, que cada
  pieza se acerque e incline con el ratón y «Otros proyectos»; en las páginas de proyecto, las fases del vídeo de
  Deep Prep, que no lleve sonido y que esté el aviso de Riot Games, y las barras de agenteval, y en la del asistente, que no prometa un repositorio público.
- **Saltos:** llegar con `#ancla` desde otra página o pulsar un enlace a una sección cae en su sitio, aunque las
  secciones de abajo aún no se hayan dibujado.
- **Spotify:** la tarjeta «Suena ahora» con una canción simulada (título entero, «Escuchar en Spotify» y su logo) y
  que cambie sola en unos 3 s al saltar la canción y al pausarla, y `api/sonando.js` contra Spotify simulado:
  sonando, en pausa, pódcast, nada, 401, 403, 429 por ritmo y por cuota, caído, sin configurar y el token reutilizado
  (y renovado si Spotify lo anula).
- **Todas las páginas** (portada, los cinco proyectos con página, privacidad y 404), a 1440 y 390 px: código HTTP, idioma, un h1,
  título y descripción, canónica o `noindex`, JSON-LD legible, «Saltar al contenido», anclas y enlaces internos con
  destino y que nada desborde en el móvil; el sitemap y `robots.txt`; la 404 con la ruta pedida y que `/privacidad/`
  no hable de Google Analytics. Al final, que no quede ninguna cookie y que la CSP no haya bloqueado nada.
- **Teclado y movimiento reducido:** el primer Tab enseña «Saltar al contenido»; con `prefers-reduced-motion` la
  charla sale entera, las barras ya están llenas, el vídeo no arranca solo y nada se inclina con el ratón.
- **Cifras:** las pruebas de Deep Prep dicen lo mismo en el contador, `llms.txt` y su página.
- Que no haya errores en la consola ni recursos rotos.

Pasarlas antes de publicar cambios en los scripts o en las cifras.

## Revisiones

- `docs/REVISION-2026-11-08.md`: coherencia, SEO, GEO, accesibilidad y analítica, con Lighthouse antes y después.
- `docs/AUDITORIA-2026-11-13.md`: GA4, Search Console, Vercel Web Analytics y Lighthouse sobre producción, cinco días después de publicar.
- `docs/REPASO-2026-12.md`: repaso de diciembre (contenido al día, rendimiento, accesibilidad, SEO y GEO, pruebas y dependencias).
- `docs/AUDITORIA-ANALITICA-2026-12-17.md`: GA4 frente a Vercel en los últimos 28-30 días; de ahí sale quitar GA4.

## Decisiones

Las no triviales están en `ADR.md`.
