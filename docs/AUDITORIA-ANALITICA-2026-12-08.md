# Auditoría de analítica · 08/12/2026

Periodo: 8 nov – 8 dic 2026 (30 días, desde la publicación). Fuentes: código de `main` (`919608c`), HTML en producción y los paneles de Vercel y GA4 leídos en el navegador.

## Cifras

| | Vercel Web Analytics | GA4 |
|---|---|---|
| Visitantes / usuarios | 91 | 19 |
| Vistas | 187 | 78 |
| Rebote / interacción | 60 % rebote | 49 % sesiones con interacción |
| Eventos clave | — (Hobby no tiene eventos propios) | 6 (`file_download` 4, `contacto` 3) |

- GA4 ve a ~1 de cada 5 visitantes (21 %): solo a quien acepta las cookies. Es lo esperado y sigue igual que el 13/11.
- Páginas (Vercel): `/` 87, `/proyectos/deep-prep` 8, `/proyectos/agenteval` 4, `/privacidad` 3, `/404` 2.
- Origen (GA4): Direct 35 sesiones, **AI Assistant 13** (85 % con interacción, 1 min 31 s de media), Organic Search 1. Los asistentes de IA son, con diferencia, el mejor tráfico.
- Vercel solo muestra 2 referentes de Gemini: ChatGPT llega con `utm_source=chatgpt.com` y sale en la pestaña «UTM Parameters», no en «Referrers».
- Países: España 69 %, EE. UU. 24 %. Escritorio 57 %, móvil 43 %.
- Eventos propios: `saltar_animacion` 2; `abrir_paleta` y `comando` 0 en el periodo.

## Lo que está bien

- Vercel Web Analytics carga en todas las páginas (solo producción + vistas previas, que el panel filtra con «Production»), un solo hostname (`samuelmartinez.dev`).
- GA4 no se carga sin consentimiento; botones del mismo peso, retirada con borrado de `_ga`, sin señales de Google ni anuncios. `/privacidad/` coincide con lo que hace el código (2 meses de conservación).
- Eventos clave `contacto` y `file_download` funcionando; GA4 vinculado a Search Console.
- Uso muy lejos del límite de Hobby (50 000 eventos/mes).

## Problemas

1. **Los parámetros de los eventos no se ven en los informes.** GA4 tiene 0 dimensiones personalizadas, así que `comando` (qué comando de la paleta) y `via` (de `contacto`) se reciben pero no aparecen en ningún informe. Arreglo: crear dimensiones de ámbito evento `comando` y `via`. No cambia qué datos se recogen.
2. **Tus propias visitas cuentan en las dos.** El filtro «Internal Traffic» de GA4 sigue en «Prueba» y sin reglas (la IP no es fija), y Vercel no filtra nada. En 7 días GA4 tiene 2 usuarios y uno es de Vigo. Arreglo sin depender de la IP: una marca en `localStorage` (p. ej. abriendo `/?yo`) que haga que Vercel descarte el envío con `beforeSend` y que GA4 mande `traffic_type: "internal"`; después, activar el filtro.
3. **Speed Insights sin instalar.** El panel está en «Get Started». Opcional: daría Core Web Vitals reales (`@vercel/speed-insights`), útil ahora que el móvil es el 43 %. Revisar el cupo de Hobby antes.
4. *(Menor)* En `/`, `/privacidad/` y la 404 el `<script type="module">` de la página queda después de `</html>`. Los navegadores lo ejecutan igual, pero el HTML no es válido.

## Decisiones que no cambio

- La conservación de 2 meses limita las exploraciones de GA4 a 2 meses, pero los informes estándar no se ven afectados y es lo que promete `/privacidad/`.
- No se pasa al modo de consentimiento «avanzado» (pings sin cookies): con este volumen GA4 no modela nada y en España es discutible.

## Arreglado el mismo día

- **1:** dimensiones personalizadas de evento «Comando» (`comando`) y «Vía de contacto» (`via`) creadas en GA4. Solo cuentan desde hoy: los eventos anteriores no las rellenan.
- **2:** marca `?yo` / `?yo=no` (commit `bd48a8e`, ADR «Excluir mis visitas de la analítica») y filtro «Internal Traffic» de GA4 pasado a **Activo**. El Chrome del PC ya está marcado. Falta abrir `https://samuelmartinez.dev/?yo` una vez en el móvil, el Mac y cualquier otro navegador que uses.
- 3 y 4 quedan como propuesta.
