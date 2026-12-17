// Configuración de la analítica: solo Vercel Web Analytics, sin cookies. Ver el ADR «Sin GA4: solo Vercel Web
// Analytics» y la página /privacidad/, que explica lo mismo a quien visita la web.
import { VERCEL_ENV } from "astro:env/server";

/**
 * Clave de localStorage que marca un navegador como tráfico interno (el del dueño de la web). Se pone abriendo
 * cualquier página con `?yo` y se quita con `?yo=no`. Con ella Vercel Web Analytics no envía nada. Ver el ADR
 * «Excluir mis visitas de la analítica».
 */
export const CLAVE_TRAFICO_INTERNO = "trafico-interno";

/** Vercel Web Analytics: sin cookies; solo en compilaciones de Vercel (en local su script daría 404). */
export const vercelAnalyticsActivo = Boolean(VERCEL_ENV);
