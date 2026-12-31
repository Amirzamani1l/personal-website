/**
 * Prefix a public/ asset path with the configured basePath so assets
 * resolve both in dev (no basePath) and in the GitHub Pages static
 * export (BASE_PATH=/personal-website). Raw <img>/<a> tags do not get
 * basePath applied automatically the way next/link does.
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
