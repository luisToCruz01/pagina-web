// Formulario de diagnóstico gratuito.
// GET  -> país del visitante (para el prefijo de WhatsApp por defecto)
// POST -> valida, guarda en Airtable (tabla Diagnosticos) y avisa a Luis por Telegram con el informe.
// Variables: ver src/app/lib/diagnostico-server.ts
import { isValidPhoneNumber, parsePhoneNumber, type CountryCode } from "libphonenumber-js";
import { hasLocale, type Locale } from "@/app/lib/i18n";
import {
  GUIDANCE_GOAL,
  MAX_GOALS,
  OPTIONS,
  SERVICE_NAMES,
  isOption,
  recommendService,
  type Answers,
  type Contact,
} from "@/app/lib/diagnostico";
import { answersSummary, buildReport, createRecord, esc, sendReport, telegram, updateRecord } from "@/app/lib/diagnostico-server";

export const maxDuration = 30;

const ALLOWED_ORIGIN = /^https?:\/\/((www\.)?rdmdco\.com|[a-z0-9-]+\.vercel\.app|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$/;

// 5 envíos por hora por IP (memoria por instancia)
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() || null;
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !ALLOWED_ORIGIN.test(origin)) return Response.json({ ok: false, error: "origin" }, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return Response.json({ ok: false, error: "size" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Campo trampa: los bots lo llenan, las personas no lo ven
  if (str(body.website, 200)) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "rate" }, { status: 429 });

  const lang: Locale = typeof body.lang === "string" && hasLocale(body.lang) ? body.lang : "es";
  const a = (body.answers ?? {}) as Record<string, unknown>;
  const c = (body.contact ?? {}) as Record<string, unknown>;

  const goals = Array.isArray(a.goals) ? a.goals.filter((g): g is string => typeof g === "string" && isOption("goals", g)) : [];
  const answers: Answers = {
    industry: str(a.industry, 40),
    industryOther: str(a.industryOther, 80),
    team: str(a.team, 10),
    goals: [...new Set(goals)].slice(0, MAX_GOALS),
    priority: str(a.priority, 40),
    current: str(a.current, 20),
    software: str(a.software, 80),
    volume: str(a.volume, 10),
    hours: str(a.hours, 10),
    urgency: str(a.urgency, 20),
    comment: str(a.comment, 1000),
  };
  if (answers.goals.includes(GUIDANCE_GOAL)) answers.goals = [GUIDANCE_GOAL];
  if (answers.goals.length === 1 && answers.goals[0] !== GUIDANCE_GOAL) answers.priority = answers.goals[0];
  if (answers.goals[0] === GUIDANCE_GOAL) answers.priority = "";

  const valid =
    isOption("industry", answers.industry) &&
    isOption("team", answers.team) &&
    answers.goals.length > 0 &&
    (answers.priority === "" ? answers.goals[0] === GUIDANCE_GOAL : answers.goals.includes(answers.priority)) &&
    isOption("current", answers.current) &&
    isOption("volume", answers.volume) &&
    isOption("hours", answers.hours) &&
    isOption("urgency", answers.urgency);
  if (!valid) return Response.json({ ok: false, error: "answers" }, { status: 400 });

  const country = str(c.country, 2).toUpperCase() as CountryCode;
  const rawPhone = str(c.phone, 30);
  let phone = "";
  try {
    if (isValidPhoneNumber(rawPhone, country)) phone = parsePhoneNumber(rawPhone, country).number;
  } catch {
    phone = "";
  }
  const contact: Contact = { name: str(c.name, 80), company: str(c.company, 120), country, phone, consent: c.consent === true };
  if (!contact.name || !contact.company) return Response.json({ ok: false, error: "contact" }, { status: 400 });
  if (!phone) return Response.json({ ok: false, error: "phone" }, { status: 400 });
  if (!contact.consent) return Response.json({ ok: false, error: "consent" }, { status: 400 });

  const service = recommendService(answers);
  const report = buildReport(answers, contact, lang, service);
  const countryName = new Intl.DisplayNames(["es"], { type: "region" }).of(country) ?? country;

  const recordId = await createRecord({
    Nombre: contact.name,
    Empresa: contact.company,
    WhatsApp: phone,
    Pais: countryName,
    Industria: answers.industry === "otra" && answers.industryOther ? `Otra: ${answers.industryOther}` : OPTIONS.industry.find((x) => x.id === answers.industry)?.label.es,
    Equipo: OPTIONS.team.find((x) => x.id === answers.team)?.label.es,
    Prioridades: answers.goals.map((g) => OPTIONS.goals.find((x) => x.id === g)?.label.es).join("\n"),
    "Prioridad principal": answers.priority ? OPTIONS.goals.find((x) => x.id === answers.priority)?.label.es : "Quiere orientación",
    "Como lo manejan":
      (OPTIONS.current.find((x) => x.id === answers.current)?.label.es ?? "") + (answers.software ? ` (${answers.software})` : ""),
    "Clientes al mes": OPTIONS.volume.find((x) => x.id === answers.volume)?.label.es,
    "Horas por semana": OPTIONS.hours.find((x) => x.id === answers.hours)?.label.es,
    Urgencia: OPTIONS.urgency.find((x) => x.id === answers.urgency)?.label.es,
    Comentario: answers.comment,
    "Servicio recomendado": SERVICE_NAMES.es[service],
    Informe: report,
    Idioma: lang,
    Estado: "Nuevo",
    Fecha: new Date().toISOString(),
  });

  const chatId = process.env.TELEGRAM_DIAG_CHAT_ID;
  if (chatId) {
    const hot = answers.urgency === "mes" ? " (lo quiere este mes)" : "";
    await telegram("sendMessage", {
      chat_id: chatId,
      parse_mode: "HTML",
      text: `<b>Nuevo diagnóstico${esc(hot)}</b>\n\n${answersSummary(answers, contact, lang, service, countryName)}`,
    });
    const messageId = await sendReport(chatId, report, phone, "Informe listo para enviar");
    if (recordId && messageId) await updateRecord(recordId, { "Telegram msg": `,${messageId},` });
  } else {
    console.error("diagnostico: falta TELEGRAM_DIAG_CHAT_ID, no se avisó por Telegram");
  }

  if (!recordId && !chatId) return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  return Response.json({ ok: true });
}
