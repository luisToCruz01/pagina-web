// Idiomas del sitio. Las rutas van con prefijo: /es, /en, /pt (ver src/proxy.ts).

export const LOCALES = ["es", "en", "pt"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const LOCALE_LABELS: Record<Locale, string> = { es: "Español", en: "English", pt: "Português" };

// Texto por idioma, junto al componente que lo usa
export type Copy<T> = Record<Locale, T>;

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

// Para params de ruta: el layout ya devuelve 404 si el idioma no existe
export function asLocale(value: string): Locale {
  return hasLocale(value) ? value : DEFAULT_LOCALE;
}

// Idioma por país (cabecera x-vercel-ip-country): EE. UU. y Canadá en inglés, Brasil en portugués,
// el resto de América en español. Otros países: idioma del navegador.
const COUNTRY_LOCALE: Record<string, Locale> = { US: "en", CA: "en", BR: "pt" };
const AMERICAS_ES = [
  "MX", "GT", "SV", "HN", "NI", "CR", "PA", "CU", "DO", "PR", "CO", "VE", "EC", "PE", "BO", "CL", "AR", "UY", "PY",
];

export function localeFromCountry(country: string | null | undefined): Locale | null {
  if (!country) return null;
  const c = country.toUpperCase();
  if (COUNTRY_LOCALE[c]) return COUNTRY_LOCALE[c];
  if (AMERICAS_ES.includes(c) || c === "ES") return "es";
  if (c === "PT") return "pt";
  return null;
}

// Buscadores y vistas previas de redes: reciben la versión por defecto (español) en la raíz
const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|linkedin|embedly|preview/i;
export function isBot(userAgent: string | null | undefined): boolean {
  return !!userAgent && BOT_UA.test(userAgent);
}

export function localeFromAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  const langs = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of langs) if (hasLocale(lang)) return lang;
  return null;
}

// "/blog" -> "/en/blog", "/#casos" -> "/en#casos". Enlaces externos y anclas sueltas no cambian.
export function localeHref(lang: Locale, href: string): string {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${lang}`;
  if (href.startsWith("/#")) return `/${lang}${href.slice(1)}`;
  return `/${lang}${href}`;
}

// Misma ruta en otro idioma: "/en/blog/x" -> "/pt/blog/x"
export function switchLocalePath(pathname: string, lang: Locale): string {
  const parts = pathname.split("/");
  if (parts[1] && hasLocale(parts[1])) parts[1] = lang;
  else parts.splice(1, 0, lang);
  return parts.join("/") || `/${lang}`;
}

// hreflang para metadata: { es: "/es/blog", en: "/en/blog", pt: "/pt/blog", "x-default": "/es/blog" }
// locales: idiomas en los que existe la página (por defecto, los tres)
export function languageAlternates(path: string, locales: readonly Locale[] = LOCALES): Record<string, string> {
  const suffix = path === "/" ? "" : path;
  return {
    ...Object.fromEntries(locales.map((l) => [l, `/${l}${suffix}`])),
    "x-default": `/${DEFAULT_LOCALE}${suffix}`,
  };
}
