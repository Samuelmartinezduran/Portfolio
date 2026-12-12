# Null, la mascota

Un diablillo negro sin magia: cuernos, ojos rojos, un colmillo, cola en punta y una cadena de plata con una chapa
que lleva ∅. En programación, `null` es «no hay nada», así que vive en la 404 y saluda junto al «Escríbeme».

Es un personaje original. Comparte el tipo con otros diablillos (pequeño, negro, cuernos, ojos rojos), que no es
de nadie, pero no copia los rasgos de ningún personaje concreto. Ver el ADR «Null, una mascota propia».

## Dónde sale

| Archivo | Dónde | Pose |
|---|---|---|
| `src/assets/null/null-saludo.webp` | Contacto (todas las páginas) e imagen para redes | Saludando |
| `src/assets/null/null-brazos-cruzados.webp` | 404 | Brazos cruzados, cuerpo de humo |
| `public/favicon.svg` (y sus PNG) | Pestaña del navegador | Solo la cabeza, dibujada a mano en SVG |

Como mucho en dos o tres sitios a la vez: es un detalle, no un asistente que aparece en pantalla.

## Cómo se hizo

Nano Banana 3 (`gemini-nano-banana-3`, Google AI Studio) el 12/12/2026, a 1K y 1:1, sin referencias, con el
script `scripts/generate_scene.py` de `proyecto_personaje` (`--provider google --refs` vacío). Unos 3,4 céntimos por
imagen. Los cuatro bocetos están en esta carpeta, reducidos a 640 px:

- `null-boceto-a1.webp` y `null-boceto-a2.webp`: de pie, saludando. **a2** es el de la web.
- `null-boceto-b1.webp` y `null-boceto-b2.webp`: de brazos cruzados y cuerpo de humo. **b2** es el de la web.

Instrucciones comunes:

> Original mascot character design for a personal web developer portfolio, not based on any existing character.
> The mascot is named Null: a small chibi imp about two heads tall with a soft rounded body of pure matte black
> ink, two short curved horns, narrow slanted glowing red eyes, one small white fang in a confident half grin,
> short stubby arms and legs, and a thin tail ending in a small red spade tip. He wears a thin silver chain
> necklace with a small round silver tag engraved with the empty set symbol. Clean bold flat 2D vector sticker
> illustration with a thick clean light silver-grey outline around the whole silhouette, flat colours only
> (black, light silver grey, one vivid red, off-white), no gradients, no texture, no text, no lettering, no
> background scenery.

Y la pose de cada uno:

- **a:** «Full body, three-quarter front view, standing, one hand raised in a small casual wave. Centered with
  generous margin on a flat solid pure green chroma key background, no shadow, no ground.»
- **b:** «His lower body tapers into a few sharp jagged ink wisps instead of legs, as if he were made of dark smoke
  that cancels magic. Full body, front view, floating, arms crossed, smug look. Centered with generous margin on a
  flat solid pure green chroma key background, no shadow, no ground.»

El fondo verde se quita con un recorte por color (lo verde sale transparente y el borde pierde el reflejo verde) y
se guarda en WebP con transparencia. Astro lo sirve a 1× y 2× (8 y 22 KB).

Para una pose nueva: las mismas instrucciones, otra pose, y el boceto elegido como referencia para que salga el
mismo personaje.
