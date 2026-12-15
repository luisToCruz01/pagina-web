import type { Metadata } from "next";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { DiagnosticForm } from "@/app/components/sections/DiagnosticForm";
import { Container } from "@/app/components/ui/Container";
import { asLocale, languageAlternates, type Copy } from "@/app/lib/i18n";

const META: Copy<{ title: string; description: string }> = {
  es: {
    title: "Diagnóstico gratuito — RDMD & Co.",
    description:
      "Responde 8 preguntas en 2 minutos y recibe por WhatsApp un diagnóstico de qué procesos de tu empresa conviene resolver primero.",
  },
  en: {
    title: "Free assessment — RDMD & Co.",
    description:
      "Answer 8 questions in 2 minutes and get an assessment on WhatsApp of which processes in your business are worth solving first.",
  },
  pt: {
    title: "Diagnóstico gratuito — RDMD & Co.",
    description:
      "Responda 8 perguntas em 2 minutos e receba pelo WhatsApp um diagnóstico de quais processos da sua empresa vale resolver primeiro.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/diagnostico">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return {
    title: META[lang].title,
    description: META[lang].description,
    alternates: { canonical: `/${lang}/diagnostico`, languages: languageAlternates("/diagnostico") },
  };
}

export default function DiagnosticoPage() {
  return (
    <>
      <Nav />
      <main className="relative isolate flex-1 overflow-hidden border-b border-rule">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "radial-gradient(ellipse 70% 60% at 75% 0%, rgba(200,151,59,0.08) 0%, transparent 65%)" }}
        />
        <Container className="min-h-[85svh] pb-[clamp(4rem,8vw,7rem)] pt-[clamp(7rem,12vw,10rem)]">
          <DiagnosticForm />
        </Container>
      </main>
      <Footer />
    </>
  );
}
