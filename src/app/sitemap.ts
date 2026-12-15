import type { MetadataRoute } from "next";
import { LOCALES, type Locale } from "@/app/lib/i18n";
import { SITE_URL } from "@/app/lib/seo";
import { ARTICLES } from "@/app/lib/blog-data";
import { articleLocales } from "@/app/lib/blog-i18n";
import { SERVICE_SLUGS } from "@/app/lib/services-data";
import { SECTOR_SLUGS } from "@/app/lib/sectors-data";
import { LANDING_SLUGS } from "@/app/lib/landings-data";

// Una entrada por idioma de cada página, con sus versiones en los otros idiomas (hreflang)
function entries(path: string, locales: readonly Locale[], opts: { lastModified?: string; priority: number }) {
  const suffix = path === "/" ? "" : path;
  const languages = Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${suffix}`]));
  return locales.map((l) => ({
    url: `${SITE_URL}/${l}${suffix}`,
    lastModified: opts.lastModified,
    priority: l === "es" ? opts.priority : opts.priority - 0.1,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entries("/", LOCALES, { priority: 1 }),
    ...["/servicios", "/sistemas", "/sectores", "/casos", "/blog", "/diagnostico"].flatMap((p) => entries(p, LOCALES, { priority: 0.8 })),
    ...SERVICE_SLUGS.flatMap((s) => entries(`/servicios/${s}`, LOCALES, { priority: 0.7 })),
    ...SECTOR_SLUGS.flatMap((s) => entries(`/sectores/${s}`, LOCALES, { priority: 0.7 })),
    ...LANDING_SLUGS.flatMap((s) => entries(`/soluciones/${s}`, LOCALES, { priority: 0.8 })),
    ...ARTICLES.flatMap((a) =>
      entries(`/blog/${a.slug}`, articleLocales(a.slug), { lastModified: a.dateISO, priority: 0.6 }),
    ),
  ];
}
