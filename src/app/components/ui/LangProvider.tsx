"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, localeHref, type Locale } from "@/app/lib/i18n";

const LangContext = createContext<Locale>(DEFAULT_LOCALE);

export function LangProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Locale {
  return useContext(LangContext);
}

// Enlaces internos con el prefijo del idioma actual
export function useLocaleHref() {
  const lang = useLang();
  return (href: string) => localeHref(lang, href);
}
