/**
 * Marca para la medición (capture/src/bench-router.ts): la portada ya se ve.
 * Corre solo en el navegador (afterNextRender).
 */
export const marcarListo = () => {
  const g = globalThis as { __listo?: number };
  g.__listo ??= performance.now();
};
