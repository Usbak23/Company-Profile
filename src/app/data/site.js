// Shared SEO constants. Child segments replace `openGraph` / `twitter`
// wholesale (Next merges metadata shallowly), so every page builds its
// social tags through `pageMetadata` to keep site name, image, locale and
// language alternates.

import { LOCALES, DEFAULT_LOCALE, localizePath } from "./i18n";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://agilix.id").replace(/\/$/, "");
export const SITE_NAME = "Agilix IT Solutions";

// Official profiles (tracking parameters stripped). Used in the footer and as schema.org `sameAs`.
export const SOCIAL = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/agilix-tech-solution/" },
  { name: "Instagram", url: "https://www.instagram.com/agilix.id/" },
];

const OG_LOCALE = { en: "en_US", id: "id_ID" };

export const ogImage = (lang, alt) => ({ url: `/og/${lang}`, width: 1200, height: 630, alt });

/**
 * @param lang  current language
 * @param path  unprefixed path, e.g. "/about"
 * @param title page title without the brand; omit for the home page
 * @param homeTitle full title used when `title` is omitted
 */
export function pageMetadata({ lang, title, homeTitle, description, path, images, type = "website" }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : homeTitle;
  const url = localizePath(lang, path);
  const pics = images || [ogImage(lang, fullTitle)];

  return {
    // Absolute so a parent layout's plain-string title never drops the brand suffix
    title: { absolute: fullTitle },
    description,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l, localizePath(l, path)])),
        "x-default": localizePath(DEFAULT_LOCALE, path),
      },
    },
    openGraph: {
      type,
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: pics,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: pics.map((i) => (typeof i === "string" ? i : i.url)),
    },
  };
}
