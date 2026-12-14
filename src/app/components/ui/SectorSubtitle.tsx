import Link from "next/link";
import type { Sector } from "@/app/lib/sectors-data";
import { localeHref, type Locale } from "@/app/lib/i18n";

// Subtítulo de un sector. Si el sector define `subtitleLink`, esa palabra enlaza a otro sector
// (ej. "clínicas" en servicios profesionales lleva a la página de clínicas privadas).
export function SectorSubtitle({ sector, lang }: { sector: Sector; lang: Locale }) {
  const link = sector.subtitleLink;
  const i = link ? sector.subtitle.indexOf(link.text) : -1;
  if (!link || i < 0) return <>{sector.subtitle}</>;
  return (
    <>
      {sector.subtitle.slice(0, i)}
      <Link
        href={localeHref(lang, `/sectores/${link.slug}`)}
        className="relative z-10 text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
      >
        {link.text}
      </Link>
      {sector.subtitle.slice(i + link.text.length)}
    </>
  );
}
