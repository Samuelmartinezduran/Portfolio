# Analítica: ¿merece la pena GA4? (17/12/2026)

Periodo: GA4 del 19/11 al 16/12/2026 (28 días); Vercel Web Analytics, últimos 30 días. Leído en los paneles desde
el navegador, sin cambiar nada.

| | Vercel Web Analytics (todo el mundo, sin cookies) | GA4 (solo quien acepta) |
|---|---|---|
| Visitantes | 74 | 12 |
| Páginas vistas | 139 | 54 |
| Rebote | 61 % | — |
| Origen | Instagram 5, Gemini 2, Google 2, Facebook 2 | Directo 23 sesiones, asistentes de IA 8, redes sociales 5 |
| Páginas | Portada 71, Deep Prep 5, agenteval 3, asistente 2 | — |
| Países | España 69 %, EE. UU. 20 % | — |
| Clics en el correo | no lo mide | 4 (3 personas) |
| Descargas del CV | no lo mide | 4 (4 personas) |
| `saltar_animacion` / enlaces externos | — | 3 / 2 |
| `abrir_paleta` / `comando` | — | 0 / 0 |

## Conclusiones

1. GA4 ve a 1 de cada 6 visitantes: el resto rechaza o ignora el aviso. Para contar visitas sobra; Vercel lo hace
   con todos.
2. Lo único que solo daba GA4 eran el correo y el CV, que son las dos señales que importan en un portfolio. Con la
   muestra (solo quien acepta) la cifra real es mayor. No se comprobó si alguno fue de Samuel probando.
3. La paleta no la usó nadie: sus eventos no aportaban.
4. Casi nadie pasa de la portada: de 74 visitantes, 71 ven la portada y 10 abren una página de proyecto. Es lo que más
   pesa de todo el análisis.
5. El 20 % de EE. UU. son seguramente bots y agentes (también los que revisaron la web el 17/12).
6. Los asistentes de IA ya traen visitas (Gemini; 8 sesiones en GA4): `llms.txt` funciona.

## Decisión

Samuel eligió quitar GA4 sin más (opción A) y dejar pendiente medir el correo y el CV sin cookies (opción B, por
ejemplo con Umami Cloud). Ver el ADR «Sin GA4: solo Vercel Web Analytics».
