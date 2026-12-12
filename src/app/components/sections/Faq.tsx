"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/app/lib/cn";
import { useLang } from "@/app/components/ui/LangProvider";
import type { Copy } from "@/app/lib/i18n";

// Seccion copiada del codigo de "FAQs Section" de la referencia Xirex (plantilla con licencia).
// Valores de Xirex: padding 120px, contenedor 1200px en dos columnas de 600px. Izquierda (pr 40,
// space-between): titulo de 2 lineas a 64px arriba; abajo descripcion de 440px (16/20.8, 60%) y
// boton "talk to our team" (padding 12/16, gap 8, subrayado de 1px, linea de acento que crece y
// flecha doble que se desliza). Derecha: preguntas con padding 20/16, linea inferior #1f1f1f;
// la activa lleva numero en acento (RDMD quito el borde de la abierta y el icono "+");
// respuesta de 440px (14/18.2, 60%) con 40px de espacio arriba. La primera viene abierta.
// Cambios RDMD: textos y respuestas propias, dorado, Cormorant/DM Sans, boton a Cal.com.

type QA = { q: string; a: string };

const COPY: Copy<{ faqs: QA[]; talk: string; heading: [string, string]; lead: string; still: string }> = {
  es: {
    faqs: [
      {
        q: "¿Con qué tipo de empresas trabajan?",
        a: "Con empresas pequeñas y medianas, de 12 a 50 personas, donde el fundador ya carga con demasiada operación. Nos especializamos en clínicas privadas, pero cualquier negocio con procesos manuales y repetitivos puede aprovecharlo.",
      },
      {
        q: "¿Necesitamos experiencia previa con automatización?",
        a: "No. Hacemos el diagnóstico, construimos el sistema y capacitamos a tu equipo para usarlo. Solo necesitas saber qué tarea les quita más tiempo, y si no lo tienes claro, lo encontramos juntos en el diagnóstico.",
      },
      {
        q: "¿Se conectan con los sistemas que ya usamos?",
        a: "Sí. Conectamos las herramientas que tu equipo ya usa: CRM, WhatsApp, correo, hojas de cálculo, Shopify, plataformas de anuncios y más. No hace falta cambiar de herramientas para empezar.",
      },
      {
        q: "¿Cuánto tarda un proyecto?",
        a: "Entre 3 y 15 días laborales, según el alcance. El plazo exacto queda definido en el diagnóstico antes de empezar.",
      },
      {
        q: "¿Qué servicios ofrecen?",
        a: "Automatizaciones de procesos, soluciones a la medida, y consultoría y estrategia.",
      },
    ],
    talk: "Habla con nuestro equipo",
    heading: ["Preguntas", "frecuentes"],
    lead: "Respuestas a las dudas más comunes sobre nuestros servicios, cómo trabajamos y cómo ayudamos a las empresas a automatizar con confianza.",
    still: "¿Todavía tienes dudas?",
  },
  en: {
    faqs: [
      {
        q: "What kind of companies do you work with?",
        a: "Small and mid sized companies, from 12 to 50 people, where the founder is already carrying too much of the operation. We specialize in private clinics, but any business with manual, repetitive processes can benefit.",
      },
      {
        q: "Do we need prior experience with automation?",
        a: "No. We run the assessment, build the system and train your team to use it. You only need to know which task takes up the most time, and if you are not sure, we find it together during the assessment.",
      },
      {
        q: "Do you connect with the systems we already use?",
        a: "Yes. We connect the tools your team already uses: CRM, WhatsApp, email, spreadsheets, Shopify, ad platforms and more. You do not need to switch tools to get started.",
      },
      {
        q: "How long does a project take?",
        a: "Between 3 and 15 business days, depending on the scope. The exact timeline is set during the assessment before we start.",
      },
      {
        q: "What services do you offer?",
        a: "Process automation, custom solutions, and consulting and strategy.",
      },
    ],
    talk: "Talk to our team",
    heading: ["Frequently", "asked questions"],
    lead: "Answers to the most common questions about our services, how we work and how we help companies automate with confidence.",
    still: "Still have questions?",
  },
  pt: {
    faqs: [
      {
        q: "Com que tipo de empresas vocês trabalham?",
        a: "Com pequenas e médias empresas, de 12 a 50 pessoas, onde o fundador já carrega operação demais. Somos especializados em clínicas privadas, mas qualquer negócio com processos manuais e repetitivos pode se beneficiar.",
      },
      {
        q: "Precisamos ter experiência prévia com automação?",
        a: "Não. Fazemos o diagnóstico, construímos o sistema e treinamos sua equipe para usá-lo. Você só precisa saber qual tarefa toma mais tempo, e se não tiver certeza, descobrimos juntos no diagnóstico.",
      },
      {
        q: "Vocês se conectam aos sistemas que já usamos?",
        a: "Sim. Conectamos as ferramentas que sua equipe já usa: CRM, WhatsApp, e-mail, planilhas, Shopify, plataformas de anúncios e mais. Não é preciso trocar de ferramenta para começar.",
      },
      {
        q: "Quanto tempo leva um projeto?",
        a: "Entre 3 e 15 dias úteis, conforme o escopo. O prazo exato é definido no diagnóstico, antes de começar.",
      },
      {
        q: "Quais serviços vocês oferecem?",
        a: "Automação de processos, soluções sob medida, e consultoria e estratégia.",
      },
    ],
    talk: "Fale com nossa equipe",
    heading: ["Perguntas", "frequentes"],
    lead: "Respostas às dúvidas mais comuns sobre nossos serviços, como trabalhamos e como ajudamos as empresas a automatizar com confiança.",
    still: "Ainda tem dúvidas?",
  },
};

// Flecha de Xirex (viewBox 24x24)
const ARROW_MASK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath transform='translate(3.97 4)' fill='white' d='M 14.78 0 L 5.53 0 L 5.53 1.5 L 13.47 1.5 L 0 14.97 L 1.06 16.03 L 14.53 2.56 L 14.53 10.5 L 16.03 10.5 L 16.03 1.25 C 16.03 0.56 15.47 0 14.78 0 Z'/%3E%3C/svg%3E\")";

function maskStyle(url: string) {
  return { maskImage: url, WebkitMaskImage: url, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" };
}

const EASE = "duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

function TalkButton({ label }: { label: string }) {
  return (
    <a
      href="https://cal.com/rdmdco/30min"
      target="_blank"
      rel="noopener noreferrer"
      className="group relative inline-flex items-center gap-2 border-b border-fg px-4 py-3"
    >
      <span aria-hidden className={cn("absolute -bottom-px left-0 h-px w-0 bg-accent transition-[width] group-hover:w-full", EASE)} />
      <span aria-hidden className="relative h-4 w-4 overflow-hidden">
        <span className={cn("absolute inset-0 bg-fg transition-transform group-hover:translate-x-4 group-hover:-translate-y-4", EASE)} style={maskStyle(ARROW_MASK)} />
        <span className={cn("absolute inset-0 -translate-x-4 translate-y-4 bg-accent transition-transform group-hover:translate-x-0 group-hover:translate-y-0", EASE)} style={maskStyle(ARROW_MASK)} />
      </span>
      <span className={cn("font-sans text-base font-bold uppercase leading-[20.8px] tracking-[0.04em] text-fg transition-colors group-hover:text-accent", EASE)}>
        {label}
      </span>
    </a>
  );
}

export function Faq() {
  const t = COPY[useLang()];
  const FAQS = t.faqs;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="preguntas" className="flex flex-col items-center px-4 py-20 md:px-10 xl:py-[120px]">
      <div className="flex w-full max-w-[1200px] flex-col gap-12 lg:flex-row lg:justify-between lg:gap-0">
        {/* Izquierda */}
        <div className="flex flex-col justify-between gap-12 lg:w-[600px] lg:pr-10">
          <h2 className="font-display font-light leading-none tracking-[-0.03em] text-fg" style={{ fontSize: "clamp(2.75rem, 4.5vw, 64px)" }}>
            <span className="block italic text-accent">{t.heading[0]}</span>
            <span className="block">{t.heading[1]}</span>
          </h2>
          <div className="flex flex-col gap-6">
            <div className="flex max-w-[440px] flex-col gap-4 font-sans text-base leading-[20.8px] text-fg/60">
              <p>{t.lead}</p>
              <p>{t.still}</p>
            </div>
            <div>
              <TalkButton label={t.talk} />
            </div>
          </div>
        </div>

        {/* Derecha: preguntas */}
        <div className="flex flex-col lg:w-[600px]">
          {FAQS.map((f, i) => {
            const active = open === i;
            return (
              <div key={f.q} className="group relative border-b border-[#1f1f1f]">
                {/* Borde: visible en la activa y al pasar el mouse */}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -inset-px border transition-[opacity,border-color]",
                    EASE,
                    active ? "opacity-0" : "border-fg/60 opacity-0 group-hover:opacity-100",
                  )}
                />
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setOpen(active ? null : i)}
                  className="flex w-full cursor-pointer items-start gap-10 px-4 py-5 text-left"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className={cn("font-sans text-xs font-medium leading-[18px] tracking-[0.02em] transition-colors", EASE, active ? "text-accent" : "text-fg/40")}>
                      .{String(i + 1).padStart(2, "0")}.
                    </span>
                    <span className="font-display text-[22px] font-normal leading-[26px] tracking-[-0.01em] text-fg">{f.q}</span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ height: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }, opacity: { duration: 0.45, ease: "easeOut" } }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[440px] px-4 pb-5 pt-5 font-sans text-sm leading-[18.2px] text-fg/60">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
