export const SITE_ORIGIN = "https://holy-script.github.io";

const rawBase = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

/**
 * Canonical site URL evaluated with trailing slash.
 * - Root repo (holy-script/holy-script.github.io): "https://holy-script.github.io/"
 * - Subpath repo (holy-script/holyscript): "https://holy-script.github.io/holyscript/"
 */
export const SITE_URL = `${SITE_ORIGIN}${rawBase}/`;
export const SITE_DISPLAY_HOST = rawBase
  ? `holy-script.github.io${rawBase}`
  : "holy-script.github.io";
export const LINKS_URL = `${SITE_URL}links/`;
export const LINKS_DISPLAY = `${SITE_DISPLAY_HOST}/links`;
