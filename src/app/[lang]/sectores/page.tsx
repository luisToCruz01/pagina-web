import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { CtaClosing } from "@/app/components/sections/CtaClosing";
import { Container } from "@/app/components/ui/Container";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { getSectors } from "@/app/lib/sectors-data";
import { SectorSubtitle } from "@/app/components/ui/SectorSubtitle";
import { asLocale, languageAlternates, localeHref, type Copy } from "@/app/lib/i18n";

const COPY: Copy<{ title: string; description: string; eyebrow: string; heading: string; lead: string; more: string }> = {
  es: {
    title: "Sectores — RDMD & Co.",
    description:
      "Automatización especializada por sector: clínicas privadas, servicios profesionales y e-commerce, desde República Dominicana.",
    eyebrow: "Sectores",
    heading: "A quién servimos",
    lead: "Trabajamos con empresas pequeñas y medianas desde República Dominicana. Nos especializamos en clínicas privadas, y las mismas soluciones sirven a cualquier negocio con procesos manuales que repetir.",
    more: "Ver el sector",
  },
  en: {
    title: "Industries — RDMD & Co.",
    description: "Automation specialized by industry: private clinics, professional services and e-commerce, based in the Dominican Republic.",
    eyebrow: "Industries",
    heading: "Who we serve",
    lead: "We work with small and midsize businesses from the Dominican Republic. We specialize in private clinics, and the same solutions serve any business with manual processes to repeat.",
    more: "See the industry",
  },
  pt: {
    title: "Setores — RDMD & Co.",
    description: "Automação especializada por setor: clínicas privadas, serviços profissionais e e-commerce, a partir da República Dominicana.",
    eyebrow: "Setores",
    heading: "A quem atendemos",
    lead: "Trabalhamos com pequenas e médias empresas a partir da República Dominicana. Somos especializados em clínicas privadas, e as mesmas soluções servem a qualquer negócio com processos manuais repetitivos.",
    more: "Ver o setor",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/sectores">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return {
    title: COPY[lang].title,
    description: COPY[lang].description,
    alternates: { canonical: `/${lang}/sectores`, languages: languageAlternates("/sectores") },
  };
}

export default async function SectorsIndexPage({ params }: PageProps<"/[lang]/sectores">) {
  const lang = asLocale((await params).lang);
  const t = COPY[lang];
  const SECTORS = getSectors(lang);
  return (
    <>
      <Nav />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-rule">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 75% 0%, rgba(200,151,59,0.10) 0%, transparent 65%)",
            }}
          />
          <Container className="pb-[clamp(4rem,8vw,7rem)] pt-[clamp(7rem,12vw,10rem)]">
            <div className="max-w-3xl">
              <Eyebrow tone="accent">{t.eyebrow}</Eyebrow>
              <h1
                className="mt-6 font-display font-light leading-[1.04] tracking-[-0.02em] text-fg"
                style={{ fontSize: "var(--text-h1)" }}
              >
                {t.heading}
              </h1>
              <p className="mt-7 max-w-2xl font-sans text-lg leading-relaxed text-fg-muted">
                {t.lead}
              </p>
            </div>
          </Container>
        </section>

        <section className="border-b border-rule">
          <Container className="py-section">
            <div className="grid gap-px bg-rule sm:grid-cols-3">
              {SECTORS.map((sector, i) => (
                <div
                  key={sector.slug}
                  className="group relative flex flex-col justify-between overflow-hidden bg-surface p-8 transition-colors duration-500 hover:bg-surface-raised sm:p-10"
                >
                  {/* Enlace que cubre toda la tarjeta; deja espacio para enlaces internos (z-10) */}
                  <Link
                    href={localeHref(lang, `/sectores/${sector.slug}`)}
                    aria-label={sector.title}
                    className="absolute inset-0 z-0"
                  />
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-y-100"
                  />
                  <div>
                    <span className="font-sans text-xs font-medium tracking-[0.28em] text-fg-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-6 font-display text-2xl font-light leading-tight text-fg">
                      {sector.title}
                    </h2>
                    <p className="mt-4 font-sans text-sm leading-relaxed text-fg-muted">
                      <SectorSubtitle sector={sector} lang={lang} />
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-1.5 font-sans text-sm text-accent transition-transform duration-300 group-hover:translate-x-1">
                    {t.more}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <CtaClosing />
      </main>
      <Footer />
    </>
  );
}
