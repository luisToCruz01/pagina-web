// Base de conocimiento del chatbot. Se arma con los mismos datos que pinta la página
// (servicios, soluciones, sectores, sistemas, casos, FAQ, blog), así el bot solo sabe
// lo que dice el sitio. Cada entrada trae la ruta a la que el bot puede llevar al visitante.
// Si se agrega una página nueva con datos propios, sumarla aquí.
import type { Locale } from "./i18n";
import { getServices } from "./services-data";
import { getLandings } from "./landings-data";
import { getSectors } from "./sectors-data";
import { getSolutions } from "./solutions-data";
import { getCases } from "./cases-data";
import { FAQ_COPY } from "./faq-data";
import { getArticles } from "./blog-i18n";

export type KnowledgeEntry = { href: string; title: string; text: string };

// Datos generales de la empresa (mismos de public/llms.txt). El bot traduce al idioma del visitante.
const COMPANY = `RDMD & Co. es una empresa de optimización de procesos con base en República Dominicana. Da soluciones prácticas a empresas: automatización de procesos, soluciones a la medida y consultoría. Su especialidad son las clínicas privadas pequeñas y medianas (odontológicas, estética y dermatología, médicas y de especialistas, fisioterapia), y también trabaja con empresas de otras industrias y de otros países, a distancia. RDMD no vende tecnología por sí misma: vende la solución al problema de cada empresa, y usa inteligencia artificial solo cuando el caso lo amerita.
Cómo trabaja: diagnóstico gratuito (formulario de 2 minutos en /diagnostico), propuesta con plazo y precio claros, construcción de la solución, capacitación del equipo y soporte. Plazo típico de un proyecto: entre 3 y 15 días laborales.
Contacto: WhatsApp +1 829 905 6168 (https://wa.me/18299056168). Diagnóstico gratuito: formulario de 8 preguntas en https://rdmdco.com/diagnostico (2 minutos; un representante envía el diagnóstico por WhatsApp). Instagram @rdmd.co. El sitio está en español, inglés y portugués.`;

function sectorText(s: {
  subtitle: string;
  intro: string;
  challenges: { title: string; body: string }[];
  solutions: { title: string; body: string }[];
  stat: { value: string; label: string };
  faqs?: { q: string; a: string }[];
}) {
  return [
    s.subtitle,
    s.intro,
    ...s.challenges.map((c) => `${c.title}: ${c.body}`),
    ...s.solutions.map((c) => `${c.title}: ${c.body}`),
    `${s.stat.value} ${s.stat.label}`,
    ...(s.faqs ?? []).map((f) => `P: ${f.q} R: ${f.a}`),
  ].join("\n");
}

function build(lang: Locale): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [];
  const faq = FAQ_COPY[lang];

  entries.push({ href: "/", title: "Inicio", text: COMPANY });
  entries.push({
    href: "/#preguntas",
    title: lang === "en" ? "FAQ" : lang === "pt" ? "Perguntas frequentes" : "Preguntas frecuentes",
    text: faq.faqs.map((f) => `P: ${f.q} R: ${f.a}`).join("\n"),
  });
  entries.push({
    href: "/#como-trabajamos",
    title: lang === "en" ? "How we work" : lang === "pt" ? "Como trabalhamos" : "Cómo trabajamos",
    text: "Proceso para trabajar con RDMD & Co.: 1) diagnóstico gratuito (formulario de 2 minutos en /diagnostico) para entender la operación, 2) propuesta con plazo y precio claros, 3) construcción de la solución, 4) capacitación del equipo y soporte. Plazo típico: entre 3 y 15 días laborales.",
  });
  entries.push({
    href: "/diagnostico",
    title: lang === "en" ? "Free assessment" : lang === "pt" ? "Diagnóstico gratuito" : "Diagnóstico gratuito",
    text: "Formulario de diagnóstico gratuito: 8 preguntas en 2 minutos sobre la empresa, qué le gustaría que funcionara solo y cómo lo hacen hoy. Al final deja su WhatsApp y un representante de RDMD analiza las respuestas y le envía el diagnóstico personalmente por WhatsApp. También puede escribir por WhatsApp al +1 829 905 6168.",
  });

  for (const l of getLandings(lang)) {
    entries.push({ href: `/soluciones/${l.slug}`, title: l.title, text: sectorText(l) });
  }
  for (const s of getSectors(lang)) {
    entries.push({ href: `/sectores/${s.slug}`, title: s.title, text: sectorText(s) });
  }
  for (const s of getServices(lang)) {
    entries.push({
      href: `/servicios/${s.slug}`,
      title: s.title,
      text: [
        s.subtitle,
        ...s.subServices.map((x) => `${x.title}: ${x.body}`),
        ...s.advantages.map((x) => `${x.headline}: ${x.body}`),
        ...s.process.map((x) => `Paso ${x.n}. ${x.title}: ${x.body}`),
        `${s.stat.value} ${s.stat.label}`,
        ...s.faqs.map((f) => `P: ${f.q} R: ${f.a}`),
      ].join("\n"),
    });
  }
  entries.push({
    href: "/sistemas",
    title: lang === "en" ? "Turnkey systems" : lang === "pt" ? "Sistemas prontos" : "Sistemas llave en mano",
    text: getSolutions(lang)
      .map((s) => `${s.title} (${s.price}, ${s.delivery}): ${s.hook} Incluye: ${s.bullets.join("; ")}.`)
      .join("\n"),
  });
  entries.push({
    href: "/casos",
    title: lang === "en" ? "Case studies" : lang === "pt" ? "Casos de sucesso" : "Casos de éxito",
    text: getCases(lang)
      .map((c) => `${c.title} (${c.client}, ${c.sector}): ${c.stat} ${c.statLabel}. ${c.body}`)
      .join("\n"),
  });
  for (const a of getArticles(lang)) {
    const headings = a.blocks.filter((b) => b.type === "h2").map((b) => b.text);
    entries.push({
      href: `/blog/${a.slug}`,
      title: a.title,
      text: `Artículo del blog. ${a.excerpt} ${a.hook}\nTemas: ${headings.join("; ")}`,
    });
  }
  return entries;
}

const CACHE = new Map<Locale, KnowledgeEntry[]>();

export function getKnowledge(lang: Locale): KnowledgeEntry[] {
  let entries = CACHE.get(lang);
  if (!entries) {
    entries = build(lang);
    CACHE.set(lang, entries);
  }
  return entries;
}

// Texto que va en el prompt: una sección por página, con su ruta
export function knowledgeText(lang: Locale): string {
  return getKnowledge(lang)
    .map((e) => `### ${e.title}\nRUTA: ${e.href}\n${e.text}`)
    .join("\n\n");
}
