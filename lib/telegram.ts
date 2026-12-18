import type { ContactData } from "./contact-schema";

export function escapeHtml(input: string): string {
  return input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const NEED_LABELS: Record<string, string> = {
  landing: "Landing page",
  website: "Veb-sayt",
  system: "Tizim",
  crm: "CRM",
  bot: "Telegram bot",
  ai: "AI agent",
  other: "Boshqa",
};

export function formatTashkentTime(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")}.${get("month")}.${get("year")} ${get("hour")}:${get("minute")}`;
}

/** Builds the HTML message sent to Telegram. All user input is HTML-escaped. */
export function formatContactMessage(data: ContactData, now: Date = new Date()): string {
  const lines = [
    "🆕 <b>Yangi so'rov</b>",
    "",
    `👤 <b>Ism:</b> ${escapeHtml(data.name)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(data.phone)}`,
    `🧩 <b>Xizmat:</b> ${data.need ? escapeHtml(NEED_LABELS[data.need] ?? data.need) : "—"}`,
    `💬 <b>Matn:</b> ${data.message ? escapeHtml(data.message) : "—"}`,
    `🌐 <b>Til:</b> ${data.locale.toUpperCase()}`,
    `🕒 <b>Vaqt:</b> ${formatTashkentTime(now)} (Asia/Tashkent)`,
  ];
  return lines.join("\n");
}

export async function sendTelegramMessage(
  text: string,
  token: string,
  chatId: string,
): Promise<boolean> {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
    }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}
