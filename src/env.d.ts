// Globales que usan los scripts de las páginas.
interface Window {
  /** Lo lee el componente de Vercel Web Analytics; lo define Cabeza.astro si el navegador es tráfico interno. */
  webAnalyticsBeforeSend?: (evento: unknown) => unknown;
}
