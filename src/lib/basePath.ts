/** Base path for GitHub Pages (e.g. /Saff-sponsor-title). Empty string for local dev. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

export function appPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${basePath}${withSlash}`;
}

/** Full Title Sponsor proposal on GitHub Pages. */
export const FULL_PROPOSAL_URL =
  "https://wingsuiter101.github.io/Saff-sponsor-title/full/";
