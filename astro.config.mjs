// @ts-check
import { defineConfig, envField } from "astro/config";

// Web estática: Astro genera el HTML al compilar. Vercel la sirve tal cual (preset «Astro», salida en dist/).
// Ver ADR «Astro en lugar de Vite con prerender propio».
export default defineConfig({
  site: "https://samuelmartinez.dev",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // CSP: Astro pone en cada página un <meta> con los hashes de sus scripts y estilos en línea. Los atributos
  // `style` (view-transition-name, posiciones de las letras caídas…) van aparte, en style-src-attr. GA4 solo se
  // carga con consentimiento y desde googletagmanager.com; Vercel Analytics y la tarjeta de Spotify (api/sonando.js)
  // son del propio dominio. frame-ancestors no vale en un <meta>: va como cabecera en vercel.json.
  security: {
    csp: {
      scriptDirective: { resources: ["'self'", "https://www.googletagmanager.com"] },
      styleDirective: { resources: ["'self'", { kind: "attribute", resource: "'unsafe-inline'" }] },
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
        "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "font-src 'self' data:",
        "media-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
  env: {
    schema: {
      // Lo define Vercel al compilar: "production", "preview" o "development". Vacío fuera de Vercel.
      // Decide si se cargan Vercel Web Analytics (cualquier compilación en Vercel) y GA4 (solo producción).
      VERCEL_ENV: envField.string({ context: "server", access: "public", optional: true }),
      // Solo para `npm run prueba:navegador`: compila con un ID de GA4 falso. Nunca se define en Vercel.
      GA_ID_PRUEBA: envField.string({ context: "server", access: "public", optional: true }),
    },
  },
});
