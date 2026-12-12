import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { ServiceTemplate } from "@/app/components/sections/ServiceTemplate";
import { getService, SERVICE_SLUGS } from "@/app/lib/services-data";
import { asLocale, languageAlternates } from "@/app/lib/i18n";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/servicios/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const service = getService(slug, asLocale(lang));
  if (!service) return { title: "RDMD & Co." };
  return {
    title: `${service.title} — RDMD & Co.`,
    description: service.metaDescription,
    alternates: { canonical: `/${lang}/servicios/${slug}`, languages: languageAlternates(`/servicios/${slug}`) },
  };
}

export default async function ServicePage({ params }: PageProps<"/[lang]/servicios/[slug]">) {
  const { lang, slug } = await params;
  const service = getService(slug, asLocale(lang));
  if (!service) notFound();

  return (
    <>
      <Nav />
      <main className="flex-1">
        <ServiceTemplate service={service} />
      </main>
      <Footer />
    </>
  );
}
