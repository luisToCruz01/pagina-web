/**
 * Datos de los 6 sistemas llave en mano (productos con precio fijo).
 * Usados por la sección Solutions de la home y por la página /sistemas.
 */

import type { Locale } from "./i18n";

export type Solution = {
  badge: string;
  title: string;
  price: string;
  hook: string;
  bullets: string[];
  delivery: string;
  ctaPath: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const WA_BASE =
  "https://wa.me/18299056168?text=Hola%2C%20me%20interesa%20la%20soluci%C3%B3n%20de%20";

export const SOLUTIONS: Solution[] = [
  {
    badge: "Más vendido",
    title: "Sistema de Seguimiento de Leads con IA",
    price: "$597 USD",
    hook: "Nunca más pierdas un lead por falta de seguimiento. Respuesta automática en menos de 2 minutos.",
    bullets: [
      "Captura desde Instagram, WhatsApp o formulario web",
      "Clasificación automática por temperatura (frío / tibio / caliente)",
      "Primer mensaje personalizado con IA",
      "Notificación al vendedor con contexto del lead",
      "Integración con tu CRM actual",
    ],
    delivery: "Entrega estimada: 5–7 días hábiles",
    ctaPath: "Seguimiento%20de%20Leads",
    image: "/solutions/01-leads.webp",
    imageAlt: "Sistema de seguimiento de leads",
    featured: true,
  },
  {
    badge: "Ahorra más tiempo",
    title: "Agente de Atención al Cliente 24/7",
    price: "$897 USD",
    hook: "Tu negocio responde, agenda y vende incluso cuando tú estás durmiendo.",
    bullets: [
      "Agente de IA entrenado con tu catálogo y FAQ",
      "Integración con WhatsApp Business o tu sitio web",
      "Escalamiento automático a humano cuando es necesario",
      "Reporte semanal de preguntas frecuentes",
      "1 ronda de ajustes incluida",
    ],
    delivery: "Entrega estimada: 7–10 días hábiles",
    ctaPath: "Atenci%C3%B3n%20al%20Cliente%2024-7",
    image: "/solutions/02-customer.webp",
    imageAlt: "Agente de atención al cliente 24/7",
  },
  {
    badge: "Más fácil de entender",
    title: "Sistema de Reportes Automáticos",
    price: "$397 USD",
    hook: "Cada lunes a las 8am recibes el resumen de tu negocio en WhatsApp. Sin abrir nada.",
    bullets: [
      "Conexión con tus herramientas actuales (Sheets, Airtable, Stripe, Notion, HubSpot, cal.com)",
      "Narrativa escrita por IA en español: el dato más importante explicado en una línea",
      "Dashboard web en tu propio subdominio, accesible desde cualquier dispositivo",
      "Reporte automático semanal por WhatsApp y email",
      "Alertas inmediatas si una métrica baja del umbral que tú definiste",
    ],
    delivery: "Entrega estimada: 3–5 días hábiles",
    ctaPath: "Reportes%20Autom%C3%A1ticos",
    image: "/solutions/03-reports.webp",
    imageAlt: "Sistema de reportes automáticos",
  },
  {
    badge: "Para operaciones",
    title: "Procesamiento Automático de Documentos",
    price: "$697 USD",
    hook: "¿Alguien en tu equipo copia datos de PDFs o facturas a hojas de cálculo todos los días? Eso se acabó.",
    bullets: [
      "Recepción automática de documentos por email",
      "Extracción de datos clave (proveedor, monto, fecha, detalles)",
      "Validación automática contra tus registros existentes",
      "Alerta inmediata si algo no cuadra",
      "Envío de datos limpios a tu sistema (ERP, Sheets, contabilidad)",
    ],
    delivery: "Entrega estimada: 5–7 días hábiles",
    ctaPath: "Procesamiento%20de%20Documentos",
    image: "/solutions/04-documents.webp",
    imageAlt: "Procesamiento automático de documentos",
  },
  {
    badge: "Cierra más ventas",
    title: "Secuencia de Seguimiento y Nutrición",
    price: "$797 USD",
    hook: "El 80% de las ventas requieren 5 seguimientos. El 90% de los negocios hace 2 y abandona. Esto cierra ese hueco.",
    bullets: [
      "Secuencia de 5–7 puntos de contacto post-lead",
      "Mensajes adaptados según el comportamiento del prospecto",
      "Integración con WhatsApp, email o ambos",
      "La secuencia se detiene automáticamente cuando el prospecto responde",
      "Notificación al vendedor con historial completo de la conversación",
    ],
    delivery: "Entrega estimada: 5–7 días hábiles",
    ctaPath: "Secuencia%20de%20Seguimiento",
    image: "/solutions/05-followup.webp",
    imageAlt: "Secuencia de seguimiento y nutrición",
  },
  {
    badge: "ROI inmediato",
    title: "Reactivación de Base de Datos",
    price: "$997 USD",
    hook: "Tienes cientos de contactos en tu CRM que nadie ha vuelto a tocar. Eso es dinero dormido. Vamos por él.",
    bullets: [
      "Auditoría y segmentación de tu base de datos existente",
      "Mensajes personalizados que referencian el historial de cada contacto",
      "Flujo de calificación automática cuando alguien responde",
      "Solo te entregamos leads reactivados y listos para cerrar",
      "Reporte final con tasa de reactivación y revenue recuperado",
    ],
    delivery: "Entrega estimada: 7–10 días hábiles",
    ctaPath: "Reactivaci%C3%B3n%20de%20Base%20de%20Datos",
    image: "/solutions/06-reactivation.webp",
    imageAlt: "Reactivación de base de datos",
  },
];

// Traducciones: mismo orden, imagen y destacado que SOLUTIONS
type SolutionText = Pick<Solution, "badge" | "title" | "hook" | "bullets" | "delivery" | "ctaPath" | "imageAlt">;

const SOLUTIONS_EN: SolutionText[] = [
  {
    badge: "Best seller",
    title: "AI Lead Follow-up System",
    hook: "Never lose a lead to slow follow-up again. Automatic response in under 2 minutes.",
    bullets: [
      "Capture from Instagram, WhatsApp or your web form",
      "Automatic scoring by temperature (cold / warm / hot)",
      "Personalized first message written with AI",
      "Alert to your salesperson with the lead's context",
      "Integration with your current CRM",
    ],
    delivery: "Estimated delivery: 5–7 business days",
    ctaPath: "Lead%20Follow-up",
    imageAlt: "Lead follow-up system",
  },
  {
    badge: "Saves the most time",
    title: "24/7 Customer Service Agent",
    hook: "Your business answers, books and sells even while you sleep.",
    bullets: [
      "AI agent trained on your catalog and FAQ",
      "Integration with WhatsApp Business or your website",
      "Automatic handoff to a person when needed",
      "Weekly report of frequently asked questions",
      "1 round of adjustments included",
    ],
    delivery: "Estimated delivery: 7–10 business days",
    ctaPath: "24-7%20Customer%20Service",
    imageAlt: "24/7 customer service agent",
  },
  {
    badge: "Easiest to understand",
    title: "Automated Reporting System",
    hook: "Every Monday at 8am you get your business summary on WhatsApp. Without opening anything.",
    bullets: [
      "Connects to your current tools (Sheets, Airtable, Stripe, Notion, HubSpot, cal.com)",
      "AI written narrative: the most important number explained in one line",
      "Web dashboard on your own subdomain, available on any device",
      "Automatic weekly report by WhatsApp and email",
      "Instant alerts if a metric drops below the threshold you set",
    ],
    delivery: "Estimated delivery: 3–5 business days",
    ctaPath: "Automated%20Reporting",
    imageAlt: "Automated reporting system",
  },
  {
    badge: "For operations",
    title: "Automated Document Processing",
    hook: "Does someone on your team copy data from PDFs or invoices into spreadsheets every day? Not anymore.",
    bullets: [
      "Automatic intake of documents by email",
      "Extraction of key data (vendor, amount, date, details)",
      "Automatic validation against your existing records",
      "Instant alert if something does not match",
      "Clean data sent to your system (ERP, Sheets, accounting)",
    ],
    delivery: "Estimated delivery: 5–7 business days",
    ctaPath: "Document%20Processing",
    imageAlt: "Automated document processing",
  },
  {
    badge: "Close more sales",
    title: "Follow-up and Nurture Sequence",
    hook: "80% of sales take 5 follow-ups. 90% of businesses make 2 and give up. This closes that gap.",
    bullets: [
      "Sequence of 5–7 touchpoints after the lead comes in",
      "Messages adapted to how the prospect behaves",
      "Integration with WhatsApp, email or both",
      "The sequence stops automatically when the prospect replies",
      "Alert to your salesperson with the full conversation history",
    ],
    delivery: "Estimated delivery: 5–7 business days",
    ctaPath: "Nurture%20Sequence",
    imageAlt: "Follow-up and nurture sequence",
  },
  {
    badge: "Immediate ROI",
    title: "Database Reactivation",
    hook: "You have hundreds of contacts in your CRM nobody has touched in a while. That is money sitting idle. Let's go get it.",
    bullets: [
      "Audit and segmentation of your existing database",
      "Personalized messages that reference each contact's history",
      "Automatic qualification flow when someone replies",
      "We only hand you reactivated leads ready to close",
      "Final report with reactivation rate and recovered revenue",
    ],
    delivery: "Estimated delivery: 7–10 business days",
    ctaPath: "Database%20Reactivation",
    imageAlt: "Database reactivation",
  },
];

const SOLUTIONS_PT: SolutionText[] = [
  {
    badge: "Mais vendido",
    title: "Sistema de Acompanhamento de Leads com IA",
    hook: "Nunca mais perca um lead por falta de acompanhamento. Resposta automática em menos de 2 minutos.",
    bullets: [
      "Captura pelo Instagram, WhatsApp ou formulário do site",
      "Classificação automática por temperatura (frio / morno / quente)",
      "Primeira mensagem personalizada com IA",
      "Aviso ao vendedor com o contexto do lead",
      "Integração com o seu CRM atual",
    ],
    delivery: "Entrega estimada: 5–7 dias úteis",
    ctaPath: "Acompanhamento%20de%20Leads",
    imageAlt: "Sistema de acompanhamento de leads",
  },
  {
    badge: "Economiza mais tempo",
    title: "Agente de Atendimento ao Cliente 24/7",
    hook: "Seu negócio responde, agenda e vende mesmo enquanto você dorme.",
    bullets: [
      "Agente de IA treinado com seu catálogo e perguntas frequentes",
      "Integração com WhatsApp Business ou seu site",
      "Encaminhamento automático para uma pessoa quando necessário",
      "Relatório semanal das perguntas frequentes",
      "1 rodada de ajustes incluída",
    ],
    delivery: "Entrega estimada: 7–10 dias úteis",
    ctaPath: "Atendimento%20ao%20Cliente%2024-7",
    imageAlt: "Agente de atendimento ao cliente 24/7",
  },
  {
    badge: "Mais fácil de entender",
    title: "Sistema de Relatórios Automáticos",
    hook: "Toda segunda às 8h você recebe o resumo do seu negócio no WhatsApp. Sem abrir nada.",
    bullets: [
      "Conexão com suas ferramentas atuais (Sheets, Airtable, Stripe, Notion, HubSpot, cal.com)",
      "Narrativa escrita por IA: o dado mais importante explicado em uma linha",
      "Dashboard web no seu próprio subdomínio, acessível de qualquer dispositivo",
      "Relatório automático semanal por WhatsApp e e-mail",
      "Alertas imediatos se uma métrica cair abaixo do limite que você definiu",
    ],
    delivery: "Entrega estimada: 3–5 dias úteis",
    ctaPath: "Relat%C3%B3rios%20Autom%C3%A1ticos",
    imageAlt: "Sistema de relatórios automáticos",
  },
  {
    badge: "Para operações",
    title: "Processamento Automático de Documentos",
    hook: "Alguém da sua equipe copia dados de PDFs ou notas fiscais para planilhas todos os dias? Isso acabou.",
    bullets: [
      "Recebimento automático de documentos por e-mail",
      "Extração dos dados principais (fornecedor, valor, data, detalhes)",
      "Validação automática com seus registros existentes",
      "Alerta imediato se algo não bater",
      "Envio dos dados limpos ao seu sistema (ERP, Sheets, contabilidade)",
    ],
    delivery: "Entrega estimada: 5–7 dias úteis",
    ctaPath: "Processamento%20de%20Documentos",
    imageAlt: "Processamento automático de documentos",
  },
  {
    badge: "Feche mais vendas",
    title: "Sequência de Acompanhamento e Nutrição",
    hook: "80% das vendas exigem 5 acompanhamentos. 90% dos negócios fazem 2 e desistem. Isto fecha essa lacuna.",
    bullets: [
      "Sequência de 5–7 pontos de contato após o lead",
      "Mensagens adaptadas ao comportamento do prospect",
      "Integração com WhatsApp, e-mail ou ambos",
      "A sequência para automaticamente quando o prospect responde",
      "Aviso ao vendedor com o histórico completo da conversa",
    ],
    delivery: "Entrega estimada: 5–7 dias úteis",
    ctaPath: "Sequ%C3%AAncia%20de%20Acompanhamento",
    imageAlt: "Sequência de acompanhamento e nutrição",
  },
  {
    badge: "ROI imediato",
    title: "Reativação de Base de Dados",
    hook: "Você tem centenas de contatos no seu CRM que ninguém voltou a procurar. Isso é dinheiro parado. Vamos atrás dele.",
    bullets: [
      "Auditoria e segmentação da sua base de dados atual",
      "Mensagens personalizadas que citam o histórico de cada contato",
      "Fluxo de qualificação automática quando alguém responde",
      "Só entregamos leads reativados e prontos para fechar",
      "Relatório final com taxa de reativação e receita recuperada",
    ],
    delivery: "Entrega estimada: 7–10 dias úteis",
    ctaPath: "Reativa%C3%A7%C3%A3o%20de%20Base%20de%20Dados",
    imageAlt: "Reativação de base de dados",
  },
];

const WA_BASE_BY_LOCALE: Record<Locale, string> = {
  es: WA_BASE,
  en: "https://wa.me/18299056168?text=Hi%2C%20I%27m%20interested%20in%20the%20solution%3A%20",
  pt: "https://wa.me/18299056168?text=Ol%C3%A1%2C%20tenho%20interesse%20na%20solu%C3%A7%C3%A3o%20de%20",
};

export function getWaBase(lang: Locale): string {
  return WA_BASE_BY_LOCALE[lang];
}

export function getSolutions(lang: Locale): Solution[] {
  if (lang === "es") return SOLUTIONS;
  const texts = lang === "en" ? SOLUTIONS_EN : SOLUTIONS_PT;
  return SOLUTIONS.map((s, i) => ({ ...s, ...texts[i] }));
}
