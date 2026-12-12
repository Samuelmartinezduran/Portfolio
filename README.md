# samuelmartinez.dev

Portfolio de Samuel Martínez Durán, desarrollador web. Web estática hecha con Astro que se presenta como una
colección de ropa en viñetas de manga: cada proyecto es una pieza con su demostración real y su etiqueta (las
cifras, de su repositorio), sobre negro lavado, plata y un solo rojo, con Null, la mascota, en el contacto y la 404.
Mantiene la paleta de comandos (Ctrl/Cmd+K) y tiene una página propia para Deep Prep y agenteval. Se publica en
Vercel desde la rama `main`. Reglas en `DESIGN.md`.

## Desarrollo

Requiere Node.js 22.12 o superior dentro de la 22, o la 24 (la que usa Vercel; ver `engines` en `package.json`).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run verify             # astro check + astro build
npm run preview            # sirve dist/ después de compilar
npm run prueba:navegador   # 71 pruebas en Edge o Chrome (ver «Pruebas»)
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Textos, proyectos, experiencia y cifras | `src/data/perfil.ts` (sale del CV; si cambia uno, cambiar el otro) |
| La portada, con su JavaScript (paleta y atajos) | `src/pages/index.astro` |
| Páginas de proyecto y su contenido | `src/pages/proyectos/[id].astro` y `src/data/paginas.ts` (sale de los repositorios) |
| Cabecera, demostración, etiqueta y cifras de un proyecto (portada y su página) | `src/components/proyecto/` |
| Barra de arriba y cierre con el contacto, Null y el pie | `src/components/Ventana.astro` y `src/components/Contacto.astro` |
| Metadatos, Open Graph, datos estructurados y Vercel Web Analytics | `src/components/Cabeza.astro` (los nodos de cada proyecto, en `src/lib/esquema.ts`) |
| Aviso de cookies y carga de GA4 | `src/components/Consentimiento.astro` |
| ID de GA4 y cuándo se carga cada analítica | `src/lib/analitica.ts` |
| Documento HTML común | `src/layouts/Pagina.astro` |
| Privacidad y cookies | `src/pages/privacidad.astro` |
| Página de error | `src/pages/404.astro` |
| Pruebas de navegador | `pruebas/navegador.mjs` |
| Fuentes, colores y piezas comunes | `src/styles/global.css` (reglas en `DESIGN.md`) |
| `llms.txt` y `sitemap.xml` | `src/pages/llms.txt.ts` y `src/pages/sitemap.xml.ts`, generados con los mismos datos |
| Vídeo de Deep Prep y capturas | `public/proyectos/` (MP4 y WebP; el vídeo de la 2.1 se monta con capturas de su interfaz de Qt, ver ADR; el mismo montaje es `docs/img/demo.gif` de deep-prep) |
| CV en PDF | `public/cv/CV_Samuel_Martinez_Duran.pdf`, copia del de `Documents/CV` (el original es `cv.html`, con su README) |
| Imagen para redes | `public/og.png` (1200 × 630, estilo «Colección»), hecha con `docs/og.html` |
| Null, la mascota: imágenes, bocetos y cómo se generaron | `src/assets/null/` y `docs/mascota/README.md` |
| Gótica y kanji recortados, con su licencia OFL | `src/assets/fuentes/` |
| Redirecciones de las páginas antiguas y caché | `vercel.json` |

Las fuentes se sirven desde la propia web: Inter y Geist Mono vienen de Fontsource; Grenze Gotisch y Shippori Mincho,
recortadas a los caracteres que se usan, de Google Fonts (si se añade un carácter en gótica o un kanji, hay que
volver a recortarlas: ver el ADR «Dirección Colección»).

## Publicar

Vercel compila cada push. `main` va a producción en samuelmartinez.dev; cualquier otra rama genera una
vista previa. En el proyecto de Vercel el preset debe ser **Astro** (lo fija `vercel.json`). Ya no hacen
falta las variables `RESEND_API_KEY`, `CONTACT_EMAIL` ni `VITE_GA_MEASUREMENT_ID`: se pueden borrar.

## Analítica

- **Vercel Web Analytics** cuenta visitas sin cookies. Está activado en el proyecto de Vercel (comprobado el
  08/11/2026: el script se sirve desde una ruta propia del despliegue). Los datos se ven en el panel de
  Vercel → Analytics, separados por entorno. En local no se carga.
- **Google Analytics 4** solo se carga en producción y después de que la persona acepte el aviso de cookies.
  El ID (`G-2Z99X3GDBT`, propiedad «samuelmartinez.dev» de la cuenta personal de Google) está en
  `GA_ID_PRODUCCION` de `src/lib/analitica.ts`. En la propiedad, la conservación de eventos y de usuario está
  en 2 meses y las señales de Google desactivadas, que es lo que dice `/privacidad/`: si se cambia algo de
  eso, o lo que se mide, actualiza `/privacidad/` y sube `VERSION_CONSENTIMIENTO`.

## Pruebas

`npm run prueba:navegador` compila una copia con un ID de GA4 falso, la sirve en local (con la 404 de Astro, como
Vercel) y la recorre con el navegador del sistema (Edge en Windows, Chrome en macOS; otro con `NAVEGADOR=/ruta`).

- **Portada:** el aviso de cookies, que GA4 no se carga sin aceptar, la paleta, los atajos, el vídeo y sus fases, la
  llamada del asistente, las barras de agenteval, el nombre en gótica, las etiquetas con su sello y «Fuera de
  colección».
- **Todas las páginas** (portada, proyectos, privacidad y 404), a 1440 y 390 px: código HTTP, idioma, un h1,
  título y descripción, canónica o `noindex`, JSON-LD legible, «Saltar al contenido», anclas y enlaces internos con
  destino y que nada desborde en el móvil; el sitemap y `robots.txt`; la 404 con la ruta pedida y el botón de
  cookies de `/privacidad/`.
- **Teclado y movimiento reducido:** el primer Tab enseña «Saltar al contenido»; con `prefers-reduced-motion` la
  llamada sale entera, las barras ya están llenas y el vídeo no arranca solo.
- **Cifras:** las pruebas de Deep Prep dicen lo mismo en su etiqueta, `llms.txt` y su página.
- Que no haya errores en la consola ni recursos rotos.

Pasarlas antes de publicar cambios en los scripts o en las cifras.

## Revisiones

- `docs/REVISION-2026-11-08.md`: coherencia, SEO, GEO, accesibilidad y analítica, con Lighthouse antes y después.
- `docs/AUDITORIA-2026-11-13.md`: GA4, Search Console, Vercel Web Analytics y Lighthouse sobre producción, cinco días después de publicar.
- `docs/REPASO-2026-12.md`: repaso de diciembre (contenido al día, rendimiento, accesibilidad, SEO y GEO, pruebas y dependencias).

## Decisiones

Las no triviales están en `ADR.md`.
