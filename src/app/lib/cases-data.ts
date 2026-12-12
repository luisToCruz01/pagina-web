/**
 * Casos de éxito RDMD. Resultados reales de proyectos.
 * Usados por la página /casos y la sección Trust de la home.
 *
 * Reglas de copy: español neutro, sin guiones tipográficos, sin emojis, sin
 * exclamaciones. Datos concretos, sin inflar.
 */

import type { Locale } from "./i18n";

export type Case = {
  client: string;
  sector: string;
  stat: string;
  statLabel: string;
  title: string;
  body: string;
};

export const CASES: Case[] = [
  {
    client: "Agencia de performance en CDMX",
    sector: "Agencias de marketing",
    stat: "36 hrs/mes",
    statLabel: "ahorradas en reportería",
    title: "Reportes mensuales automatizados para 12 cuentas",
    body: "Conectamos Meta Ads, Google Ads y GA4 a un pipeline que genera reportes en Notion con métricas, narrativa y comparativas. El equipo pasó de tres días al mes en reportes a una validación de cuatro minutos por cuenta.",
  },
  {
    client: "E-commerce de moda en Bogotá",
    sector: "E-commerce",
    stat: "78%",
    statLabel: "de tickets resueltos sin intervención humana",
    title: "Agente de WhatsApp conectado a Shopify",
    body: "Implementamos un agente que responde estados de pedido, cambios de talla y devoluciones en tiempo real. Solo escala a humano cuando detecta intención compleja. El tiempo de respuesta promedio bajó de cuatro horas a noventa segundos.",
  },
  {
    client: "Productora de contenido en Buenos Aires",
    sector: "Servicios profesionales",
    stat: "2.5x",
    statLabel: "más contenido aprobado por semana",
    title: "Workflow de aprobación centralizado",
    body: "Reemplazamos el flujo de email, Slack y WhatsApp por un sistema con notificaciones automáticas, versionado y trazabilidad. Cero revisiones perdidas y un equipo de seis personas duplicó throughput sin contratar.",
  },
];

const CASES_EN: Case[] = [
  {
    client: "Performance agency in Mexico City",
    sector: "Marketing agencies",
    stat: "36 hrs/mo",
    statLabel: "saved on reporting",
    title: "Automated monthly reports for 12 accounts",
    body: "We connected Meta Ads, Google Ads and GA4 to a pipeline that builds reports in Notion with metrics, narrative and comparisons. The team went from three days a month on reports to a four minute review per account.",
  },
  {
    client: "Fashion e-commerce in Bogotá",
    sector: "E-commerce",
    stat: "78%",
    statLabel: "of tickets resolved without human intervention",
    title: "WhatsApp agent connected to Shopify",
    body: "We built an agent that answers order status, size exchanges and returns in real time. It only hands off to a person when it detects a complex request. Average response time dropped from four hours to ninety seconds.",
  },
  {
    client: "Content production studio in Buenos Aires",
    sector: "Professional services",
    stat: "2.5x",
    statLabel: "more content approved per week",
    title: "Centralized approval workflow",
    body: "We replaced the email, Slack and WhatsApp back and forth with a system that has automatic notifications, versioning and traceability. No more lost reviews, and a team of six doubled its throughput without hiring.",
  },
];

const CASES_PT: Case[] = [
  {
    client: "Agência de performance na Cidade do México",
    sector: "Agências de marketing",
    stat: "36 h/mês",
    statLabel: "economizadas em relatórios",
    title: "Relatórios mensais automatizados para 12 contas",
    body: "Conectamos Meta Ads, Google Ads e GA4 a um fluxo que gera relatórios no Notion com métricas, narrativa e comparativos. A equipe passou de três dias por mês em relatórios para uma validação de quatro minutos por conta.",
  },
  {
    client: "E-commerce de moda em Bogotá",
    sector: "E-commerce",
    stat: "78%",
    statLabel: "dos chamados resolvidos sem intervenção humana",
    title: "Agente de WhatsApp conectado à Shopify",
    body: "Implementamos um agente que responde status de pedido, trocas de tamanho e devoluções em tempo real. Só passa para uma pessoa quando detecta uma solicitação complexa. O tempo médio de resposta caiu de quatro horas para noventa segundos.",
  },
  {
    client: "Produtora de conteúdo em Buenos Aires",
    sector: "Serviços profissionais",
    stat: "2.5x",
    statLabel: "mais conteúdo aprovado por semana",
    title: "Fluxo de aprovação centralizado",
    body: "Substituímos o vaivém de e-mail, Slack e WhatsApp por um sistema com notificações automáticas, controle de versões e rastreabilidade. Nenhuma revisão perdida e uma equipe de seis pessoas dobrou a produção sem contratar.",
  },
];

const BY_LOCALE: Record<Locale, Case[]> = { es: CASES, en: CASES_EN, pt: CASES_PT };

export function getCases(lang: Locale): Case[] {
  return BY_LOCALE[lang];
}
