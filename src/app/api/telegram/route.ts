// Webhook del bot de Telegram del diagnóstico. Corre en Vercel: funciona con la computadora de Luis apagada.
// Luis responde al mensaje de un informe con un cambio y el bot lo reescribe y devuelve la versión nueva.
// Responder "enviado" marca el diagnóstico como enviado en Airtable.
// Seguridad: solo acepta pedidos de Telegram con el secreto del webhook y solo obedece al chat de Luis.
import { findByTelegramMessage, rewriteReport, sendReport, telegram, updateRecord } from "@/app/lib/diagnostico-server";

export const maxDuration = 60;

type TgMessage = {
  message_id: number;
  chat: { id: number };
  text?: string;
  reply_to_message?: { message_id: number };
};

const DATA_FIELDS = [
  "Nombre", "Empresa", "Pais", "Industria", "Equipo", "Prioridades", "Prioridad principal",
  "Como lo manejan", "Clientes al mes", "Horas por semana", "Urgencia", "Comentario", "Servicio recomendado", "Idioma",
];

export async function POST(request: Request) {
  const secret = process.env.TELEGRAM_DIAG_SECRET;
  if (!secret || request.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return new Response("forbidden", { status: 403 });
  }

  let update: { message?: TgMessage };
  try {
    update = await request.json();
  } catch {
    return new Response("ok");
  }
  const msg = update.message;
  if (!msg?.text) return new Response("ok");
  const chatId = String(msg.chat.id);
  const text = msg.text.trim();

  // Cualquiera que escriba /start recibe su propio chat id (sirve para configurar TELEGRAM_DIAG_CHAT_ID)
  if (chatId !== process.env.TELEGRAM_DIAG_CHAT_ID) {
    if (text.startsWith("/start")) await telegram("sendMessage", { chat_id: chatId, text: `Tu chat id es ${chatId}` });
    return new Response("ok");
  }

  const reply = (t: string) => telegram("sendMessage", { chat_id: chatId, text: t, reply_to_message_id: msg.message_id });

  if (!msg.reply_to_message) {
    await reply("Para cambiar un informe, responde (deslizando el mensaje) al informe que quieres cambiar y escribe qué cambiar.");
    return new Response("ok");
  }

  const record = await findByTelegramMessage(msg.reply_to_message.message_id);
  if (!record) {
    await reply("No encontré el diagnóstico de ese mensaje. Responde al mensaje que dice \"Informe listo para enviar\".");
    return new Response("ok");
  }
  const f = record.fields;

  if (/^enviad[oa]\.?$/i.test(text)) {
    await updateRecord(record.id, { Estado: "Enviado" });
    await reply(`Listo, ${String(f.Nombre ?? "el diagnóstico")} quedó como enviado en Airtable.`);
    return new Response("ok");
  }

  await telegram("sendChatAction", { chat_id: chatId, action: "typing" });
  const data = DATA_FIELDS.filter((k) => f[k]).map((k) => `${k}: ${String(f[k])}`).join("\n");
  const updated = await rewriteReport(String(f.Informe ?? ""), data, text.slice(0, 1500));
  if (!updated) {
    await reply("No pude reescribir el informe ahora (el modelo no respondió). Intenta de nuevo en un minuto.");
    return new Response("ok");
  }

  const newId = await sendReport(chatId, updated, String(f.WhatsApp ?? ""), `Informe actualizado de ${String(f.Nombre ?? "")}`);
  await updateRecord(record.id, {
    Informe: updated,
    ...(newId ? { "Telegram msg": `${String(f["Telegram msg"] ?? ",")}${newId},` } : {}),
  });
  return new Response("ok");
}
