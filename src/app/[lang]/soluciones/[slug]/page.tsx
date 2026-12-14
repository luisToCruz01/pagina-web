import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { SectorTemplate } from "@/app/components/sections/SectorTemplate";
import { getLanding, LANDING_SLUGS } from "@/app/lib/landings-data";
import { asLocale, languageAlternates } from "@/app/lib/i18n";
import { SITE_URL, jsonLdString } from "@/app/lib/seo";

// Páginas de solución para búsquedas concretas (ver landings-data.ts).
export function generateStaticParams() {
  return LANDING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/soluciones/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const landing = getLanding(slug, asLocale(lang));
  if (!landing) return { title: "RDMD & Co." };
  return {
    title: `${landing.title} | RDMD & Co.`,
    description: landing.metaDescription,
    alternates: { canonical: `/${lang}/soluciones/${slug}`, languages: languageAlternates(`/soluciones/${slug}`) },
  };
}

export default async function LandingPage({ params }: PageProps<"/[lang]/soluciones/[slug]">) {
  const { lang, slug } = await params;
  const landing = getLanding(slug, asLocale(lang));
  if (!landing) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: landing.title,
        description: landing.metaDescription,
        url: `${SITE_URL}/${lang}/soluciones/${slug}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "República Dominicana" },
      },
      {
        "@type": "FAQPage",
        mainEntity: landing.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Nav />
      <main className="flex-1">
        <SectorTemplate sector={landing} />
      </main>
      <Footer />
    </>
  );
}
