// Formulario de diagnóstico gratuito (/diagnostico). Preguntas, opciones y reglas compartidas
// entre el formulario (cliente) y la ruta /api/diagnostico (servidor).
import type { Copy, Locale } from "@/app/lib/i18n";

export type QuestionId = "industry" | "team" | "goals" | "priority" | "current" | "volume" | "hours" | "urgency";

type Option = { id: string; label: Copy<string> };

const o = (id: string, es: string, en: string, pt: string): Option => ({ id, label: { es, en, pt } });

export const OPTIONS: Record<Exclude<QuestionId, "priority">, Option[]> = {
  industry: [
    o("salud", "Salud (clínica o consultorio)", "Healthcare (clinic or practice)", "Saúde (clínica ou consultório)"),
    o("legal", "Legal o contable", "Legal or accounting", "Jurídico ou contábil"),
    o("marketing", "Marketing, publicidad o diseño", "Marketing, advertising or design", "Marketing, publicidade ou design"),
    o("inmobiliaria", "Bienes raíces", "Real estate", "Imobiliário"),
    o("comercio", "Comercio o tienda", "Retail or store", "Comércio ou loja"),
    o("educacion", "Educación", "Education", "Educação"),
    o("servicios", "Servicios profesionales o consultoría", "Professional services or consulting", "Serviços profissionais ou consultoria"),
    o("otra", "Otra", "Other", "Outra"),
  ],
  team: [
    o("1-3", "1 a 3", "1 to 3", "1 a 3"),
    o("4-10", "4 a 10", "4 to 10", "4 a 10"),
    o("11-25", "11 a 25", "11 to 25", "11 a 25"),
    o("26+", "Más de 25", "More than 25", "Mais de 25"),
  ],
  goals: [
    o("citas", "Agendar y confirmar citas o reuniones", "Booking and confirming appointments or meetings", "Agendar e confirmar consultas ou reuniões"),
    o("mensajes", "Responder WhatsApp, Instagram, correo y llamadas", "Answering WhatsApp, Instagram, email and calls", "Responder WhatsApp, Instagram, e-mail e ligações"),
    o("prospectos", "Dar seguimiento a prospectos y cotizaciones", "Following up on leads and quotes", "Acompanhar prospects e orçamentos"),
    o("postventa", "Seguimiento a clientes después del servicio", "Following up with clients after the service", "Acompanhar clientes depois do serviço"),
    o("cobros", "Cobros, facturación y cuentas por cobrar", "Billing, invoicing and collections", "Cobranças, faturamento e contas a receber"),
    o("documentos", "Documentos, contratos y formularios", "Documents, contracts and forms", "Documentos, contratos e formulários"),
    o("reportes", "Reportes y números del negocio", "Reports and business numbers", "Relatórios e números do negócio"),
    o("reactivar", "Recuperar clientes que no vuelven", "Winning back clients who stopped coming", "Recuperar clientes que não voltam"),
    o("datos", "Pasar datos de un sistema a otro", "Moving data from one system to another", "Passar dados de um sistema para outro"),
    o("orientacion", "No lo tengo claro, quiero orientación", "I am not sure yet, I want guidance", "Não tenho certeza, quero orientação"),
  ],
  current: [
    o("manual", "A mano o en papel", "By hand or on paper", "À mão ou no papel"),
    o("hojas", "Excel o Google Sheets", "Excel or Google Sheets", "Excel ou Google Sheets"),
    o("software", "Un sistema o software", "A system or software", "Um sistema ou software"),
    o("mezcla", "Una mezcla", "A mix", "Uma mistura"),
  ],
  volume: [
    o("<20", "Menos de 20", "Fewer than 20", "Menos de 20"),
    o("20-100", "20 a 100", "20 to 100", "20 a 100"),
    o("100-500", "100 a 500", "100 to 500", "100 a 500"),
    o("500+", "Más de 500", "More than 500", "Mais de 500"),
  ],
  hours: [
    o("<5", "Menos de 5", "Fewer than 5", "Menos de 5"),
    o("5-10", "5 a 10", "5 to 10", "5 a 10"),
    o("10-20", "10 a 20", "10 to 20", "10 a 20"),
    o("20+", "Más de 20", "More than 20", "Mais de 20"),
  ],
  urgency: [
    o("mes", "Este mes", "This month", "Este mês"),
    o("trimestre", "En 1 a 3 meses", "In 1 to 3 months", "Em 1 a 3 meses"),
    o("explorando", "Por ahora solo estoy explorando", "I am just exploring for now", "Por enquanto estou só explorando"),
  ],
};

export const MAX_GOALS = 3;
export const GUIDANCE_GOAL = "orientacion";

export type Answers = {
  industry: string;
  industryOther: string;
  team: string;
  goals: string[];
  priority: string;
  current: string;
  software: string;
  volume: string;
  hours: string;
  urgency: string;
  comment: string;
};

export type Contact = { name: string; company: string; country: string; phone: string; consent: boolean };

export function labelOf(q: Exclude<QuestionId, "priority">, id: string, lang: Locale): string {
  return OPTIONS[q].find((opt) => opt.id === id)?.label[lang] ?? id;
}

export function isOption(q: Exclude<QuestionId, "priority">, id: string): boolean {
  return OPTIONS[q].some((opt) => opt.id === id);
}

// Servicio recomendado (ids estables; los nombres por idioma están en SERVICE_NAMES)
export type ServiceId = "consultoria" | "automatizacion" | "medida";

export const SERVICE_NAMES: Copy<Record<ServiceId, string>> = {
  es: { consultoria: "Consultoría y estrategia", automatizacion: "Automatización de procesos", medida: "Solución a la medida" },
  en: { consultoria: "Consulting and strategy", automatizacion: "Process automation", medida: "Custom solution" },
  pt: { consultoria: "Consultoria e estratégia", automatizacion: "Automação de processos", medida: "Solução sob medida" },
};

const CUSTOM_GOALS = ["cobros", "documentos", "datos"];
const BIG_TEAMS = ["11-25", "26+"];

export function recommendService(a: Pick<Answers, "goals" | "team" | "current" | "priority">): ServiceId {
  if (a.goals.includes(GUIDANCE_GOAL)) return "consultoria";
  if (a.goals.length >= MAX_GOALS && BIG_TEAMS.includes(a.team)) return "consultoria";
  if (a.current === "manual" || a.current === "mezcla" || CUSTOM_GOALS.includes(a.priority)) return "medida";
  return "automatizacion";
}

// Horas que el equipo dedica a la tarea (punto medio del rango) y estimado conservador recuperable
const HOURS_MID: Record<string, number> = { "<5": 3, "5-10": 7, "10-20": 15, "20+": 25 };
export function recoverableHours(hours: string): number {
  return Math.max(2, Math.round((HOURS_MID[hours] ?? 5) * 0.6));
}
