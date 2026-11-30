/**
 * Resolves an asset path (e.g. `/images/foo.jpg`) against the configured Vite
 * base URL, so the same data paths work in local dev (`/`) and under the
 * GitHub Pages sub-path (`/nawigator-boostrap/`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\//, '');
  return `${base}${clean}`;
}
