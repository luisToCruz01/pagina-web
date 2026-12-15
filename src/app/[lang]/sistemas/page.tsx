import type { Metadata } from "next";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { SolutionsGrid } from "@/app/components/sections/SolutionsGrid";
import { CtaClosing } from "@/app/components/sections/CtaClosing";
import { Container } from "@/app/components/ui/Container";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { Button } from "@/app/components/ui/Button";
import { asLocale, languageAlternates, localeHref, type Copy } from "@/app/lib/i18n";

const COPY: Copy<{
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  talk: string;
  custom: string;
  systemsLabel: string;
  systemsBody: string;
  servicesLabel: string;
  servicesBody: string;
  servicesLink: string;
  note: string;
}> = {
  es: {
    title: "Sistemas llave en mano — RDMD & Co.",
    description:
      "Sistemas de automatización con precio fijo y entrega en días para empresas pequeñas: leads, atención al cliente, reportes, documentos, nutrición y reactivación.",
    eyebrow: "Sistemas llave en mano",
    heading: "Resultados desde el día uno, con precio cerrado",
    lead: "Para empresas pequeñas que quieren un sistema funcionando rápido, sin un proyecto de consultoría. Pago único, alcance definido, entrega en días. Eliges la solución, la construimos, la pones a trabajar.",
    talk: "Haz tu diagnóstico gratis",
    custom: "¿Necesitas algo a medida?",
    systemsLabel: "Sistemas (esta página)",
    systemsBody: "Producto con precio fijo. Resuelven un problema concreto y entran a operar en días. Ideales si sabes exactamente qué necesitas y lo quieres rápido.",
    servicesLabel: "Servicios a medida",
    servicesBody: "Consultoría que diseña y construye una solución específica para tu operación. Cotización tras un diagnóstico. Para retos más grandes o particulares.",
    servicesLink: "Ver servicios",
    note: "Todas las soluciones incluyen onboarding guiado y soporte post-entrega de 15 días.",
  },
  en: {
    title: "Turnkey systems — RDMD & Co.",
    description:
      "Fixed price automation systems delivered in days for small businesses: leads, customer service, reporting, documents, nurturing and reactivation.",
    eyebrow: "Turnkey systems",
    heading: "Results from day one, at a fixed price",
    lead: "For small businesses that want a system running fast, without a consulting project. One-time payment, defined scope, delivered in days. You choose the solution, we build it, you put it to work.",
    talk: "Get your free assessment",
    custom: "Need something custom?",
    systemsLabel: "Systems (this page)",
    systemsBody: "Fixed price products. They solve one concrete problem and start running in days. Ideal if you know exactly what you need and want it fast.",
    servicesLabel: "Custom services",
    servicesBody: "Consulting that designs and builds a specific solution for your operation. Quoted after an assessment. For bigger or more particular challenges.",
    servicesLink: "See services",
    note: "Every solution includes guided onboarding and 15 days of post delivery support.",
  },
  pt: {
    title: "Sistemas prontos — RDMD & Co.",
    description:
      "Sistemas de automação com preço fixo e entrega em dias para pequenas empresas: leads, atendimento ao cliente, relatórios, documentos, nutrição e reativação.",
    eyebrow: "Sistemas prontos",
    heading: "Resultados desde o primeiro dia, com preço fechado",
    lead: "Para pequenas empresas que querem um sistema funcionando rápido, sem um projeto de consultoria. Pagamento único, escopo definido, entrega em dias. Você escolhe a solução, nós construímos, você coloca para trabalhar.",
    talk: "Faça seu diagnóstico grátis",
    custom: "Precisa de algo sob medida?",
    systemsLabel: "Sistemas (esta página)",
    systemsBody: "Produtos com preço fixo. Resolvem um problema concreto e começam a operar em dias. Ideais se você sabe exatamente o que precisa e quer rápido.",
    servicesLabel: "Serviços sob medida",
    servicesBody: "Consultoria que desenha e constrói uma solução específica para a sua operação. Orçamento após um diagnóstico. Para desafios maiores ou mais particulares.",
    servicesLink: "Ver serviços",
    note: "Todas as soluções incluem onboarding guiado e 15 dias de suporte pós-entrega.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/sistemas">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return {
    title: COPY[lang].title,
    description: COPY[lang].description,
    alternates: { canonical: `/${lang}/sistemas`, languages: languageAlternates("/sistemas") },
  };
}

export default async function SistemasPage({ params }: PageProps<"/[lang]/sistemas">) {
  const lang = asLocale((await params).lang);
  const t = COPY[lang];
  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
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
              <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Button href={localeHref(lang, "/diagnostico")} variant="primary">
                  {t.talk}
                </Button>
                <Button href={localeHref(lang, "/servicios")} variant="secondary">
                  {t.custom}
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* Distinción servicios vs sistemas */}
        <section className="border-b border-rule">
          <Container className="py-[clamp(3rem,6vw,5rem)]">
            <div className="grid gap-px bg-rule sm:grid-cols-2">
              <div className="bg-surface p-8 sm:p-10">
                <Eyebrow tone="accent">{t.systemsLabel}</Eyebrow>
                <p className="mt-5 font-sans text-base leading-relaxed text-fg-muted">
                  {t.systemsBody}
                </p>
              </div>
              <div className="bg-surface p-8 sm:p-10">
                <Eyebrow tone="muted">{t.servicesLabel}</Eyebrow>
                <p className="mt-5 font-sans text-base leading-relaxed text-fg-muted">
                  {t.servicesBody}{" "}
                  <a href={localeHref(lang, "/servicios")} className="text-accent underline-offset-4 hover:underline">
                    {t.servicesLink}
                  </a>
                  .
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Grid de sistemas */}
        <section className="relative isolate overflow-hidden border-b border-rule">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 80% 0%, rgba(200, 151, 59, 0.06), transparent 70%)",
            }}
          />
          <Container className="py-section">
            <SolutionsGrid />
            <p className="mt-10 font-sans text-xs uppercase tracking-[0.2em] text-fg-faint">
              {t.note}
            </p>
          </Container>
        </section>

        <CtaClosing />
      </main>
      <Footer />
    </>
  );
}
