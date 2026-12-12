import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { SectorTemplate } from "@/app/components/sections/SectorTemplate";
import { getSector, SECTOR_SLUGS } from "@/app/lib/sectors-data";
import { asLocale, languageAlternates } from "@/app/lib/i18n";

export function generateStaticParams() {
  return SECTOR_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/sectores/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const sector = getSector(slug, asLocale(lang));
  if (!sector) return { title: "RDMD & Co." };
  return {
    title: `${sector.title} — RDMD & Co.`,
    description: sector.metaDescription,
    alternates: { canonical: `/${lang}/sectores/${slug}`, languages: languageAlternates(`/sectores/${slug}`) },
  };
}

export default async function SectorPage({ params }: PageProps<"/[lang]/sectores/[slug]">) {
  const { lang, slug } = await params;
  const sector = getSector(slug, asLocale(lang));
  if (!sector) notFound();

  return (
    <>
      <Nav />
      <main className="flex-1">
        <SectorTemplate sector={sector} />
      </main>
      <Footer />
    </>
  );
}
