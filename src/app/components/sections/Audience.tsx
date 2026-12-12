"use client";

import * as motion from "motion/react-client";
import { Container } from "@/app/components/ui/Container";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { fadeUp, stagger, staggerItem } from "@/app/lib/motion";
import { useLang } from "@/app/components/ui/LangProvider";
import type { Copy } from "@/app/lib/i18n";

const COPY: Copy<{ heading: string; eyebrow: string; profiles: { title: string; body: string }[] }> = {
  es: {
    heading: "¿Tu negocio está listo para automatizar?",
    eyebrow: "Para quien construimos",
    profiles: [
      {
        title: "Empresas que quieren escalar",
        body: "Sin contratar más personal operativo. Empresas de 12 a 50 personas que facturan entre $300K y $3M USD al año y quieren crecer sin que el equipo se rompa.",
      },
      {
        title: "Negocios con procesos repetitivos",
        body: "Operaciones que consumen horas valiosas cada día y que se pueden delegar a un sistema.",
      },
      {
        title: "Empresas en crecimiento",
        body: "Que necesita automatizar atención, logística y seguimiento sin perder calidad.",
      },
    ],
  },
  en: {
    heading: "Is your business ready to automate?",
    eyebrow: "Who we build for",
    profiles: [
      {
        title: "Companies ready to scale",
        body: "Without hiring more operations staff. Teams of 12 to 50 people with $300K to $3M USD in annual revenue that want to grow without burning out their team.",
      },
      {
        title: "Businesses with repetitive processes",
        body: "Operations that eat up valuable hours every day and can be handed off to a system.",
      },
      {
        title: "Growing companies",
        body: "That need to automate customer service, logistics and follow-up without losing quality.",
      },
    ],
  },
  pt: {
    heading: "Seu negócio está pronto para automatizar?",
    eyebrow: "Para quem construímos",
    profiles: [
      {
        title: "Empresas que querem escalar",
        body: "Sem contratar mais pessoal operacional. Empresas de 12 a 50 pessoas que faturam entre US$ 300 mil e US$ 3 milhões por ano e querem crescer sem sobrecarregar a equipe.",
      },
      {
        title: "Negócios com processos repetitivos",
        body: "Operações que consomem horas valiosas todos os dias e podem ser delegadas a um sistema.",
      },
      {
        title: "Empresas em crescimento",
        body: "Que precisam automatizar atendimento, logística e acompanhamento sem perder qualidade.",
      },
    ],
  },
};

export function Audience() {
  const t = COPY[useLang()];
  return (
    <section className="border-t border-rule">
      <Container className="py-section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            className="font-display font-light leading-[1.05] tracking-[-0.02em] text-fg"
            style={{ fontSize: "var(--text-h1)" }}
          >
            {t.heading}
          </h2>
          <div className="mt-8 flex justify-center">
            <Eyebrow tone="accent">{t.eyebrow}</Eyebrow>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mt-16 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3"
        >
          {t.profiles.map((profile, i) => (
            <motion.article
              key={i}
              variants={staggerItem}
              className="relative bg-surface p-8 sm:p-10"
            >
              <h3 className="font-display text-2xl font-light leading-tight text-fg">
                {profile.title}
              </h3>
              <p className="mt-4 font-sans text-sm leading-relaxed text-fg-muted">
                {profile.body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
