// English is served without a prefix (/about); Indonesian lives under /id (/id/about).
// next.config.mjs rewrites unprefixed paths to the /en route segment internally.

export const LOCALES = ["en", "id"];
export const DEFAULT_LOCALE = "en";

export const hasLocale = (value) => LOCALES.includes(value);

/** "/about" + "id" -> "/id/about"; "/" + "id" -> "/id"; English stays unprefixed. */
export function localizePath(lang, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** "/id/about" -> "/about"; "/about" -> "/about". */
export function stripLocale(pathname = "/") {
  const match = pathname.match(/^\/(en|id)(?=\/|$)/);
  if (!match) return pathname || "/";
  return pathname.slice(match[0].length) || "/";
}
