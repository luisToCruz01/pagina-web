"use client";

import * as motion from "motion/react-client";
import { Container } from "@/app/components/ui/Container";
import { Button } from "@/app/components/ui/Button";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { fadeUp, ease } from "@/app/lib/motion";
import { useLang } from "@/app/components/ui/LangProvider";
import { localeHref, type Copy } from "@/app/lib/i18n";

const COPY: Copy<{ eyebrow: string; heading: string; lead: string; cta: string; whatsapp: string; note: string }> = {
  es: {
    eyebrow: "Última parada",
    heading: "¿Listo para dejar de hacerlo todo manual?",
    lead: "Responde 8 preguntas en 2 minutos y te enviamos por WhatsApp qué conviene resolver primero en tu empresa. Sin costo. Sin compromiso.",
    cta: "Haz tu diagnóstico gratis",
    whatsapp: "Escríbenos en WhatsApp",
    note: "Cupos limitados por mes",
  },
  en: {
    eyebrow: "Last stop",
    heading: "Ready to stop doing everything by hand?",
    lead: "Answer 8 questions in 2 minutes and we will send you on WhatsApp what is worth solving first in your business. Free. No commitment.",
    cta: "Get your free assessment",
    whatsapp: "Message us on WhatsApp",
    note: "Limited spots each month",
  },
  pt: {
    eyebrow: "Última parada",
    heading: "Pronto para parar de fazer tudo à mão?",
    lead: "Responda 8 perguntas em 2 minutos e enviamos pelo WhatsApp o que vale resolver primeiro na sua empresa. Sem custo. Sem compromisso.",
    cta: "Faça seu diagnóstico grátis",
    whatsapp: "Fale conosco no WhatsApp",
    note: "Vagas limitadas por mês",
  },
};

export function CtaClosing() {
  const lang = useLang();
  const t = COPY[lang];
  return (
    <section id="contacto" className="border-t border-rule">
      <Container className="pb-[clamp(6rem,12vw,10rem)] pt-[clamp(3rem,6vw,5rem)] text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <Eyebrow>{t.eyebrow}</Eyebrow>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: ease.outCinematic, delay: 0.1 }}
          className="mx-auto mt-8 max-w-[20ch] font-display font-light leading-[1.02] tracking-[-0.02em] text-fg"
          style={{ fontSize: "var(--text-display)" }}
        >
          {t.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: ease.outCinematic, delay: 0.3 }}
          className="mx-auto mt-8 max-w-xl font-sans text-lg leading-relaxed text-fg-muted"
        >
          {t.lead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            href={localeHref(lang, "/diagnostico")}
            variant="primary"
          >
            {t.cta}
          </Button>
          <Button
            href="https://wa.me/18299056168"
            external
            variant="secondary"
          >
            {t.whatsapp}
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 font-sans text-xs uppercase tracking-[0.2em] text-fg-faint"
        >
          {t.note}
        </motion.p>
      </Container>
    </section>
  );
}
