"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, localizePath } from "../data/i18n";

const LanguageContext = createContext(DEFAULT_LOCALE);

export function LanguageProvider({ lang, children }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}

/** Current language plus `href`, which turns "/about" into the link for that language. */
export function useLanguage() {
  const lang = useContext(LanguageContext);
  return { lang, href: (path) => localizePath(lang, path) };
}
