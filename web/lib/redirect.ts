// No "server-only": proxy imports this too.

// Made-up origin; a value that resolves elsewhere is not a path on this site.
const SAFE_BASE = "http://n";

export const getSafeRedirectPath = (value: unknown, fallback = "/") => {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;

  try {
    const url = new URL(value, SAFE_BASE);

    if (url.origin !== SAFE_BASE) return fallback;
    return url.pathname + url.search + url.hash;
  } catch {
    return fallback;
  }
};
