/**
 * Prefija una ruta interna con el `base` configurado en astro.config.mjs.
 *
 * - Rutas absolutas ("/about") → "/daniel/about"
 * - Anchors ("#main"), externos ("https://", "tel:", "mailto:") → sin cambios
 *
 * Usa import.meta.env.BASE_URL que Astro resuelve automáticamente
 * ( vale "/" en dev y "/daniel/" en producción con base:'/daniel' ).
 */
export function link(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
