// Textos del FAQ de la home. Archivo aparte (sin "use client") para que el layout
// pueda generar el JSON-LD FAQPage con las mismas preguntas.
import type { Copy } from "./i18n";

type QA = { q: string; a: string };

export const FAQ_COPY: Copy<{ faqs: QA[]; talk: string; heading: [string, string]; lead: string; still: string }> = {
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
    talk: "Haz tu diagnóstico gratis",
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
    talk: "Get your free assessment",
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
    talk: "Faça seu diagnóstico grátis",
    heading: ["Perguntas", "frequentes"],
    lead: "Respostas às dúvidas mais comuns sobre nossos serviços, como trabalhamos e como ajudamos as empresas a automatizar com confiança.",
    still: "Ainda tem dúvidas?",
  },
};
