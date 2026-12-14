"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  CalendarCheck,
  FileText,
  Users,
  GitMerge,
  MessageSquare,
  Gauge,
  RefreshCw,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { Button } from "@/app/components/ui/Button";
import { ease } from "@/app/lib/motion";
import type { Sector } from "@/app/lib/sectors-data";
import { SectorSubtitle } from "@/app/components/ui/SectorSubtitle";
import { useLang } from "@/app/components/ui/LangProvider";
import { localeHref, type Copy } from "@/app/lib/i18n";

const COPY: Copy<{
  cta: string;
  challenges: string;
  solveEyebrow: string;
  solveTitle: string;
  seeService: string;
  closingTitle: string;
  closingBody: string;
  closingCta: string;
  all: string;
  faqTitle: string;
}> = {
  es: {
    cta: "Agenda tu diagnóstico",
    challenges: "Lo que enfrentan",
    solveEyebrow: "Cómo lo resolvemos",
    solveTitle: "Tus servicios, traducidos a tu operación",
    seeService: "Ver el servicio",
    closingTitle: "¿Listo para operar al nivel siguiente?",
    closingBody: "Agenda una llamada de 30 minutos. Sin costo. Si tu caso no es para nosotros, te lo decimos.",
    closingCta: "Agenda tu diagnóstico gratuito",
    all: "Ver todos los servicios",
    faqTitle: "Preguntas frecuentes",
  },
  en: {
    cta: "Book your assessment",
    challenges: "What they face",
    solveEyebrow: "How we solve it",
    solveTitle: "Our services, translated to your operation",
    seeService: "See the service",
    closingTitle: "Ready to operate at the next level?",
    closingBody: "Book a 30 minute call. Free. If your case is not a fit for us, we will tell you.",
    closingCta: "Book your free assessment",
    all: "See all services",
    faqTitle: "Frequently asked questions",
  },
  pt: {
    cta: "Agende seu diagnóstico",
    challenges: "O que enfrentam",
    solveEyebrow: "Como resolvemos",
    solveTitle: "Nossos serviços, traduzidos para a sua operação",
    seeService: "Ver o serviço",
    closingTitle: "Pronto para operar no próximo nível?",
    closingBody: "Agende uma conversa de 30 minutos. Sem custo. Se o seu caso não for para nós, dizemos.",
    closingCta: "Agende seu diagnóstico gratuito",
    all: "Ver todos os serviços",
    faqTitle: "Perguntas frequentes",
  },
};

const ICON_MAP: Record<string, LucideIcon> = {
  "calendar-check": CalendarCheck,
  "file-text": FileText,
  users: Users,
  "git-merge": GitMerge,
  "message-square": MessageSquare,
  gauge: Gauge,
  "refresh-cw": RefreshCw,
};

const CAL_URL = "https://cal.com/rdmdco/30min";

export function SectorTemplate({ sector }: { sector: Sector }) {
  const lang = useLang();
  const t = COPY[lang];
  return (
    <article>
      {/* === HERO === */}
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.outCinematic }}
            className="max-w-3xl"
          >
            <Eyebrow tone="accent">{sector.eyebrow}</Eyebrow>
            <h1
              className="mt-6 font-display font-light leading-[1.04] tracking-[-0.02em] text-fg"
              style={{ fontSize: "var(--text-h1)" }}
            >
              {sector.title}
            </h1>
            <p className="mt-7 max-w-2xl font-sans text-lg leading-relaxed text-fg-muted">
              <SectorSubtitle sector={sector} lang={lang} />
            </p>
            <div className="mt-9">
              <Button href={CAL_URL} external variant="primary">
                {t.cta}
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* === INTRO + RETOS === */}
      <section className="border-b border-rule">
        <Container className="py-section">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: ease.outCinematic }}
            className="max-w-3xl font-display text-2xl font-light leading-snug text-fg sm:text-[1.75rem]"
          >
            {sector.intro}
          </motion.p>

          <div className="mt-16">
            <Eyebrow>{t.challenges}</Eyebrow>
            <div className="mt-10 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {sector.challenges.map((c, i) => {
                const Icon = ICON_MAP[c.icon] ?? Plus;
                return (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: ease.outCinematic }}
                    className="bg-surface p-8 sm:p-10"
                  >
                    <Icon size={26} strokeWidth={1.4} className="text-accent" />
                    <h3 className="mt-6 font-display text-xl font-light leading-tight text-fg">
                      {c.title}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-fg-muted">
                      {c.body}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* === SOLUCIONES === */}
      <section className="border-b border-rule">
        <Container className="py-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: ease.outCinematic }}
            className="max-w-2xl"
          >
            <Eyebrow sparkle>{t.solveEyebrow}</Eyebrow>
            <h2
              className="mt-6 font-display font-light leading-[1.05] tracking-[-0.02em] text-fg"
              style={{ fontSize: "var(--text-h2)" }}
            >
              {t.solveTitle}
            </h2>
          </motion.div>

          <div className="mt-14 divide-y divide-rule border-t border-rule">
            {sector.solutions.map((sol, i) => (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: ease.outCinematic }}
                className="grid gap-6 py-10 md:grid-cols-12 md:gap-12"
              >
                <div className="md:col-span-5">
                  <h3 className="font-display text-2xl font-light leading-tight text-fg">
                    {sol.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="font-sans text-base leading-relaxed text-fg-muted">
                    {sol.body}
                  </p>
                  {sol.serviceSlug && (
                    <Link
                      href={localeHref(lang, `/servicios/${sol.serviceSlug}`)}
                      className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm text-accent transition-transform duration-300 hover:translate-x-1"
                    >
                      {t.seeService}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* === STAT === */}
      <section className="border-b border-rule">
        <Container className="py-[clamp(4rem,9vw,7rem)]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: ease.outCinematic }}
            className="mx-auto max-w-3xl text-center"
          >
            <p
              className="font-display font-light leading-none tracking-[-0.02em] text-accent"
              style={{ fontSize: "var(--text-stat)" }}
            >
              {sector.stat.value}
            </p>
            <p className="mx-auto mt-6 max-w-xl font-sans text-lg leading-relaxed text-fg-muted">
              {sector.stat.label}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* === PREGUNTAS FRECUENTES (páginas de /soluciones) === */}
      {sector.faqs && sector.faqs.length > 0 && (
        <section className="border-b border-rule">
          <Container className="py-section">
            <div className="grid gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <h2
                  className="font-display font-light leading-[1.05] tracking-[-0.02em] text-fg"
                  style={{ fontSize: "var(--text-h2)" }}
                >
                  {t.faqTitle}
                </h2>
              </div>
              <div className="divide-y divide-rule border-t border-rule md:col-span-8">
                {sector.faqs.map((f) => (
                  <details key={f.q} className="group py-6">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl font-light leading-snug text-fg [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus
                        size={20}
                        strokeWidth={1.4}
                        className="mt-1 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                      />
                    </summary>
                    <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-fg-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* === CTA CIERRE === */}
      <section>
        <Container className="py-[clamp(5rem,11vw,9rem)] text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: ease.outCinematic }}
          >
            <h2
              className="mx-auto max-w-[20ch] font-display font-light leading-[1.02] tracking-[-0.02em] text-fg"
              style={{ fontSize: "var(--text-display)" }}
            >
              {t.closingTitle}
            </h2>
            <p className="mx-auto mt-7 max-w-xl font-sans text-lg leading-relaxed text-fg-muted">
              {t.closingBody}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={CAL_URL} external variant="primary">
                {t.closingCta}
              </Button>
              <Button href={localeHref(lang, "/servicios")} variant="secondary">
                {t.all}
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </article>
  );
}
