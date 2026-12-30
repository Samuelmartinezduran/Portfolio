## Dominio canónico de producción
- **Decision:** Usar `https://samuelmartinez.dev` como origen de canónicas, sitemap, robots, datos estructurados y enlaces públicos.
- **Reason:** Consolidar la indexación y las señales de autoridad en el dominio propio en lugar del subdominio de Vercel.
- **Source:** User instruction

## Enfoque SEO local
- **Decision:** Priorizar pymes de servicios de Vigo y Galicia con desarrollo web y SEO local como oferta principal.
- **Reason:** Es el mercado, cliente ideal y servicio de captación definidos para la web.
- **Source:** User instruction

## Arquitectura de páginas locales
- **Decision:** Añadir páginas indexables de desarrollo web y SEO local en Vigo, conectadas con los servicios existentes.
- **Reason:** Cubren intenciones comerciales locales distintas sin convertir las páginas nacionales en duplicados geográficos.
- **Source:** User instruction

## Mensaje principal del portfolio
- **Decision:** Presentar desarrollo web y SEO local para negocios de Vigo como oferta principal, y explicar los proyectos mediante usos concretos y lenguaje sencillo.
- **Reason:** El usuario pidió mejorar el atractivo de los textos y aprobó esta propuesta tras revisarla.
- **Source:** User instruction

## Presentación de los proyectos
- **Decision:** Identificar los cinco trabajos publicados como proyectos propios o demostraciones y mostrar el estado de cada uno.
- **Reason:** El usuario confirmó que aún no hay clientes; las fichas deben explicar qué se puede comprobar sin atribuir encargos ni resultados.
- **Source:** User instruction

## Dirección visual del portfolio
- **Decision:** Conservar la paleta oscura e Inter, y simplificar botones y tarjetas retirando degradados, brillos, inclinación y movimiento magnético decorativo.
- **Reason:** Dar prioridad a las capturas y al contenido propio para reducir la apariencia de plantilla.
- **Source:** User instruction


## Reforma editorial de estudio creativo
- **Decision:** Rediseñar la home y las seis páginas de servicios y locales con composiciones asimétricas, numeración, marcos y capturas reales, conservando Inter y la paleta existente.
- **Reason:** El usuario pidió reducir huecos y aportar personalidad, y eligió una estética de estudio creativo para toda la web. Esta decisión sustituye la dirección visual anterior en lo relativo a composición y movimiento decorativo.
- **Source:** User instruction

## Movimiento visible y equilibrado
- **Decision:** Usar Motion y CSS existentes para entradas escalonadas, filtros, interacciones, motivo animado y parallax limitado en escritorio; mantener HTML inicial visible y una versión estática con movimiento reducido.
- **Reason:** Aportar animación reconocible sin bloquear la lectura, la navegación ni la carga inicial, siguiendo el plan aprobado.
- **Source:** User instruction

## Distribución de proyectos publicados
- **Decision:** Destacar Bubble Tea y presentar la tienda como segundo bloque ancho en el filtro Todos; mostrar la demo sin vídeo en una ficha compacta.
- **Reason:** Las cinco fichas requieren una distribución sin una columna vacía antes de la demostración pendiente, conservando su información y enlaces.
- **Source:** Agent assumption

## Portfolio para buscar empleo
- **Decision:** La web deja de presentar servicios de desarrollo web y SEO local para negocios de Vigo y pasa a ser un portfolio para buscar empleo de desarrollador desde enero de 2027. Contenido: Deep Prep, el asistente telefónico de reservas y agenteval como proyectos principales; el resto en una lista; experiencia, formación, habilidades y contacto, todo tomado del CV. Sustituye a «Enfoque SEO local», «Arquitectura de páginas locales», «Mensaje principal del portfolio», «Presentación de los proyectos» y «Distribución de proyectos publicados».
- **Reason:** El usuario busca trabajo en enero de 2027, al acabar sus prácticas, y la oferta de servicios se solapaba con Veldria, que no debe aparecer.
- **Source:** User instruction (08/11/2026)

## Astro en lugar de Vite con prerender propio
- **Decision:** La web pasa de React 19 + Vite con un prerender propio (`scripts/prerender.mjs`, cinco entradas HTML) a Astro 7 en modo estático, sin React ni JavaScript en el navegador. Se eliminan Tailwind, Motion, lucide-react, Express y Resend.
- **Reason:** El usuario pidió cambiar de framework. Astro genera el HTML de cada página sin pasos manuales (antes, añadir una ruta exigía tocar tres sitios y olvidar uno daba 404 sin error) y es lo que ya usa en sus otros proyectos.
- **Source:** User instruction (cambiar el framework); Agent assumption (Astro)

## Sin formulario de contacto
- **Decision:** El contacto es un enlace de correo, LinkedIn, GitHub y el CV en PDF. Se eliminan `api/contact.ts` y el servidor Express con Resend.
- **Reason:** Quien selecciona personal escribe por correo o LinkedIn; el formulario añadía una función en servidor y una clave de API que mantener.
- **Source:** Agent assumption

## Sin Google Analytics
- **Decision:** Se elimina la carga de GA4.
- **Reason:** En producción no tenía ID configurado (`VITE_GA_MEASUREMENT_ID` vacío), así que no medía nada. Si hace falta medir, añadirlo de nuevo con una variable `PUBLIC_` de Astro.
- **Source:** Agent assumption

## Sin foto
- **Decision:** No hay retrato en la página, en el favicon ni en los datos estructurados. El favicon es una «S» en grafito con una línea naranja.
- **Reason:** El usuario pidió retirar su foto, al menos por ahora.
- **Source:** User instruction (08/11/2026)

## Reglas visuales de Veldria con acento naranja
- **Decision:** Se aplica el sistema de Veldria (Inter y Geist Mono, grafito y blanco, retícula de 8 px, líneas finas, esquinas de 0 a 4 px, sin degradados ni sombras) con el naranja `#FF5F1F` como único acento y una variante tinta `#C2410C` para texto y botones sobre blanco. Sustituye a «Dirección visual del portfolio», «Reforma editorial de estudio creativo» y «Movimiento visible y equilibrado». Detalle en `DESIGN.md`.
- **Reason:** El usuario eligió las reglas de Veldria y conservar su naranja para que la web sea suya y no parezca de Veldria.
- **Source:** User instruction (08/11/2026)

## Redirecciones de las páginas de servicios
- **Decision:** `/servicios/*`, `/desarrollo-web-vigo/` y `/seo-local-vigo/` redirigen de forma permanente a la portada (`vercel.json`; Vercel responde 308, que Google trata como un 301). El patrón de `/servicios` es `/servicios/(.*)`: el primero, `/servicios/:ruta*`, no casaba con las URL con barra final y daba 404 (corregido el 08/11/2026 al publicar).
- **Reason:** Estaban indexadas; una redirección conserva las visitas y evita 404 mientras Google las retira.
- **Source:** Agent assumption

## CV en la web
- **Decision:** La web enlaza el CV en PDF (`public/cv/`), que incluye el teléfono.
- **Reason:** Es lo primero que pide quien selecciona. El teléfono no aparece en la página, solo en el PDF.
- **Source:** Agent assumption, confirmada por el usuario el 13/11/2026 («sí, puede llevar mi teléfono el CV»)

## Tres propuestas de diseño en /opciones/ (temporal)
- **Decision:** Se añaden tres propuestas completas con los mismos datos: A «Proyectos vivos» (vídeo de Deep Prep, llamada del asistente que se escribe sola, evaluación de agenteval que se ejecuta), B «Editorial» (nombre enorme e índice de proyectos con vista previa que sigue al cursor) y C «Terminal» (terminal con las salidas reales de las pruebas, paleta de comandos con Ctrl/Cmd+K, proyectos como archivos). Comparten `src/components/Cabeza.astro` y el layout `src/layouts/Lienzo.astro`, llevan `noindex` y no están en el sitemap. La portada actual sigue en `/` hasta que el usuario elija; entonces la elegida pasa a `/` y se borran las demás y `Lienzo.astro`.
- **Reason:** El usuario vio la primera versión «extremadamente sosa» y pidió desarrollar las tres direcciones propuestas para compararlas.
- **Source:** User instruction (08/11/2026)
- **Nota:** Las tres usan algo de JavaScript (animaciones, vista previa, paleta). Sin JavaScript o con movimiento reducido se ve todo el contenido de golpe.

## Dirección Terminal (sustituida por «Dirección Colección»)
- **Decision:** La portada es la propuesta C («Terminal»): terminal que teclea las pruebas reales de Deep Prep, el asistente y agenteval; paleta de comandos con Ctrl/Cmd+K y atajos; proyectos como `README.md` en pestañas, trayectoria como `git log` y habilidades como `.json`. El contacto toma de la propuesta B el «Escríbeme→» enorme. Se borran las propuestas A y B, `src/layouts/Base.astro` y `src/pages/opciones/`; queda `src/layouts/Pagina.astro`. Sustituye a «Tres propuestas de diseño en /opciones/ (temporal)» y matiza «Reglas visuales de Veldria con acento naranja» (ahora en oscuro, con colores de sintaxis) y «Astro en lugar de Vite…» (la página lleva un script propio para la terminal, la paleta y los atajos).
- **Reason:** Al usuario le gusta cómo impacta y el estilo de la C, ve la A muy básica y de la B le encanta el «Escríbeme».
- **Source:** User instruction (08/11/2026)

## Sin mensaje de búsqueda de empleo en el cierre
- **Decision:** El contacto no dice «Busco un puesto de desarrollador desde enero de 2027»; la disponibilidad queda como dato en la barra de estado («disponible · enero 2027»).
- **Reason:** Al usuario le sonaba desesperado.
- **Source:** User instruction (08/11/2026)

## Vídeo de Deep Prep en lugar de captura
- **Decision:** El archivo de Deep Prep muestra la grabación de la app (`public/proyectos/deep-prep-demo.mp4`, 0,7 MB, convertida desde `docs/img/demo.gif` de deep-prep, de 3,5 MB) en bucle, sin sonido y con póster.
- **Reason:** Enseña el producto funcionando: selección de campeón, partida y revisión.
- **Source:** Agent assumption


## Revisión de coherencia, SEO y GEO
- **Decision:** Se revisan contenido, accesibilidad, SEO técnico y visibilidad en buscadores de IA; el detalle y las puntuaciones están en `docs/REVISION-2026-11-08.md`. Cambios de contenido: un archivo `sobre-mi.md` con un párrafo de 145 palabras que se entiende solo (para buscadores y asistentes de IA) y una ficha; un archivo `otros.md` que explica en texto los cuatro proyectos que antes solo eran nombres en la terminal; la salida de agenteval es la real de su suite de ejemplo con el juez heurístico (3/3 casos) y la barra de estado dice «3/3 casos» en lugar de «score 87», que era otra ejecución (juez LLM, la que se ve en la captura del dashboard); la latencia de 169 ms indica que se midió en local; todas las órdenes de la terminal usan `cd ~/<proyecto> &&`. SEO: título de 49 caracteres y descripción de 149, `og:site_name`, `og:image:alt`, iconos PNG, precarga de las dos fuentes visibles, `lastmod` en el sitemap, datos estructurados `ProfilePage`, `Person` (con `worksFor`, `alumniOf`, `knowsLanguage`), `SoftwareSourceCode` y `VideoObject`, y `llms.txt` con las cifras y su procedencia.
- **Reason:** El usuario pidió una revisión completa de coherencia y optimizar SEO y GEO.
- **Source:** User instruction (08/11/2026); Agent assumption (cambios concretos)

## Accesibilidad y estabilidad de la portada
- **Decision:** Contenido dentro de `<main>` y enlace para saltar a él; las pestañas son una `<nav>` de enlaces con `aria-current` (antes eran enlaces con `role="listitem"`, que les quitaba el papel de enlace); la paleta es un combobox con `aria-activedescendant`; los atajos de una tecla se pueden desactivar desde la paleta (WCAG 2.1.4); el cursor deja de parpadear a los 8 s (WCAG 2.2.2); el vídeo se carga al llegar, se pausa con un botón y no arranca solo con movimiento reducido; el gris de comentarios y rutas pasa de `#6B7280` (3,9:1) a `#858C99` (5,5:1). La terminal reserva desde el principio el sitio de lo que va a escribir (la orden completa invisible bajo la que se teclea y `visibility: hidden` en lo pendiente), lo que deja el CLS en 0 (antes 0,205 en móvil), y teclea más rápido (unos 9 s en total).
- **Reason:** Lighthouse marcaba contraste, roles ARIA y CLS; el resto son criterios WCAG que la animación y los atajos tocaban.
- **Source:** Agent assumption

## Analítica: Vercel Web Analytics y GA4 con consentimiento
- **Decision:** Dos capas. Vercel Web Analytics (paquete `@vercel/analytics`, componente de Astro) cuenta visitas sin cookies en cualquier compilación hecha en Vercel; en local no se carga porque su script daría 404. GA4 se carga solo en producción, solo con un ID en `src/lib/analitica.ts` y solo después de aceptar en el aviso de cookies (`src/components/Consentimiento.astro`): «Aceptar» y «Rechazar» pesan lo mismo, la elección dura 12 meses o hasta que cambie `VERSION_CONSENTIMIENTO`, se puede cambiar desde el pie o la paleta, y al retirarla se borran las cookies `_ga` y se recarga sin GA4. GA4 se configura con modo de consentimiento (solo `analytics_storage` concedido), sin señales de Google ni personalización de anuncios. Eventos propios: `contacto`, `abrir_paleta`, `comando` y `saltar_animacion`; las descargas del CV y los enlaces externos los recoge la medición mejorada de GA4. La página `/privacidad/` lo explica y solo habla de GA4 cuando hay ID. Sustituye a «Sin Google Analytics».
- **Reason:** El usuario pidió instalar GA4 y ver Vercel Analytics. En España las cookies de analítica necesitan consentimiento previo (art. 22.2 LSSI y guía de cookies de la AEPD); Vercel Web Analytics no usa cookies ni identifica a nadie, así que mide a todo el mundo y GA4 añade el detalle de quien acepta. En el plan Hobby, Vercel Web Analytics da 50 000 eventos al mes y no permite eventos propios, por eso los eventos van a GA4.
- **Source:** User instruction (GA4 y Vercel Analytics); Agent assumption (consentimiento, configuración y eventos)
- **Hecho el 08/11/2026:** no había ninguna propiedad (la variable de la web anterior estaba vacía), así que se creó con la cuenta personal de Google de Samuel: cuenta «Samuel Martínez Durán» (415446093), propiedad «samuelmartinez.dev» (563249651), zona horaria de España y euros, flujo web `G-2Z99X3GDBT` con medición mejorada. Términos aceptados para España (Google Ireland Limited, con los términos de tratamiento de datos del RGPD). Sin compartir datos con Google (las cuatro opciones desactivadas), señales de Google desactivadas y conservación de 2 meses tanto de eventos como de usuario, que es lo que dice `/privacidad/`. Web Analytics ya estaba activado en Vercel.

## Pruebas de navegador
- **Decision:** `npm run prueba:navegador` (`pruebas/navegador.mjs`, con `puppeteer-core` y el Edge o Chrome del sistema) compila una copia de producción con un ID de GA4 falso (`GA_ID_PRUEBA`), la sirve en local y comprueba 24 comportamientos: el aviso de cookies y que GA4 no se carga sin aceptar, retirar el consentimiento, la paleta, los atajos y su desactivación, el vídeo, el final de la terminal y que no haya errores en la consola.
- **Reason:** El aviso de cookies y la paleta tienen lógica que no se ve en una captura; si se rompe, debe saberse antes de publicar.
- **Source:** Agent assumption

## Cabeceras de seguridad y CV sin indexar
- **Decision:** `vercel.json` añade `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy` a todo, y `X-Robots-Tag: noindex` al CV en PDF (que lleva el teléfono). HSTS ya lo pone Vercel. No se añade Content-Security-Policy por ahora: GA4 y Vercel Analytics necesitan fuentes externas y una política mal ajustada rompería la analítica sin avisar.
- **Reason:** Cabeceras básicas que faltaban, y evitar que el teléfono del CV aparezca en los resultados de búsqueda.
- **Source:** Agent assumption

## Sin fecha de disponibilidad en la web
- **Decision:** Se quita «disponible · enero 2027» de la barra de estado, la fila «disponible» de la ficha, la última frase de «Sobre mí» («puede incorporarse a un equipo en enero de 2027») y la frase equivalente de `llms.txt`, junto con el campo `persona.disponible` y los estilos `.estado__der`, que se quedaron sin uso. Sustituye a «la disponibilidad va solo como dato».
- **Reason:** El usuario pidió que la web no diga abiertamente que busca trabajo. Al lado de «Desarrollador web en Asomados», una fecha de incorporación lo anuncia ante cualquiera, también ante la empresa actual.
- **Source:** User instruction

## Sin «lo enseño en una entrevista»
- **Decision:** El comentario de los proyectos sin enlace público pasa de «// repositorio privado: lo enseño en una entrevista» a «// repositorio privado: lo enseño en una llamada».
- **Reason:** El usuario probablemente se queda en Asomados y no quiere ninguna referencia a buscar trabajo. Hablar de entrevistas lo anunciaba igual que la fecha de disponibilidad. «En una llamada» sirve a cualquiera, también a clientes de fuera de Vigo; «en privado» repetía «privado».
- **Source:** User instruction (cambiar la frase); Agent assumption («en una llamada»)

## Caché
- **Decision:** Dos capas, sin service worker. En el navegador, `vercel.json` da `public, max-age=31536000, immutable` a `/_astro/*` (CSS y fuentes, con hash en el nombre) y `public, max-age=86400, stale-while-revalidate=604800` a `/proyectos/*` (vídeo y capturas, sin hash). Lo demás (HTML, `og.png`, favicon, CV, `llms.txt`, sitemap) se queda con lo que pone Vercel, `public, max-age=0, must-revalidate`: el navegador pregunta en cada visita con el ETag y, si nada ha cambiado, recibe un 304 vacío. En el CDN, Vercel guarda una copia de todo en cada nodo y la vacía en cada despliegue, así que un cambio se ve en segundos (unos 15 al cambiar la frase de la entrevista). Comprobado en producción el 10/11/2026: HTML con Brotli, `X-Vercel-Cache: HIT` en la portada, 304 al revalidar y 206 al pedir el vídeo por trozos. El script de Vercel Analytics lleva 31 días, que pone Vercel.
- **Reason:** Lo que tiene hash puede guardarse un año porque un cambio genera otro nombre y el HTML ya pide el nuevo. El HTML no puede llevar hash (su dirección es fija), así que se revalida siempre para que un despliegue se vea al momento. Los archivos de `/proyectos/` se pesan más que el HTML y casi nunca cambian: un día de caché ahorra descargarlos en cada visita y `stale-while-revalidate` los actualiza en segundo plano. Consecuencia: **al sustituir un archivo de `public/proyectos/`, hay que cambiarle el nombre**, porque con el mismo nombre quien ya entró puede ver el viejo hasta un día, y una visita más si vuelve en la semana siguiente.
- **Source:** Agent assumption. Las dos reglas vienen de la web anterior en Vite (commit 19cb69f, 18/09/2026, con `/assets/*` y todas las imágenes) y se adaptaron a las rutas de Astro al rehacerla (e3cea86, 08/11/2026). Las imágenes de fuera de `/proyectos/`, como `og.png` y el favicon, dejaron de tener un día de caché.

## Sin el grupo «IA» en las habilidades
- **Decision:** Se quita de `habilidades.json` (y, con ello, de `llms.txt`) la línea «IA: API de Anthropic y de OpenAI, function calling, MCP, Ollama, Retell». Las demás habilidades, los proyectos y `knowsAbout` de los datos estructurados se quedan como estaban.
- **Reason:** El usuario pidió eliminarla.
- **Source:** User instruction (13/11/2026)

## Sin «e IA» ni «viene de sistemas y marketing digital»
- **Decision:** La presentación dice «Python y TypeScript» en lugar de «Python, TypeScript e IA» (portada, descripción para buscadores y redes, `llms.txt`) y el párrafo de `sobre-mi.md` pasa de «Python, TypeScript e inteligencia artificial» a «Python y TypeScript» y pierde la frase «Viene de sistemas (SMR) y de marketing digital, así que se mueve bien entre lo técnico y el negocio». El párrafo queda en 114 palabras, algo por debajo de las 134-167 que recomienda la guía GEO; manda la preferencia del usuario. El CV en PDF de `public/cv/` se regenera sin la fila «IA» de Habilidades (el original, `cv.html`, está en `~/Documents/CV` del Mac).
- **Reason:** Al usuario no le gusta «e IA» ni esa frase, ni en la web ni en LinkedIn, y pidió quitar la fila de IA también del CV.
- **Source:** User instruction (13/11/2026)

## Póster ligero para la página
- **Decision:** El vídeo de Deep Prep usa en la página un póster de 800 × 507 (`public/proyectos/deep-prep-demo-poster-800.webp`, 22 KB, campo `posterPagina` de `perfil.ts`). El de 1200 × 760 (54 KB, `poster`) se queda como `thumbnailUrl` de `VideoObject`. El archivo nuevo lleva otro nombre, como pide «Caché».
- **Reason:** Lighthouse marcaba unos 47 KB de más: en el móvil el póster se ve a unos 380 px de ancho y en el ordenador la columna mide menos de 800. Para la miniatura del vídeo en Google, mejor una imagen grande. Ver `docs/AUDITORIA-2026-11-13.md`.
- **Source:** Agent assumption, con el visto bueno del usuario a aplicar los cambios de la auditoría (13/11/2026)

## Texto del enlace del aviso de cookies
- **Decision:** El enlace del aviso de cookies pasa de «Más información» a «Política de privacidad».
- **Reason:** Lighthouse bajaba el SEO a 92 porque el texto no decía a dónde lleva. Solo se veía en producción, que es donde aparece el aviso.
- **Source:** Agent assumption, con el visto bueno del usuario (13/11/2026)

## Eventos clave y Search Console en GA4
- **Decision:** En GA4 son eventos clave `contacto` (clic en el correo) y `file_download` (descarga del CV, por la medición mejorada). Se crearon con «Crear con código», sin valor monetario y contados una vez por sesión. GA4 queda vinculado a la propiedad de dominio de Search Console, y la colección «Search Console» está publicada en los informes. No cambia qué datos se recogen, así que `/privacidad/` sigue igual.
- **Reason:** Sin eventos clave no se veía cuántas visitas acaban en contacto. La vinculación permite ver en GA4 las búsquedas que traen visitas. Ver `docs/AUDITORIA-2026-11-13.md`.
- **Source:** Agent assumption, con el visto bueno del usuario (13/11/2026)

## Proyectos con su demostración a la vista
- **Decision:** Cada uno de los tres proyectos tiene su propio archivo, de arriba abajo:
  - ruta e índice (`01 / 03`);
  - nombre grande;
  - la demostración a todo el ancho;
  - una franja con sus tres cifras grandes;
  - el texto y la ficha (stack en etiquetas y enlace).

  Cada demostración enseña algo distinto:
  - **Deep Prep:** la grabación con sus cinco fases (selección, carga, partida, overlay y revisión). Se llenan mientras se reproduce y, al pulsarlas, saltan a su segundo. Los cortes se midieron fotograma a fotograma.
  - **Asistente:** la llamada del guion de la demo, que se reproduce línea a línea al llegar a ella y termina con la reserva entrando en la agenda del personal.
  - **agenteval:** un caso real de `weather-agent.yaml` (la inyección de prompt) al lado de la nota por dimensiones, con sus pesos y la cuenta que da 87.

  La captura blanca del dashboard de agenteval se sustituye por esa vista y se borra. Todo está en el HTML desde el principio. Sin JavaScript o con movimiento reducido se ve entero y estático, y las fases del vídeo siguen sirviendo para saltar. Sustituye a la columna 5/7 de texto e imagen.
- **Reason:** El usuario pidió hacer más llamativos los tres proyectos grandes. Antes eran sobre todo texto, con la imagen pequeña a un lado; ahora lo primero que se ve de cada uno es el proyecto funcionando y sus cifras.
- **Source:** User instruction (13/11/2026); Agent assumption (el diseño concreto)

## Fuera los proyectos secundarios
- **Decision:** Se quita `otros.md`, con el agente de citas por WhatsApp, el seguimiento de precios, la tienda online y Bubble Tea España. Desaparece de las pestañas, la paleta, el `ls` de la terminal, `llms.txt` y `perfil.ts`. La web enseña solo los tres proyectos principales.
- **Reason:** El usuario pidió puntuarlos de forma objetiva y quitar los que no merecieran la pena. Ninguno llega al 6 sobre 10; los principales sacan entre 7,7 y 8,8 con los mismos criterios. Puntuación y pruebas en `docs/PUNTUACION-PROYECTOS-2026-11-13.md`.
- **Source:** User instruction (13/11/2026); Agent assumption (criterios y umbral)

## Peticiones parciales en las pruebas de navegador
- **Decision:** El servidor de `pruebas/navegador.mjs` responde a `Range` con `206`, como Vercel, y las pruebas pasan de 24 a 28: saltar a una fase del vídeo, que quede marcada, que la llamada termine con la reserva en la agenda y que las barras de agenteval se llenen con su nota.
- **Reason:** Sin peticiones parciales, el navegador no puede saltar dentro del vídeo y la prueba de las fases fallaba solo en local.
- **Source:** Agent assumption

## CV sin la línea «Otros»
- **Decision:** El CV en PDF de `public/cv/` se regenera sin la línea «Otros» de Proyectos: agente de citas por WhatsApp, seguimiento de precios y tienda online. El original editado (`cv.html` y su README) está en `C:\Users\samue\Documents\CV` del PC, y falta copiarlo a `~/Documents/CV` del Mac.
- **Reason:** El usuario pidió quitarla para que el CV coincida con la web, de la que esos proyectos salieron (ver «Fuera los proyectos secundarios»).
- **Source:** User instruction (13/11/2026)

## Páginas de proyecto
- **Decision:** Deep Prep y agenteval tienen su página, `/proyectos/<id>/` (`src/pages/proyectos/[id].astro`, con el contenido en `src/data/paginas.ts`).
  - **Arriba, lo mismo que en la portada:** la ruta, el nombre (aquí es el h1), la demostración y la franja de cifras, con cuatro en vez de tres.
  - **Después, siete apartados numerados**, con el rótulo a la izquierda (fijo en el ordenador) y el contenido a la derecha:
    - qué hace;
    - cómo funciona, como pasos sobre una línea;
    - cómo está hecho, por capas;
    - decisiones, con lo descartado y el coste;
    - calidad, en una tabla con el comando de cada cifra;
    - límites conocidos;
    - pruébalo, con los comandos reales.
  - **Al final:** el siguiente proyecto y el contacto.
  - **En la portada,** cada proyecto con página tiene «Ver el proyecto completo →».
  - **Para buscadores:** cada página lleva `WebPage`, `BreadcrumbList` y los mismos `SoftwareSourceCode` y `VideoObject` que la portada (mismo `@id`, con `url` en la página del proyecto), y va en el sitemap y en `llms.txt`.
  - El asistente telefónico no tiene página todavía: su código solo está en el Mac.
- **Reason:** El usuario aceptó la propuesta de una página por proyecto que profundice en cada uno. Así cada proyecto puede aparecer en búsquedas propias, y quien quiera detalle lo tiene sin alargar la portada.
- **Source:** User instruction (13/11/2026). Contenido sacado de los repositorios:
  - Deep Prep: README y `docs/ARQUITECTURA.md` en main, b062a92.
  - agenteval: README, `ADR.md`, el código de `packages/core` y la CI en b2cd22a.

  El usuario ofreció inventar lo que faltara de agenteval; se descartó porque no hizo falta, y una cifra inventada se descubre en cuanto alguien abre el repositorio.

## Componentes compartidos entre la portada y las páginas de proyecto
- **Decision:**
  - La barra de ventana (`Ventana.astro`) y el cierre con el contacto y el pie (`Contacto.astro`) salen de la portada a componentes, igual que la cabecera, la demostración y las cifras de cada proyecto (`src/components/proyecto/`).
  - La base del editor (`.web`, `--fondo`, `--comentario`, `.md`, `.comentario`, `kbd`) pasa a `global.css`, limitada a `.web`.
  - El JavaScript de la demostración (vídeo con fases, llamada y barras) y el del contacto (clic en el correo y cookies) van con su componente.
- **Reason:** Las páginas de proyecto usan lo mismo; copiarlo habría dejado dos versiones que se separan con el primer cambio.
- **Source:** Agent assumption

## Caché de `/proyectos/` solo para el vídeo y las imágenes
- **Decision:** La regla de `vercel.json` de un día de caché pasa de `/proyectos/(.*)` a `/proyectos/(.*)\.(mp4|webp)`. Matiza «Caché».
- **Reason:** Las páginas de proyecto viven ahora en `/proyectos/<id>/`. Con la regla anterior, su HTML habría quedado guardado un día en el navegador y un cambio no se vería hasta el día siguiente.
- **Source:** Agent assumption

## Deep Prep 2.1.0
- **Decision:** La web y el CV pasan a la versión 2.1.0 de Deep Prep (main, 74a1439, publicada el 15/11/2026): 281 pruebas (59 de la interfaz) y 76,9 % de cobertura, medidas ejecutándolas ese día («Ran 281 tests in 17.131s»), y Qt Quick (PySide6) en lugar del panel web. La página del proyecto cambia sus cifras, la introducción, las capas, la calidad y los límites (Arena viene apagado), y gana la decisión «De una página web en WebView2 a Qt Quick». Debajo de la introducción va la captura real de Revisiones de la 2.1 (`docs/img/revision.png` del repo, en WebP); para eso la plantilla acepta una `captura` opcional, la misma que tenía la rama `pagina-asistente`. El vídeo sigue siendo el de la 2.0 y su pie lo dice. `og.png` se rehace con las cifras nuevas desde `docs/og.html`, que ahora queda en el repo.
- **Reason:** La portada decía 208 pruebas y «panel web» de una versión que ya no es la última. No hay grabación de la 2.1, así que se enseña una captura real de ella y no se inventa un vídeo.
- **Source:** Agent assumption. Cifras de `py -X utf8 -m unittest discover -s tests -t .` y `coverage report` en deep-prep; los datos técnicos, del README y de `docs/ARQUITECTURA.md` de la 2.1.0.

## Vídeo de Deep Prep 2.1
- **Decision:** El vídeo de Deep Prep pasa a ser de la 2.1 (`public/proyectos/deep-prep-demo-2-1.mp4`, 15,4 s, 1200 × 760, 20 fotogramas por segundo, 0,76 MB, H.264 con `-tune stillimage`; pósteres de 1200 y 800 px del primer fotograma). Se monta con capturas reales de la interfaz de Qt en modo demo, sin abrir ninguna ventana: `docs/video-deep-prep/fotos.py` (con el Python de deep-prep) recorre selección, pantalla de carga bajando hasta el jungla rival y su mapa del 2:00 al 6:00, en partida, el overlay y Revisiones, y hace `grabWindow` a 1500 × 950 en cada estado; `montar.cjs` las une con fundidos de 0,4 s y da los segundos de cada fase. El overlay va a su escala sobre el fondo de la app. Los archivos llevan otro nombre que los de la 2.0 por la caché de un día, y la prueba de las fases lee los límites del botón en vez de segundos fijos.
- **Reason:** La página ya hablaba de la 2.1 y la grabación seguía enseñando el panel web de la 2.0. La 2.0 se grabó del panel en Chrome sin ventana, y eso ya no existe; con capturas de Qt el vídeo es la app de verdad, con sus datos de demostración, y se puede rehacer cuando cambie.
- **Source:** Agent assumption. Con el visto bueno de Samuel, el GIF del README de deep-prep (`docs/img/demo.gif`) sale del mismo montaje, a 10 fotogramas por segundo (4,5 MB; commit 4ea529b de deep-prep).

## Sin nombres de clientes en Asomados
- **Decision:** La experiencia en Asomados y el párrafo de presentación dejan de nombrar clientes (Vithas e IGMontes): las landings y las webs corporativas van sin ejemplos. Igual en el CV.
- **Reason:** Petición de Samuel el 15/11/2026, «de momento». Si vuelven, van en `experiencia` y en el párrafo de `perfil.ts`, y en el CV.
- **Source:** Samuel

## Todo en primera persona
- **Decision:** El bloque `sobreMi` de `src/data/perfil.ts` (que también alimenta `llms.txt`), el responsable en `/privacidad/` y las notas de decisiones y calidad de las páginas de proyecto pasan de tercera persona e impersonal a primera persona («Soy Samuel Martínez Durán…», «Qué elegí, qué descarté…», «Antes de reordenar el código fijé…»). Además, `sobreMi` se amplía a unas 150 palabras detallando el trabajo como desarrollador web en Asomados y sin fecha de inicio («Desde septiembre de 2026»). Matiza «Revisión de coherencia, SEO y GEO» en lo relativo al tono de `sobre-mi.md`.
- **Reason:** Petición de Samuel el 25–26/11/2026: quiere que toda la web hable de él en primera persona, que el resumen sea menos escueto mencionando expresamente que trabaja como desarrollador web en Asomados y sin la fecha de inicio.
- **Source:** Samuel (25–26/11/2026)

## Node.js 24 en Vercel
- **Decision:** `engines.node` pasa de `>=22.12.0` a `^22.12.0 || 24.x`. Con el rango abierto, Vercel elegía la versión más nueva que lo cumple (26.x) y se saltaba el ajuste del proyecto (24.x), con el aviso «Node.js Version Override». Ahora compila con 24, la misma versión con la que se prueba en local (24.14.1). Sigue admitiendo Node 22 por si el Mac tiene esa. Las dos recomendaciones del panel no se activan: «On-Demand Concurrent Builds» se cobra por minuto de compilación y aquí no hay cola, y «Skew Protection» no sirve en una web estática sin funciones.
- **Reason:** Samuel vio el aviso en el panel de Vercel el 26/11/2026.
- **Source:** Agent assumption, a partir del aviso del panel («Project Setting overridden by package.json»).

## Lista compacta de «Otros proyectos»
- **Decision:** Vuelve `otros.md`, debajo de los tres destacados, con Desk y Lowmark (el antiguo Atmospheric Analyst, rehecho y renombrado en noviembre de 2026). Cada uno es una fila: nombre, texto, stack con su número de pruebas y el enlace al código. Están en las pestañas, la paleta (una sola entrada), el `ls` de la terminal y `llms.txt`. No tienen demostración, página propia ni datos estructurados, y la barra de estado y `sobreMi` siguen hablando de los tres destacados. Matiza «Fuera los proyectos secundarios».
  - **Desk** no enlaza a la aplicación ni al código: el repositorio es privado, y la aplicación es por invitación y está fuera de los buscadores a propósito.
  - **Lowmark** cumple dos de las tres condiciones de `docs/PUNTUACION-PROYECTOS-2026-11-13.md`: repositorio limpio (historial reescrito) y sin el nombre de plantilla. No hay demo pública; funciona en local con Docker, y la web no dice otra cosa.
- **Reason:** Samuel lo tenía anotado en Desk («Añadir apartado «Otros proyectos» en samuelmartinez.dev») y pidió hacerlo. La nota de 5,5 era del código anterior a la reforma.
- **Source:** Samuel (29/11/2026); Agent assumption (los textos y no enlazar Desk). Cifras: Desk, 49 pruebas con `npm test` en 78e59a0; Lowmark, 282 = 171 de Python, 98 del frontend y 13 de Rust, en 3b9f6f1.

## Deep Prep 2.2.0
- **Decision:** La web, `llms.txt`, `og.png` (desde `docs/og.html`) y el CV pasan a la versión 2.2.0 de Deep Prep (main, f53a9e5, publicada el 05/12/2026): 323 pruebas en 18 archivos (66 de la interfaz), 78,1 % de cobertura y mypy sin errores en 59 archivos, medidas ejecutándolas ese día sobre una copia de f53a9e5 («Ran 323 tests in 24.403s»). La página del proyecto cuenta el reproductor de las partidas grabadas (introducción, flujo, capas, calidad) y gana la decisión «Un reproductor que encadena los trozos», sacada de `docs/ARQUITECTURA.md` (4.14). El vídeo sigue siendo el de la 2.1 y su pie lo dice.
- **Reason:** Repaso de diciembre: la web decía 281 pruebas y 76,9 % de la 2.1.0. El README de deep-prep aún no tenía las cifras nuevas en su cabecera, así que se midieron aquí y no se copiaron.
- **Source:** Agent assumption (repaso del 05/12/2026).

## Asomados sin fecha de fin
- **Decision:** La experiencia en Asomados pasa de «sep. – dic. 2026» a «sep. 2026 – actualidad», en la web (sin `fin` en `perfil.ts`; el `git log` de la portada solo pone `<time>` en las fechas que existen) y en el CV.
- **Reason:** Sigue en Asomados después de las prácticas. Con «dic. 2026», a partir de enero la web y el CV dirían que ya no está allí, mientras la ficha dice «ahora: Desarrollador web en Asomados» y los datos estructurados lo ponen en `worksFor`.
- **Source:** Samuel (sigue en Asomados), vía la sesión del repaso; Agent assumption (cómo escribirlo).

## Captura de Revisiones en dos tamaños
- **Decision:** La captura de la página de Deep Prep lleva `srcset` con una versión de 800 px (`deep-prep-revision-2-1-800.webp`, 26 KB frente a 50 KB). El campo `pequena` de `captura` en `paginas.ts` es opcional.
- **Reason:** Lighthouse en móvil marcaba unos 40 KB de más: la imagen se ve a unos 380 px de ancho. Con pantallas de densidad 2 o menos se baja la pequeña; en las de más densidad, y al pulsarla, la grande, que es la que se lee bien.
- **Source:** Agent assumption (repaso del 05/12/2026).

## CSS en archivos, no dentro del HTML (medido)
- **Decision:** Se queda `inlineStylesheets` por defecto de Astro (los CSS grandes van en archivos con hash y caché de un año). Tampoco se precarga el póster del vídeo en la página de Deep Prep.
- **Reason:** Lighthouse marcaba los tres CSS como «render-blocking» (unos 270 ms estimados). Se probó con 5 pasadas alternas en móvil: con todo el CSS dentro del HTML el FCP casi no cambia (1 233 frente a 1 354 ms en la portada; 1 330 frente a 1 203 en Deep Prep), pero el TBT sube de 0 a unos 150 ms y la nota de rendimiento baja de 100 a 98. La precarga del póster con `fetchpriority="high"` dejó el LCP igual (1 579 frente a 1 585 ms). Ninguno de los dos compensa.
- **Source:** Agent assumption (repaso del 05/12/2026), con las mediciones en `docs/REPASO-2026-12.md`.

## Datos estructurados y metadatos por página
- **Decision:** `og:type` es `profile` (con `profile:first_name` y `profile:last_name`) solo en la portada; las demás páginas son `website`. `Person` lleva una `description` corta, `ProfilePage` lleva `dateCreated` (08/11/2026, cuando se publicó la web actual) y `SoftwareSourceCode`, la `version` publicada (`repo.version` en `perfil.ts`, que también usa `llms.txt`). Cada página de proyecto tiene su fecha (`modificada` en `paginas.ts`) para el `lastmod` del sitemap y su `dateModified`; la portada sigue con `actualizada`. Los nodos de cada proyecto salen de una sola función (`src/lib/esquema.ts`) para la portada y su página. En `llms.txt` las cifras van como «pruebas: 323» (antes «323 (pruebas)», que daba paréntesis dentro de paréntesis) y se añaden la versión y la licencia.
- **Reason:** Revisión SEO y GEO del repaso de diciembre: una página de proyecto no es un perfil, un `lastmod` igual en todas las URL no dice qué cambió y la versión es una señal de frescura que tiene que venir de un solo sitio.
- **Source:** Agent assumption (repaso del 05/12/2026).

## Foco y teclado (repaso de diciembre)
- **Decision:** Arreglos de una revisión de accesibilidad con teclado, axe y capturas:
  - `scroll-padding-top` de 3,5 rem en la portada, para que lo que recibe el foco no quede tapado por las pestañas fijas (WCAG 2.4.11); los saltos dejan de sumar el `scroll-margin-top` de los archivos.
  - La paleta y los atajos 1, 2 y 3 mueven también el foco al destino (con `tabindex="-1"`, sin marco), y «Saltar animación» pasa el foco al primer enlace del `ls` antes de esconderse (2.4.3).
  - El marco de foco va por dentro en las pestañas, que recortaban el de fuera; el vídeo lo pinta su marco; el campo de la paleta lo marca con su línea de abajo; la lista de la paleta no recibe el foco con Tab (2.4.7).
  - La tabla de agenteval, que se desplaza en horizontal en el móvil, se puede enfocar (2.1.1).
  - En `/privacidad/` el correo se parte a 320 px (1.4.10).
  - El cursor parpadea 4 s en vez de 8 (2.2.2 pide que no pase de 5). Matiza «Accesibilidad y estabilidad de la portada».
- **Reason:** Lighthouse daba 100, pero no recorre la página con el teclado ni mira qué tapa qué.
- **Source:** Agent assumption (repaso del 05/12/2026).

## Dependencias: versiones con dos semanas
- **Decision:** Astro pasa de 7.4.7 a 7.4.13 y puppeteer-core (solo para las pruebas) de 24.10.0 a 25.18.1. Se eligen las últimas versiones con al menos dos semanas publicadas, no las más nuevas (Astro 7.4.14 y puppeteer-core 26.0.0 tenían 4 y 3 días). TypeScript se queda en 5.9: la 7 es otra implementación y `@astrojs/check` aún pide la 5. Las versiones siguen fijadas sin `^`.
- **Reason:** `npm audit` daba 3 avisos altos (`basic-ftp`, `extract-zip` y `ws`), todos de puppeteer-core 24, que solo se usa en las pruebas y nunca llega a la web; con la 25.18.1 sale 0. Dejar pasar dos semanas reduce el riesgo de instalar una versión comprometida antes de que alguien lo detecte.
- **Source:** Agent assumption (repaso del 05/12/2026).

## Excluir mis visitas de la analítica
- **Decision:** Abrir cualquier página con `?yo` guarda en `localStorage` la clave `trafico-interno` (`CLAVE_TRAFICO_INTERNO` en `src/lib/analitica.ts`) y quita el parámetro de la URL; `?yo=no` la borra. Con la marca, un script en línea de `Cabeza.astro` define `window.webAnalyticsBeforeSend = () => null`, que el componente de Vercel Web Analytics lee al arrancar, así que no envía nada; y si se acepta GA4, `Consentimiento.astro` añade `traffic_type: "internal"` a la configuración, que el filtro «Internal Traffic» de la propiedad (activado el 08/12/2026) descarta. En GA4 se crean además las dimensiones personalizadas de evento `comando` y `via`, para ver en los informes los parámetros que ya se enviaban. `/privacidad/` no cambia: no se recoge nada nuevo de quien visita la web.
- **Reason:** La auditoría del 08/12/2026 (`docs/AUDITORIA-ANALITICA-2026-12-08.md`) vio que las visitas propias contaban en los dos paneles: el filtro de GA4 estaba en prueba y sin reglas porque la IP no es fija, y Vercel no filtraba nada. La marca por navegador no depende de la IP y sirve para los dos.
- **Source:** User instruction («arréglalos»); Agent assumption (mecanismo).

## Dirección Colección (sustituida por «Dirección Antimagia»)
- **Decision:** La portada y las páginas de proyecto dejan la metáfora de la terminal y pasan a la dirección «Colección»: cada proyecto es una pieza (001 / 003) en viñetas de manga, con su demostración real y una etiqueta de papel con sus cifras, su composición y el sello 検証 («comprobado»), sobre negro lavado con grano, líneas plateadas y un solo rojo (`#FF4433`, que sustituye al naranja de Veldria). El nombre, el «Escríbeme» y la nota de agenteval van en Grenze Gotisch; el kanji 反魔法 («antimagia», sin magia) en vertical en la portada, en Shippori Mincho. La llamada del asistente se dibuja como una página de manga (bocadillos y cuadros de narración). Se quitan la terminal que teclea, la barra de estado, las pestañas de archivos, el `git log` y el `.json` de habilidades; se quedan la paleta de comandos, los atajos, los datos estructurados, `llms.txt` y la analítica. La consola solo sigue en «Pruébalo». Sustituye a «Dirección Terminal». Las dos fuentes nuevas se recortan con la API de Google Fonts (`text=`) a los caracteres que se usan (13 y 5 KB) y se guardan en `src/assets/fuentes` con su licencia OFL, sin nombre reservado; se precargan, y la gótica tiene alto fijo por línea y no se parte, así que al llegar no mueve nada. Diseño en el lienzo «Ideas de estilo para samuelmartinez.dev» (artefacto, 12/12/2026), mezcla de las propuestas A («Drop») y C («Panel»); la B («Cromo») se descartó.
- **Reason:** La terminal estaba bien hecha pero era la estética de medio internet y no decía nada de él. Quería que la web tuviera su estética (la de su guía de estilo: oscura, streetwear y un poco otaku) y fuera distinta, sin contar su cambio personal, con el 100 de Lighthouse y lo que tiene que tener una web profesional y moderna. Medido tras el cambio, en móvil y sobre `astro preview`: 100 / 100 / 100 / 100 en la portada (LCP 0,9 s, CLS 0), Deep Prep (LCP 1,4 s) y agenteval (LCP 0,9 s); 71/71 pruebas de navegador.
- **Source:** User instruction (12/12/2026: «se puede hacer pruebas», «la B no me gusta, muy sosa», mezclar la A con «un poco de estética de la C», «me gusta, sigue», «una rama»).

## Null, una mascota propia (descartada)
- **Decision:** La web tiene una mascota propia, **Null**: un diablillo negro con cuernos, ojos rojos, colmillo, cola en punta y una cadena de plata con una chapa con ∅ (`null`, «no hay nada»). Sale saludando junto al «Escríbeme», de brazos cruzados en la 404, en la imagen para redes y, solo la cabeza en SVG, como favicon. Las imágenes se generaron con Nano Banana 3 (12/12/2026, cuatro bocetos por unos 14 céntimos) y se recortaron sobre fondo transparente; los bocetos y las instrucciones están en `docs/mascota/README.md`. Como mucho dos o tres apariciones por página y nunca como asistente que salta en pantalla.
- **Reason:** Propuso usar como guía a Liebe (Black Clover), igual que Asomados quiere usar a Somi en su web, y que se le pareciera «rozando lo legal». Se descarta: Liebe es de Yūki Tabata y Shueisha, una web pública y profesional con un personaje ajeno o casi igual se expone a una reclamación, y hace que el portfolio parezca de fan. Del tipo (diablillo negro, cuernos, ojos rojos, «sin magia») no es dueño nadie; los rasgos concretos de Liebe no se copian, y los detalles de Null salen de su estilo (la cadena de plata con chapa).
- **Source:** User instruction (idea de la mascota, 12/12/2026); Agent assumption (diseño propio en lugar de Liebe, nombre y dónde sale).

## Dirección Antimagia
- **Decision:** Sustituye a «Dirección Colección». La web pasa a negro con tinta salpicada y sin cajas ni bordes: el nombre en Anton, en letras que caen y se amontonan; el kanji 反魔法 dibujándose trazo a trazo dentro de dos anillos de texto que giran; una cinta de papel y otra roja; un contador con todas las pruebas de los cinco proyectos (se suma de los datos: 1.382 el 13/12/2026); cada proyecto en el centro con sus cifras girando alrededor (el vídeo de Deep Prep, la charla del asistente y la nota 87 de agenteval); «Fuera del código» en papel (música, serie y equipo); «Quién» con la trayectoria y «ESCRÍBEME» enorme. Se quitan las viñetas plateadas, las etiquetas de papel con el sello 検証, la trama de puntos, el grano y la gótica (Grenze Gotisch), y entra Anton recortada (15 KB, OFL, sin nombre reservado). Las páginas de proyecto conservan su estructura con los titulares en Anton y sin bordes. La 404 lleva dos ojos rojos que parpadean, y el favicon son esos ojos. Los anillos giran como SVG entero: girar un grupo de dentro hacía repintar el texto curvado en cada fotograma (1,8 s de pintado al cargar, TBT de 110 ms y 99 en Lighthouse); con el SVG entero, TBT 0. La portada lleva de fondo una captura fija de Deep Prep, oscurecida y desenfocada, y no el vídeo: el póster del vídeo era el LCP y el vídeo no aportaba. Medido en móvil sobre `astro preview`: 100 / 100 / 100 / 100 en la portada (LCP 1,5 s, CLS 0, TBT 0), Deep Prep y agenteval; 71/71 pruebas de navegador.
- **Reason:** Vio la rama con la dirección «Colección» y la rechazó: «muy incompleta, muy vacía», la mascota «horrible» y los bordes de las viñetas a los lados, «horribles». Pidió ideas, eligió de un tablero de 15 webs reales la 2 (Cav Empt, su favorita), la 5 (Chainsaw Man) y la 10 (Vibe Studio), le gustaron las maquetas v2 del lienzo «Rediseño de samuelmartinez.dev» y dijo «me gusta, sigue». Después pidió quitar el personaje del LoL y el anime de «Fuera del código» y poner una serie.
- **Source:** User instruction (12–13/12/2026).

## Null descartado
- **Decision:** Se quita Null de la web y del repositorio (imágenes en `src/assets/null`, bocetos en `docs/mascota`). Sin mascota: la 404 y el favicon usan solo dos ojos rojos.
- **Reason:** Al verlo en la vista previa le pareció «horrible, pero horrible con ganas».
- **Source:** User instruction (12/12/2026).

## Páginas de proyecto y movimiento (13/12/2026)
- **Decision:** Las páginas de proyecto suben al nivel de la portada: cabecera a todo el ancho sobre tinta con la cifra principal dentro de un anillo, cinta con el stack, apartados y decisiones en Anton, cinta roja y el siguiente proyecto a pantalla completa. La web reacciona al moverse por ella sin JavaScript nuevo salvo el contador: secciones que entran al bajar (animaciones ligadas al scroll, solo CSS), contador que cuenta hasta 1.382 sobre un «fantasma» que reserva su ancho, anillos que dan un acelerón y se ponen rojos al pasar el ratón, y View Transitions entre documentos para que el número y el nombre de cada proyecto viajen de la portada a su página. Las secciones de abajo de la portada llevan `content-visibility: auto` y el fondo de la portada viene horneado (gris, contraste y desenfoque en la propia imagen). Medido en móvil sobre `astro preview`: portada 100 / 100 / 100 / 100 en tres pasadas (TBT 10-30 ms, LCP 1,1 s, CLS 0), Deep Prep y agenteval 100 / 100 / 100 / 100 (TBT 0); 71/71 pruebas en tres pasadas seguidas.
- **Reason:** Le gustó la v2 en la vista previa y pidió profundizar empezando por las páginas de proyecto («lo más soso») y por que la web reaccione. Con todo puesto, la portada bajó a 99: la traza mostró que el primer cálculo de la página tardaba 81 ms por colocar de golpe todas las secciones; `content-visibility` lo arregla. Las pruebas que pulsan el pie o el aviso de cookies bajan antes y pulsan directamente el elemento, porque el ratón simulado a veces no encontraba su sitio mientras se dibujaba lo de abajo.
- **Source:** User instruction («empieza por el 2 y el 3», 13/12/2026); Agent assumption (medidas de rendimiento).

## Spotify en directo y anclas exactas (13/12/2026)
- **Decision:** La tarjeta «Suena ahora» de «Fuera del código» enseña en directo lo que suena en su Spotify, o lo último que sonó, con enlace a la canción. Lo sirve una función de Vercel (`api/sonando.js`) que guarda la respuesta 30 s en la CDN y solo devuelve título, artistas y enlace; las credenciales viven en variables de entorno de Vercel y el token de refresco se saca una vez con `npm run spotify:token`, que no lo guarda en ningún archivo. La portada solo lo pide en Vercel y al acercarse a la tarjeta, así que no toca la carga. «Viendo» es Black Clover. Además, las secciones con `content-visibility` se dibujan todas antes de cualquier salto a un ancla: sin eso, llegar a `/#sobre-mi` desde otra página caía 528 px fuera. Medido: portada 100 / 100 / 100 / 100 en tres pasadas (TBT 11-13 ms); 81/81 pruebas, con la función probada contra Spotify simulado (sonando, en pausa, pódcast, nada, token rechazado, caído y sin configurar) y las anclas.
- **Reason:** Eligió «Spotify en directo» frente a un artista fijo, y la serie («métele Black Clover»). Lo de las anclas salió al revisar la tarjeta en la vista previa.
- **Source:** User instruction (13/12/2026); Agent assumption (caché de 30 s, «lo último que sonó» cuando no suena nada).

## Spotify según sus pautas para agentes (13/12/2026)
- **Decision:** La integración sigue las pautas de Spotify para apps de nivel Personal: solo los dos endpoints de su especificación Personal y los dos permisos justos; el ID, el secreto y el token de refresco van en un `.env` ignorado por git (plantilla en `.env.example`) que se importa en Vercel, nunca en la consola ni en el chat; `npm run spotify:token` guarda el token sin enseñarlo, comprueba la API y explica cada error (401, 403 con sus causas probables, 429 con `QUOTA_EXCEEDED`, URI de redirección mal puesta); la función deja de llamar a Spotify ante 401, 403 o 429, guarda el 429 lo que pida `Retry-After` y la tarjeta dice «No disponible» en vez de fallar en silencio; la tarjeta enlaza a Spotify con «Escuchar en Spotify» y enseña el título entero al pasar el ratón. El logo oficial llegó después (ver «Logo de Spotify en «Suena ahora»»). Medido: portada 100 / 100 / 100 / 100 en dos pasadas; 86/86 pruebas.
- **Reason:** Pegó la página «Build with Agents» de Spotify; la integración no seguía del todo esas pautas (secreto escrito en la consola, que PowerShell guarda en su historial; un 429 no se respetaba y fallaba en silencio; sin logo ni enlace «Escuchar en Spotify»).
- **Source:** User instruction (página de Spotify pegada, 13/12/2026).

## Logo de Spotify en «Suena ahora» (13/12/2026)
- **Decision:** La tarjeta lleva el logo completo oficial de Spotify (`Full_Logo_Black_RGB.svg` del paquete de sus pautas de diseño, byte a byte, en `src/assets/marcas/`), en negro sobre el papel, a 88 × 24 px y con 16 px libres hasta «Escuchar en Spotify». Va como imagen (`?url`) y no incrustado, para que su `<style>` (`.cls-1`) no se mezcle con la página. Con esto la integración cumple las pautas de Spotify y la app ya funciona en la vista previa con su cuenta (variables Secret en Vercel). Medido: portada 100 / 100 / 100 / 100 en dos pasadas; 86/86 pruebas, que comprueban también el logo.
- **Reason:** Las pautas de Spotify exigen su logo completo junto a cualquier dato suyo (mínimo 70 px, negro sobre fondo claro, sin modificarlo). Autorizó descargar el paquete oficial («sí, descárgalo»).
- **Source:** User instruction (13/12/2026).

## Privacidad con el estilo nuevo y repaso del móvil (13/12/2026)
- **Decision:** La página de privacidad deja el estilo de terminal (los «##», la letra normal, «← Volver a la colección») y pasa al de las páginas de proyecto: cabecera sobre tinta con el título en Anton, cinta de papel y apartados numerados en rojo con CSS; fecha de revisión, 13/12/2026, por el apartado de Spotify. En el móvil: el escenario de las piezas mide el 125 % del ancho (la charla del asistente quedaba más alta que el hueco del anillo y tapaba su texto), los titulares en Anton que se parten pasan a interlineado 1 (con 0,9 se perdía la tilde de la Ó en la segunda línea), el correo del contacto se parte por la @ (salía «…outlook.c / om») y la fecha del pie pasa al 13/12/2026. Revisado pantalla a pantalla a 390 px en la portada, Deep Prep, agenteval, privacidad y 404, sin desbordes a 390 ni a 320 px. Medido: portada 100 / 100 / 100 / 100 en dos pasadas (TBT 15-16 ms), Deep Prep 100 en todo, privacidad 100 / 100 / 100 / 66 (el 66 de SEO es por el noindex, a propósito); 86/86 pruebas.
- **Reason:** Eran los «detalles finales» pendientes antes de publicar el rediseño («sí, sigue»).
- **Source:** User instruction (13/12/2026).

## Piezas que reaccionan al ratón (13/12/2026)
- **Decision:** Al pasar el ratón por una pieza, además del acelerón rojo del anillo, la pieza central se acerca un 5 % y se inclina hacia el cursor (hasta 7°, como una tarjeta), y el brillo rojo de detrás sube. La inclinación la calcula un script pequeño, como mucho una vez por fotograma, y la CSS hace el zoom y suaviza el giro. Se inclina una capa del tamaño del escenario (`.pieza__plano`) y no la pieza, porque la pieza se centra con `translate(-50%, -50%)` y giraría desde una esquina. Solo con ratón y sin movimiento reducido; en el móvil no cambia nada. Medido: portada 100 / 100 / 100 / 100 en dos pasadas (TBT 16-17 ms); 87/87 pruebas (una nueva: acerca, inclina y vuelve; y con movimiento reducido no se inclina).
- **Reason:** Pidió que al pasar el ratón por Deep Prep y las demás piezas «se haga un mini zoom, que haga algo un poco interactivo».
- **Source:** User instruction (13/12/2026).

## La agenda real del asistente detrás de su llamada (13/12/2026)
- **Decision:** La pieza del asistente deja de ser solo el guion de una llamada: detrás, inclinada, va la captura real de la agenda de su panel (la del rediseño del 10/11, con datos de demostración: «Restaurante Demo», correo `example.test` y nombres inventados), y la llamada delante, abajo a la derecha. Así se ve la llamada y dónde acaba la reserva. Con el ratón, la agenda se aleja y la llamada se acerca. En el móvil, la agenda sube para que asome su cabecera con las cifras del día. Imagen con `astro:assets` (WebP de 8 a 29 KB según la pantalla, carga diferida). Se descartan el vídeo `rediseno.mp4` (explica el rediseño del panel, no enseña el uso, y tiene su propia estética morada) y la captura de llamadas (llamadas de prueba sueltas). Medido: portada 100 / 100 / 100 / 100 en dos pasadas; 88/88 pruebas.
- **Reason:** Ofreció pasar el asistente y entrar al Mac para poner capturas o vídeo reales; elegí la agenda, le enseñé una prueba y dijo «sí, ponla».
- **Source:** User instruction (13/12/2026); Agent assumption (qué captura y dónde).

## «Escribo con»: el teclado, solo (13/12/2026)
- **Decision:** La tercera tarjeta de «Fuera del código» deja de mezclar el teclado con la gráfica («Equipo · Wooting 60HE+ · Teclado analógico y una Radeon RX 7800 XT») y se centra en una sola cosa, con verbo como las otras dos: «Escribo con · Wooting 60HE+ · Un teclado analógico: cada tecla sabe cuánto la pulsas. Con él programo y juego.» Se descartan «El PC entero» (Ryzen 7 7800X3D, RX 7800 XT y 32 GB) y «Lo que juego».
- **Reason:** «No tiene sentido poner Wooting y luego mis componentes». Eligió «Solo el teclado» entre tres enfoques.
- **Source:** User instruction (13/12/2026).

## Página del asistente telefónico (13/12/2026)
- **Decision:** El asistente tiene su página, `/proyectos/asistente-reservas/`, con el diseño actual: cabecera sobre tinta con 499 en el anillo, la llamada de la demo, sus cuatro cifras, la agenda real del panel, las ocho filas de herramientas del agente, el recorrido de una reserva, las capas, cinco decisiones, la calidad medida, los límites y «Cómo se verifica» en lugar de «Pruébalo» (el repositorio es privado). El contenido es el de la rama `pagina-asistente` del 15/11 (07ad08b), sacado del README, TASKS.md y ADR.md del proyecto, que no ha cambiado desde entonces; se rehízo sobre la plantilla actual en la rama `pagina-asistente-antimagia`, sin reescribir la vieja. La plantilla gana tres cosas opcionales: título propio para el último apartado, la primera columna de una tabla en monoespaciada y la lista de enlaces solo si hay enlaces; y sin repositorio público, la página no apunta a un nodo SoftwareSourceCode que no existe. «Siguiente proyecto» va de Deep Prep al asistente y de ahí a agenteval. Medido: la página, 100 / 100 / 100 / 100 en dos pasadas (TBT 0, LCP 1,4 s); la portada, 100; 96/96 pruebas.
- **Reason:** El 15/11 dejó el asistente en pausa y pidió no publicar su página; el 13/12, tras ver la agenda real en la portada, dijo «se puede hacer la página propia del asistente».
- **Source:** User instruction (13/12/2026).

## «Suena ahora», casi en directo (13/12/2026)
- **Decision:** La tarjeta deja de preguntar una sola vez: mientras está a la vista y la pestaña abierta, pide `/api/sonando` cada 20 s, o justo cuando acaba la canción que suena (la función devuelve `cambia`, la hora de fin) si eso llega antes; fuera de la vista o en segundo plano no pregunta, y al volver lo hace al momento (como mucho una vez cada 5 s). Pinta todos los estados, también la vuelta a «En silencio», y al cambiar de canción el título vuelve a entrar (nada con movimiento reducido). La CDN guarda la respuesta 15 s si suena algo, sin servir respuestas viejas (antes, 30 s más hasta 120 s de respuesta vieja mientras revalidaba: por eso hacía falta recargar y a veces ni así), y 30 s si no suena nada. No era una limitación de Astro: era la caché y que el script preguntaba una vez. Medido: portada 100 / 100 / 100 / 100 en dos pasadas; 97/97 pruebas, con una nueva en la que la canción acaba a los 2,5 s y la tarjeta enseña la siguiente sin recargar.
- **Reason:** «La canción de Spotify no se actualiza al instante. Hay que hacer un F5.»
- **Source:** User instruction (13/12/2026).

## Copia de la defensa del proyecto de fin de ciclo, sin enlazar (14/12/2026)
- **Decision:** La presentación de la defensa (HTML autocontenido y PDF de respaldo, copiados de `Documents\Proyecto_Aguia`) se sirve en `/defensa-03026a24/`, una carpeta de `public/` con nombre aleatorio: ninguna página la enlaza, no entra en el sitemap ni en `llms.txt`, el HTML lleva `noindex, nofollow` y `vercel.json` añade la misma cabecera `X-Robots-Tag`. No se pone en `robots.txt`, porque eso publicaría la ruta. Es temporal: se quita cuando él lo diga (retirada el mismo día, ver la entrada siguiente).
- **Reason:** «Me gustaría por si acaso subirla al dominio de Samuel Martínez.dev», como respaldo por si falla el pendrive o el ordenador del instituto el día de la defensa.
- **Source:** User instruction (14/12/2026) · Agent assumption (ruta aleatoria y noindex)

## Retirada de la copia de la defensa (14/12/2026)
- **Decision:** Fuera `public/defensa-03026a24/` y su bloque de cabeceras en `vercel.json`; la ruta vuelve a dar 404. La presentación sigue en `Documents\Proyecto_Aguia`.
- **Reason:** La defensa ya pasó (nota final 9,5) y pidió «quítala de las dos webs».
- **Source:** User instruction (14/12/2026).

## «Suena ahora», al instante (14/12/2026)
- **Decision:** La tarjeta se entera en unos 3 s de que se salta, se pausa o se reanuda una canción. La CDN guarda la respuesta de `/api/sonando` 3 s en todos los estados (antes, 15 s si sonaba y 30 s si no), sin servir respuestas viejas, y la portada vuelve a preguntar justo cuando caduca (lee la cabecera `Age` de la CDN), al volver a la pestaña o a la ventana (por ejemplo, desde la app de Spotify) y al acabar la canción. Para no gastar la cuota de Spotify, que en las apps Personal es compartida y no se publica: solo pregunta con la tarjeta a la vista y la pestaña delante, pasa a cada 30 s si nadie toca la página en 10 min, el token de acceso se reutiliza durante su hora de vida (si Spotify lo anula antes, se pide otro y se repite una vez) y en pausa la canción pausada sale de currently-playing, sin la segunda consulta a recently-played (que además daba otra canción: la última que se escuchó entera, no la pausada). El título solo vuelve a entrar si cambia la canción, no al pausar. Medido: 100/100 pruebas, con el salto y la pausa sin recargar (por debajo de 4,5 s) y el token reutilizado; contra su Spotify real, en local, dos consultas seguidas en 0,47 s con un solo token.
- **Reason:** «No se actualiza al instante cuando cambio la canción o cuando dejo de escuchar. Cuando haces F5, sí.» Con 20 s entre preguntas y 15 s de caché, el cambio tardaba hasta 35 s.
- **Source:** User instruction (14/12/2026); Agent assumption (3 s de caché como equilibrio entre «al instante» y la cuota de Spotify, y los 10 min sin tocar la página).

## Portada sin la pista de atajos y «sin magia» en el anillo rojo (14/12/2026)
- **Decision:** Fuera la línea «Pulsa 1 2 3 para moverte o Ctrl K para todo lo demás» de debajo del nombre: los atajos y la paleta siguen igual, y se llega a ellos por el botón «Ctrl K comandos» de la barra, que enseña la tecla de cada atajo. El anillo rojo de la portada pasa de «HANMAHŌ · ANTIMAGIA» a «HANMAHŌ · SIN MAGIA» (mismo número de letras, así que cabe igual), y también en `docs/og.html` y `public/og.png`. El kanji 反魔法 se queda.
- **Reason:** «Pone pulsa 1, 2, 3 para moverte o control K, no me gusta tanto [...] arriba a la derecha, donde control K comandos, me gusta.» «Sin magia sí que me gusta. Antimagia no me gusta.»
- **Source:** User instruction (14/12/2026).

## Sin GA4: solo Vercel Web Analytics (17/12/2026)
- **Decision:** Fuera Google Analytics 4 entero: el aviso de cookies (`Consentimiento.astro`), el botón «cookies» del pie y de la paleta, los eventos propios (`contacto`, `abrir_paleta`, `comando`), el apartado de Google Analytics de `/privacidad/` y `GA_ID_PRUEBA`. La web no guarda ninguna cookie y no pide nada a Google; la prueba de navegador lo comprueba al final del recorrido. La marca `?yo` sigue, solo para Vercel. Sustituye a «Analítica: Vercel Web Analytics y GA4 con consentimiento». La propiedad de GA4 (563249651) no se ha borrado: deja de recibir datos y los que tiene caducan a los 2 meses.
- **Reason:** En 28 días GA4 vio a 12 personas y Vercel a 74 (1 de cada 6 aceptaba), y el aviso tapaba la presentación al entrar. Lo único que solo daba GA4 eran los clics en el correo (4) y las descargas del CV (4); la paleta no la usó nadie. Samuel eligió quitarlo sin más y dejar pendiente medir el correo y el CV sin cookies (Umami Cloud, por ejemplo). Datos en `docs/AUDITORIA-ANALITICA-2026-12-17.md`.
- **Source:** User instruction (17/12/2026: «haz la A, y deja pendiente la B»).

## Content-Security-Policy con los hashes de Astro (17/12/2026)
- **Decision:** `security.csp` de Astro pone en cada página un `<meta>` con los hashes de sus scripts y estilos en línea; los atributos `style` van en `style-src-attr 'unsafe-inline'` (las letras caídas y `view-transition-name` los usan), y todo lo demás es del propio dominio (`data:` para la tipografía que Vite incrusta). `frame-ancestors`, `object-src` y `base-uri` van además como cabecera en `vercel.json`, porque un `<meta>` no admite `frame-ancestors`. `<Analytics />` de Vercel pasa al `<body>`: su etiqueta `<vercel-analytics>` cerraba el `<head>` antes de tiempo y el navegador ignoraba el `<meta>`. Sustituye a «No se añade Content-Security-Policy por ahora» de «Cabeceras de seguridad y CV sin indexar».
- **Reason:** Una revisión externa (17/12/2026) señaló que faltaba. Con los hashes no hace falta `'unsafe-inline'` en `script-src`, y `npm run prueba:navegador` falla si la política bloquea algo (los bloqueos salen como errores en la consola, también en las páginas de proyecto).
- **Source:** Agent assumption (la revisión externa la pidió; Samuel: «hazlo»).

## Vídeo de Deep Prep que se lee (17/12/2026)
- **Decision:** El vídeo pasa a la 2.2 y a planos que se acercan: cada escena (selección, carga, partida, overlay y revisión) empieza con la ventana entera, se acerca en 1,1 s al panel que importa (unos 500 px de la interfaz de ancho) y se queda quieta 2,4 s. Capturas a escala 2 (`QT_SCALE_FACTOR=2`, 3000 × 1900) con `py -m deepprep.nativa --captura`, fotogramas con Pillow (`docs/video-deep-prep/planos.py`, que lleva los pasos) y H.264 a 20 fotogramas por segundo y crf 30: `public/proyectos/deep-prep-demo-2-2.mp4`, 19,4 s, 1,25 MB, con pósteres de 1200 y 800 px. Sustituye a «Vídeo de Deep Prep 2.1»; `fotos.py` y `montar.cjs` se quedan por si hace falta el montaje de la ventana entera.
- **Reason:** En la portada el vídeo mide 502 px en el ordenador y 319 en el móvil: con la ventana entera (1500 px de interfaz) el texto quedaba a unos 5 y 3,5 px, y la revisión externa del 17/12 lo señaló como lo único que faltaba. Con los planos se ve a tamaño real en el ordenador y a dos tercios en el móvil. Pesa más (1,25 MB frente a 0,76) por el movimiento, pero lleva `preload="none"` y no cuenta en la carga de la portada.
- **Source:** Agent assumption (la revisión externa lo pidió; Samuel la reenvió).

## Página de Cryptonite (18/12/2026)
- **Decision:** Cryptonite entra como cuarta pieza, la segunda (después de Deep Prep, igual que en el CV), con su página `/proyectos/cryptonite/`.
  - **Cómo se presenta:** «Fangame · uso personal», sin descarga, sin código público ni enlace a la wiki; «Cómo se verifica» en lugar de «Pruébalo», con los comandos reales y «lo enseño en una llamada». No se dice que el juego se programó con IA: lo que se enseña es cómo se prueba, con agentes que abren el juego, lo recorren y entregan un informe.
  - **Demostración nueva, `informe`:** parte del informe del bloque 18 (`AUDIT_SONNET_P18_GOLD_MASTER.md` del proyecto: 6 de sus 21 comprobaciones, el resultado y el hallazgo B1) en papel, con las filas saliendo una a una al llegar, y al lado una captura que sacó otro agente en el bloque 19. En la portada, la captura va inclinada detrás y el informe delante, como la agenda y la llamada del asistente.
  - **Cifras:** las del cierre del bloque 23 (16/12/2026) y `npm test` del motor el 17/12/2026: 19 informes, 590/590 salidas, 309 pruebas y 0 errores en el atlas. Las 309 entran en el contador de la portada, que pasa a «seis proyectos, cuatro de ellos a fondo» («Seis» y «Siete» se añaden a los números en letra).
  - **Con Nintendo en mente:** «Pokémon» solo en el texto (resumen, introducción y descripción), nunca en el título, el h1 ni `og:title`; sin logos, tipografía, vídeo ni audio del original; de imágenes, el atlas y la captura del agente. Una prueba de navegador lo comprueba.
  - **Contenido:** sale de `Documents\Portfolio - Cryptonite\MATERIAL.md` y del repositorio (`README.md`, `ROADMAP.md`, los informes y las herramientas). El pie del atlas avisa de que la captura es del bloque 24 a medias y por eso cuenta menos mapas que la tabla.
  - Va también en `llms.txt`, el sitemap, `sobreMi`, la descripción de la portada, la cinta («Godot») y `knowsAbout`. El CV en PDF de `public/cv/` se sustituye por el de hoy, que ya lleva Cryptonite.
  - Medido: `astro check` sin errores y `npm run prueba:navegador` 99/99 con `NAVEGADOR` apuntando a Chrome (en este PC ya no está Edge); capturas a 1440 y 390 px sin desbordes. Lighthouse sin medir.
- **Reason:** «Quiero poner lo del Pokémon en mi perfil, en mi currículum y en mi todo»; aceptó el nombre Cryptonite y hacerlo en los cuatro sitios (la web, el CV, LinkedIn, y Manfred y Tecnoempleo).
- **Source:** User instruction (18/12/2026); Agent assumption (la demostración del informe y qué filas enseñar).

## Tres destacados: agenteval pasa a «Otros proyectos» (22/12/2026)
- **Decision:** La portada enseña tres piezas: Deep Prep, Cryptonite y el asistente. agenteval baja a «Otros proyectos», el primero, con enlaces a su página y al código. Su página, su dirección, el sitemap, `llms.txt`, la paleta y «Siguiente proyecto» no cambian, y `/#agenteval` cae en su fila. Lo decide el campo `fila` del proyecto en `perfil.ts`; `piezas` son los que no lo llevan. Los textos de la portada pasan a «Tres proyectos hechos de principio a fin» y «seis proyectos, tres de ellos a fondo»; el contador sigue sumando sus 42 pruebas. Modifica «Página de Cryptonite» en lo de la cuarta pieza.
- **Reason:** La portada se le hacía larga (9.521 px a 1440 de ancho; sin la cuarta pieza, 8.460). Se baja agenteval porque su pieza, un «87 / 100», era la que menos contaba; Cryptonite se queda: «tiene mucho gancho, y es lo más potente».
- **Source:** User instruction (22/12/2026).

## Retoque visual de la portada (22/12/2026)
- **Decision:** Cuatro arreglos, sin cambiar la dirección «Antimagia». (1) El vídeo de Deep Prep, montado en papel y más grande (del 64 al 76 % del escenario). (2) «Ver el proyecto» en Anton. (3) Las herramientas pasan debajo del texto de «Quién», y la trayectoria se queda sola en su columna: la sección baja de 1.228 a 918 px. (4) El último espacio de los anillos es duro, porque SVG recortaba el normal y el punto se pegaba al principio del texto.
- **Reason:** Pidió «una pequeña mejora visual». En capturas a 1440 y 390 px, la primera pieza era negra sobre negro, el enlace a cada página casi no se veía y «Quién» dejaba media pantalla vacía. Con esto y los tres destacados, la portada mide 8.203 px a 1440 de ancho (con cuatro piezas, 9.521).
- **Source:** User instruction (22/12/2026); Agent assumption (qué mejorar).

## Las cifras y el texto, a los lados del anillo (22/12/2026)
- **Decision:** Desde 75rem de ancho, cada pieza de la portada va en tres columnas: el texto con «Ver el proyecto», el anillo y sus tres cifras en Anton (en las pares, al revés). El anillo se ajusta al alto de la ventana y los nombres largos bajan de tamaño, para que el proyecto quepa en una pantalla. En pantallas de 100rem o más, la pieza se sale del ancho del texto. En el móvil no cambia nada.
- **Reason:** «Cuando tienes en ordenador el proyecto en pantalla completa, ¿no ves como que falta algo por los lados?». Se llenan con contenido y no con adorno: las cifras solo se leían girando.
- **Source:** User instruction (22/12/2026); Agent assumption (qué poner).

## Piezas con física en la portada (22/12/2026)
- **Decision:** Un trébol rojo de cinco hojas, otro negro de tres y un 反 caen sobre el nombre, se cogen y se lanzan. Un golpe fuerte agrieta la letra y a la tercera grieta se suelta; «↺ recomponer» lo deja como estaba. Al bajar desaparecen y vuelven a caer sobre «ESCRÍBEME→».
  - **Dependencia:** `matter-js` 0.20.0, la primera librería de JavaScript de la portada, en `src/lib/fisica/`. Escribir el motor a mano saldría más corto en KB, pero los cuerpos compuestos, el apilado y el arrastre son justo lo difícil.
  - **Carga:** archivo aparte (35 KB comprimido) que se pide después de la carga, con las letras ya caídas y el navegador libre. Con movimiento reducido no se descarga. Lighthouse en móvil, cinco pasadas en local antes y después: las mismas notas (99/100/100/100), TBT 0, CLS 0 y el mismo LCP.
  - **CSP:** sin cambios. Los estilos se ponen por CSSOM y el script es del propio dominio.
  - **Accesibilidad:** las piezas son `aria-hidden`; el nombre sigue en el h1. La barra queda por encima de ellas para que no le quiten el toque en el móvil.
  - La prueba «con los atajos desactivados, «3» no mueve la página» fallaba a veces, también sin la física, porque se cruzaba con el desplazamiento suave de la anterior: ahora espera a que la página esté quieta.
- **Reason:** Le encantó la portada de T3 Code, donde los iconos caen y se mueven por la pantalla. En la suya, las letras ya estaban caídas y amontonadas. La primera prueba llevaba catorce piezas: «me gusta, pero demasiadas cosas».
- **Source:** User instruction (22/12/2026: las tres piezas y publicarlo); Agent assumption (grietas, contacto y carga).

## Cryptonite al día: cuatro regiones y tabla de antes y después (23/12/2026)
- **Decision:** La página y la portada pasan de las cifras del bloque 23 a las medidas el 23/12/2026 sobre `a31d0a4`: 1 166 mapas, 3 780 enlaces sin ninguno roto y 332 pruebas del motor. «Mapas sin enlaces rotos» sustituye a «590/590 salidas», porque desde entonces el bot no ha vuelto a recorrer el mundo entero de una vez; se cita su último recorrido de la región nueva (1 553 salidas, 20/12). Campo nuevo y opcional `avance` en `PaginaProyecto`: una tabla de antes y después, encima de la captura. El CV en PDF lleva las mismas cifras.
  - El atlas da 1 error, que es una falsa alarma, y 162 avisos: se dice en la tabla y en los límites en vez de poner «0 errores».
  - La captura del atlas sigue siendo la del 17/12, con su fecha en el pie: con 1 166 mapas, la vista entera sale en una tira que no se lee.
  - Sin imágenes nuevas del juego, por el criterio de «Página de Cryptonite».
- **Reason:** «Actualiza mi web con los avances del pokemon, mira cuanto avanzamos!».
- **Source:** User instruction (23/12/2026); Agent assumption (la tabla, qué cifras y el CV).

## Capturas reales de Cryptonite (23/12/2026)
- **Decision:** La captura de dos pantallas (bloque 19) se cambia por el combate nuevo del bloque 31, y la página gana una galería (`galeria` en `PaginaProyecto`): un pueblo en las cuatro estaciones y cuatro combates. Son del juego en marcha a 1080p, sacadas con el puente de pruebas y una partida temporal. El límite de que ese combate sigue en pruebas se queda escrito.
  - Cambia el criterio de imágenes de «Página de Cryptonite»: Samuel decide enseñar el juego. Sigue sin haber logos, tipografía, vídeo ni audio del original, ni descarga.
- **Reason:** «me falta alguna imagen real, y la unica que hay está desfasadisima sin el nuevo combate a una pantalla bien hecho».
- **Source:** User instruction (23/12/2026); Agent assumption (qué capturas).

## Cryptonite al 28/12/2026: la historia jugada entera y capturas nuevas (28/12/2026)
- **Decision:** Cifras medidas sobre una copia limpia de `c64837d`: 1 273 mapas, 4 222 enlaces sin ninguno roto y 362 pruebas del motor. En la portada, «4 historias jugadas enteras por agentes» sustituye a «19 informes de agentes», que sigue en la tabla de calidad. Entra la decisión «La historia se juega entera, y no se abarata», la tabla de avance pasa a comparar el 16/12 con el 28/12 y los límites se rehacen: el combate sobre el mapa ya no está en pruebas.
  - **Capturas:** todas nuevas, fotogramas a 1080p de las tomas del tráiler del mismo día. Los archivos llevan la fecha en el nombre porque `/proyectos/` se guarda un día en caché. Las del 23/12 se borran. La del atlas sigue siendo la del 17/12, con su fecha.
  - El atlas marca 14 errores y se dice en los límites. El ejecutable (17/17) es del 23/12, el último con esa cifra apuntada.
  - **El tráiler entra en la página**, a 720p y con `preload="none"`: solo se descarga al pulsarlo. Lleva música y animaciones de los juegos originales; se le avisó y decidió ponerlo, así que cambia el «sin vídeo ni audio» de «Página de Cryptonite». En la portada no sale.
- **Reason:** «Hay que actualizar mi web, con los cambios del pokemon» y «Me gustaría meter el trailer».
- **Source:** User instruction (28/12/2026); Agent assumption (qué cifras, qué capturas y dónde va el tráiler).

## Latrisco, Duelos y Boba Bounce en «Otros proyectos» (30/12/2026)
- **Decision:** Siguen los tres destacados (Deep Prep, Cryptonite y el asistente) y el resto va en «Otros proyectos»: agenteval, Latrisco, Duelos, Boba Bounce, Desk y Lowmark. Latrisco lleva página propia; Duelos y Boba Bounce, solo su fila con el enlace a la web publicada. Campo nuevo y opcional `web` en `OtroProyecto`: `enlace` sigue siendo el código público.
- **Source:** User instruction (30/12/2026: «3 destacados y el resto en otros»); Agent assumption (qué tres, el orden y los textos).

## Deep Prep 3.0 (30/12/2026)
- **Decision:** La página, la portada y `llms.txt` pasan a la 3.0 de Deep Prep en la rama `feat/deep-prep-3.0`, que se une el día que se publique, no antes. La página se cuenta por la pregunta de la pantalla de carga («¿top o bot?») y por lo que se quitó al medirlo: la tabla de aciertos va en «Qué hace» (`avance`, que gana una `nota`).
  - **Cifras:** 662 pruebas en 29 archivos (118 de la interfaz), 89,6 % de cobertura y mypy sin errores en 78 archivos, medidas sobre una copia de `1d1dc62` («Ran 662 tests in 81.358s»), las mismas que da su README. Las de aciertos, de su `docs/PLAN-3.0.md` (`1d1dc62`): solo las 2 418 partidas confirmadas de Master+. El choque de junglas (2 503) se midió antes, con una muestra más amplia, y la página lo dice.
  - **Decisiones de la página:** entran las predicciones quitadas, qué es una partida de Master+, las actualizaciones firmadas y «El corte»; sale «Un reproductor que encadena los trozos», que sigue en su `docs/ARQUITECTURA.md`.
  - **Vídeo:** el tráiler `el-corte-2` a 1280 × 720, sin pista de audio (`ffmpeg -an`, crf 22, 37,6 s, 0,6 MB). La licencia de su canción no permite alojarla en esta web; una prueba comprueba que no hay sonido. Sustituye al vídeo de la 2.2, que se borra; `docs/video-deep-prep/` se queda por si hace falta.
  - **Póster:** la página del proyecto usa el de 1280 px (43 KB), porque el vídeo ocupa toda la columna y el de 800 se veía borroso. El de 800 se queda en la portada. Matiza «Póster ligero para la página».
  - **Riot Games:** la web no llevaba ningún aviso. Ahora se ve arte oficial de Diana y Talon, así que la página lleva el texto oficial, en inglés y traducido, y la portada una línea.
  - **Publicación (hecha el 30/12/2026, con la 3.0.0):** en `src/data/perfil.ts`, `version` del repo a `"3.0.0"`, `actualizada` y `video.fecha`; en `src/data/paginas.ts`, `modificada`; volver a medir si el código ha cambiado, y el CV en PDF.
- **Reason:** La 3.0 cambia lo que la app aporta. Para quien selecciona, dice más una predicción medida y retirada que otra lista de funciones.
- **Source:** User instruction (30/12/2026: preparar la página, sin publicarla); Agent assumption (estructura, textos y qué decisión sale).
