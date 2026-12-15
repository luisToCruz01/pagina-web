// Lado servidor del diagnóstico: informe, Airtable, Telegram y reescritura con el modelo.
// Variables de entorno (Vercel y .env.local):
//   AIRTABLE_TOKEN, AIRTABLE_BASE_ID          (las mismas del newsletter)
//   AIRTABLE_DIAGNOSTICO_TABLE                opcional, default tbl7FKGYaz8GbHQSG (tabla Diagnosticos)
//   TELEGRAM_DIAG_BOT_TOKEN                   token del bot (BotFather)
//   TELEGRAM_DIAG_CHAT_ID                     chat de Luis con el bot (solo ese chat puede pedir cambios)
//   TELEGRAM_DIAG_SECRET                      secreto del webhook (cabecera X-Telegram-Bot-Api-Secret-Token)
//   LLM_API_KEY / GOOGLE_API, LLM_BASE_URL, LLM_MODEL  (los mismos del chatbot)
import type { Locale } from "@/app/lib/i18n";
import {
  GUIDANCE_GOAL,
  SERVICE_NAMES,
  labelOf,
  recoverableHours,
  type Answers,
  type Contact,
  type ServiceId,
} from "@/app/lib/diagnostico";

const TABLE = () => process.env.AIRTABLE_DIAGNOSTICO_TABLE || "tbl7FKGYaz8GbHQSG";

// ---------- Informe para el cliente (en su idioma) ----------

const SERVICE_PITCH: Record<Locale, Record<ServiceId, string>> = {
  es: {
    consultoria:
      "Primero revisamos contigo la operación completa y definimos qué conviene resolver, en qué orden y con qué herramientas, para que cada paso tenga retorno.",
    automatizacion:
      "Conectamos las herramientas que ya usan para que esa tarea ocurra sola, sin cambiar la forma en que trabaja tu equipo.",
    medida:
      "Construimos una solución pensada para cómo trabaja tu empresa, que reemplaza el trabajo manual y deja todo en un solo lugar.",
  },
  en: {
    consultoria:
      "First we review the whole operation with you and define what to solve, in what order and with which tools, so every step pays off.",
    automatizacion:
      "We connect the tools you already use so that task runs on its own, without changing the way your team works.",
    medida:
      "We build a solution designed around how your business works, replacing the manual work and keeping everything in one place.",
  },
  pt: {
    consultoria:
      "Primeiro revisamos com você a operação completa e definimos o que resolver, em que ordem e com quais ferramentas, para que cada passo tenha retorno.",
    automatizacion:
      "Conectamos as ferramentas que vocês já usam para que essa tarefa aconteça sozinha, sem mudar a forma como sua equipe trabalha.",
    medida:
      "Construímos uma solução pensada para a forma como sua empresa trabalha, que substitui o trabalho manual e deixa tudo em um só lugar.",
  },
};

export function buildReport(a: Answers, c: Contact, lang: Locale, service: ServiceId): string {
  const first = c.name.trim().split(/\s+/)[0];
  const guidance = a.goals.includes(GUIDANCE_GOAL);
  const priority = guidance ? "" : labelOf("goals", a.priority, lang).toLowerCase();
  const others = a.goals.filter((g) => g !== a.priority && g !== GUIDANCE_GOAL).map((g) => labelOf("goals", g, lang).toLowerCase());
  const hours = labelOf("hours", a.hours, lang).toLowerCase();
  const saved = recoverableHours(a.hours);
  const serviceName = SERVICE_NAMES[lang][service];
  const pitch = SERVICE_PITCH[lang][service];
  const join = (list: string[], and: string) => (list.length > 1 ? `${list.slice(0, -1).join(", ")} ${and} ${list.at(-1)}` : list[0]);

  if (lang === "en") {
    return [
      `Hi ${first}, thank you for completing the assessment for ${c.company}.`,
      guidance
        ? "You told us you are not sure yet where to start, which is very common at this stage."
        : `Based on your answers, the area with the most impact today is ${priority}.` +
          (others.length ? ` We also see room to improve ${join(others, "and")}.` : ""),
      `Our recommendation: ${serviceName}. ${pitch}`,
      guidance
        ? ""
        : `Your team spends ${hours} hours a week on this today. With the process running on its own, we estimate you could get back around ${saved} hours a week.`,
      "Implementation takes between 3 and 15 business days, depending on the scope.",
      "If it works for you, let's set up a short call to show you how this would look in your business. Which day works best for you this week?",
    ].filter(Boolean).join("\n\n");
  }
  if (lang === "pt") {
    return [
      `Olá ${first}, obrigado por completar o diagnóstico da ${c.company}.`,
      guidance
        ? "Você nos disse que ainda não tem claro por onde começar, o que é muito comum nesta etapa."
        : `Pelas suas respostas, o que teria mais impacto hoje é ${priority}.` +
          (others.length ? ` Também vemos oportunidade em ${join(others, "e")}.` : ""),
      `Nossa recomendação: ${serviceName}. ${pitch}`,
      guidance
        ? ""
        : `Hoje a equipe dedica ${hours} horas por semana a isso. Com o processo funcionando sozinho, estimamos que poderiam recuperar cerca de ${saved} horas por semana.`,
      "A implementação leva entre 3 e 15 dias úteis, conforme o escopo.",
      "Se fizer sentido, marcamos uma conversa curta para mostrar como ficaria na sua empresa. Qual dia funciona melhor para você esta semana?",
    ].filter(Boolean).join("\n\n");
  }
  return [
    `Hola ${first}, gracias por completar el diagnóstico de ${c.company}.`,
    guidance
      ? "Nos dijiste que todavía no tienes claro por dónde empezar, y es lo más común en esta etapa."
      : `Según tus respuestas, lo que más impacto tendría hoy es ${priority}.` +
        (others.length ? ` También vemos oportunidad en ${join(others, "y")}.` : ""),
    `Nuestra recomendación: ${serviceName}. ${pitch}`,
    guidance
      ? ""
      : `Hoy el equipo le dedica ${hours} horas a la semana a esto. Con el proceso funcionando solo, estimamos que podrían recuperar alrededor de ${saved} horas por semana.`,
    "La implementación toma entre 3 y 15 días laborables, según el alcance.",
    "Si te parece bien, coordinamos una llamada corta para mostrarte cómo quedaría en tu empresa. ¿Qué día te queda mejor esta semana?",
  ].filter(Boolean).join("\n\n");
}

// Resumen de respuestas para Luis (siempre en español)
export function answersSummary(a: Answers, c: Contact, lang: Locale, service: ServiceId, countryName: string): string {
  const L = (q: Parameters<typeof labelOf>[0], id: string) => labelOf(q, id, "es");
  const industry = a.industry === "otra" && a.industryOther ? `Otra: ${a.industryOther}` : L("industry", a.industry);
  const current = a.current === "software" && a.software ? `${L("current", a.current)} (${a.software})` : L("current", a.current);
  const rows: [string, string][] = [
    ["Nombre", c.name],
    ["Empresa", c.company],
    ["WhatsApp", `${c.phone} (${countryName})`],
    ["Industria", industry],
    ["Equipo", `${L("team", a.team)} personas`],
    ["Quiere que funcione solo", a.goals.map((g) => L("goals", g)).join("; ")],
    ["Prioridad", a.priority ? L("goals", a.priority) : "Quiere orientación"],
    ["Cómo lo manejan", current],
    ["Clientes al mes", L("volume", a.volume)],
    ["Horas por semana", L("hours", a.hours)],
    ["Para cuándo", L("urgency", a.urgency)],
    ["Comentario", a.comment || "Sin comentario"],
    ["Idioma", lang],
    ["Servicio recomendado", SERVICE_NAMES.es[service]],
  ];
  return rows.map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join("\n");
}

// ---------- Telegram ----------

export function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function waLink(phoneE164: string, text?: string): string {
  const base = `https://wa.me/${phoneE164.replace(/\D/g, "")}`;
  if (!text) return base;
  const full = `${base}?text=${encodeURIComponent(text)}`;
  return full.length <= 2000 ? full : base;
}

export async function telegram(method: string, payload: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  const token = process.env.TELEGRAM_DIAG_BOT_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    const data = await res.json();
    if (!data.ok) console.error("telegram", method, JSON.stringify(data).slice(0, 300));
    return data.ok ? data.result : null;
  } catch (err) {
    console.error("telegram", method, err instanceof Error ? err.name : err);
    return null;
  }
}

// Envía el informe como mensaje propio (toca el bloque para copiarlo) con botones de WhatsApp.
// Devuelve el message_id para poder ubicar el diagnóstico cuando Luis responde a ese mensaje.
export async function sendReport(chatId: string, report: string, phone: string, title: string): Promise<number | null> {
  const msg = await telegram("sendMessage", {
    chat_id: chatId,
    parse_mode: "HTML",
    text:
      `<b>${esc(title)}</b>\n<pre>${esc(report)}</pre>\n` +
      "<i>Para cambiar el informe, responde a este mensaje con lo que quieres cambiar. Responde \"enviado\" cuando se lo mandes.</i>",
    reply_markup: {
      inline_keyboard: [
        [{ text: "Enviar este informe por WhatsApp", url: waLink(phone, report) }],
        [{ text: "Abrir chat vacío", url: waLink(phone) }],
      ],
    },
  });
  return typeof msg?.message_id === "number" ? msg.message_id : null;
}

// ---------- Airtable ----------

type Fields = Record<string, unknown>;

async function airtable(path: string, init: RequestInit): Promise<Record<string, unknown> | null> {
  const { AIRTABLE_TOKEN, AIRTABLE_BASE_ID } = process.env;
  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID) return null;
  const res = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${TABLE()}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}`, "Content-Type": "application/json" },
  });
  if (!res.ok) {
    console.error("diagnostico airtable", res.status, (await res.text()).slice(0, 300));
    return null;
  }
  return res.json();
}

export async function createRecord(fields: Fields): Promise<string | null> {
  const data = await airtable("", { method: "POST", body: JSON.stringify({ records: [{ fields }], typecast: true }) });
  const records = data?.records as { id: string }[] | undefined;
  return records?.[0]?.id ?? null;
}

export async function updateRecord(id: string, fields: Fields): Promise<boolean> {
  return !!(await airtable("", { method: "PATCH", body: JSON.stringify({ records: [{ id, fields }], typecast: true }) }));
}

// "Telegram msg" guarda los ids de los mensajes de informe como ",12,15,"
export async function findByTelegramMessage(messageId: number): Promise<{ id: string; fields: Fields } | null> {
  const formula = encodeURIComponent(`FIND(",${messageId},", {Telegram msg})`);
  const data = await airtable(`?maxRecords=1&filterByFormula=${formula}`, { method: "GET" });
  const records = data?.records as { id: string; fields: Fields }[] | undefined;
  return records?.[0] ?? null;
}

// ---------- Reescritura del informe con el modelo ----------

const REWRITE_RULES = `Eres el asistente de Luis Cruz, de RDMD & Co., una empresa que optimiza procesos y da soluciones prácticas a empresas.
Luis te pasa un informe de diagnóstico que él va a enviar por WhatsApp a un posible cliente, los datos del formulario que llenó ese cliente y un pedido de cambio.
Reescribe el informe aplicando el pedido de Luis. Reglas:
1. Escribe en el mismo idioma del informe actual, salvo que Luis pida otro.
2. Sin emojis, sin signos de exclamación, sin asteriscos, sin guiones ni viñetas, sin markdown. Párrafos cortos separados por una línea en blanco.
3. No inventes precios, cifras, clientes ni plazos que no estén en el informe o en los datos. El plazo de implementación es de 3 a 15 días laborables.
4. No presentes a RDMD como empresa de inteligencia artificial.
5. Tono directo, cálido y profesional, como un mensaje escrito por una persona.
6. Devuelve solo el texto final del informe, sin comentarios ni comillas.`;

export async function rewriteReport(current: string, data: string, instruction: string): Promise<string | null> {
  const key = process.env.LLM_API_KEY || process.env.GOOGLE_API;
  if (!key) return null;
  const base = (process.env.LLM_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai").replace(/\/$/, "");
  const models = (process.env.LLM_MODEL || "gemini-2.5-flash").split(",").map((m) => m.trim()).filter(Boolean);
  const deadline = Date.now() + 45_000;
  for (const model of models) {
    const left = deadline - Date.now();
    if (left < 3_000) break;
    try {
      const res = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          messages: [
            { role: "system", content: REWRITE_RULES },
            {
              role: "user",
              content: `DATOS DEL FORMULARIO:\n${data}\n\nINFORME ACTUAL:\n${current}\n\nPEDIDO DE LUIS:\n${instruction}`,
            },
          ],
        }),
        signal: AbortSignal.timeout(Math.min(25_000, left)),
      });
      if (!res.ok) {
        console.error("diagnostico llm", model, res.status, (await res.text()).slice(0, 300));
        continue;
      }
      const json = await res.json();
      const text = String(json?.choices?.[0]?.message?.content ?? "").trim();
      if (text) return text.replace(/\*/g, "").replace(/!/g, ".").replace(/¡/g, "");
    } catch (err) {
      console.error("diagnostico llm", model, err instanceof Error ? err.name : err);
    }
  }
  return null;
}
