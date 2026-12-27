// Vercel function: passes a coffee invitation to the site owner through the Telegram bot.
// TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID live only in the Vercel project settings.
declare const process: { env: Record<string, string | undefined> };

const reply = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const config = () => ({ token: process.env.TELEGRAM_BOT_TOKEN?.trim(), chat: process.env.TELEGRAM_CHAT_ID?.trim() });

// Best effort: each running instance keeps its own count.
const hits = new Map<string, number[]>();
const tooMany = (ip: string) => {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};

const phone = (v: string) => v.replace(/[\s()-]/g, "").match(/^\+?\d{9,15}$/)?.[0];
const username = (v: string) => v.match(/^(?:@|(?:https?:\/\/)?t\.me\/)?([a-z]\w{3,31})$/i)?.[1];

const rules: Record<string, (v: string) => boolean> = {
  name: (v) => v.length >= 1 && v.length <= 100,
  contact: (v) => v.length <= 60 && Boolean(phone(v) || username(v)),
  when: (v) => /^\d{4}-\d{2}-\d{2} ([01]\d|2[0-3]):[0-5]\d$/.test(v) && !Number.isNaN(Date.parse(`${v.slice(0, 10)}T00:00Z`)),
  place: (v) => v.length >= 1 && v.length <= 300,
  topic: (v) => v.length >= 1 && v.length <= 600,
};

const months = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const weekdays = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];

const message = (v: Record<string, string>, html: boolean) => {
  const safe = (s: string) => (html ? s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : s);
  const bold = (s: string) => (html ? `<b>${s}</b>` : s);
  const [day, time] = v.when.split(" ");
  const [y, m, d] = day.split("-").map(Number);
  const topic = safe(v.topic.replace(/\r\n/g, "\n"));
  return [
    `☕ ${bold("Yangi qahva taklifi!")}`,
    "",
    `👤 ${bold("Ism:")} ${safe(v.name)}`,
    phone(v.contact) ? `📞 ${bold("Telefon:")} ${phone(v.contact)}` : `✈️ ${bold("Telegram:")} @${username(v.contact)}`,
    "",
    `📅 ${bold("Kun:")} ${y}-yil ${d}-${months[m - 1]}, ${weekdays[new Date(`${day}T00:00Z`).getUTCDay()]}`,
    `🕒 ${bold("Vaqt:")} ${time} (Toshkent)`,
    `📍 ${bold("Joy:")} ${safe(v.place)}`,
    "",
    `💬 ${bold("Mavzu:")}`,
    html ? `<blockquote>${topic}</blockquote>` : topic,
  ].join("\n");
};

/** Tells the page whether direct sending is set up. Never reveals the values. */
export function GET() {
  const { token, chat } = config();
  return reply(200, { ready: Boolean(token && chat) });
}

export async function POST(request: Request) {
  const { token, chat } = config();
  if (!token || !chat) return reply(503, { error: "not configured" });

  let from = "";
  try { from = new URL(request.headers.get("origin") ?? "").host; } catch {}
  if (!from || from !== request.headers.get("host")) return reply(403, { error: "origin" });

  const raw = await request.text();
  if (raw.length > 8000) return reply(413, { error: "too long" });
  let data: Record<string, unknown>;
  try { data = Object(JSON.parse(raw)); } catch { return reply(400, { error: "json" }); }
  if (data.website) return reply(200, { ok: true }); // hidden field: only bots fill it in

  const v: Record<string, string> = {};
  for (const [key, valid] of Object.entries(rules)) {
    const value = data[key];
    if (typeof value !== "string" || !valid(value.trim())) return reply(400, { error: key });
    v[key] = value.trim();
  }
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "")) return reply(429, { error: "slow down" });

  const send = (text: string, extra: object = {}) =>
    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text, link_preview_options: { is_disabled: true }, ...extra }),
      signal: AbortSignal.timeout(8000),
    });
  try {
    let sent = await send(message(v, true), { parse_mode: "HTML" });
    if (sent.status === 400) sent = await send(message(v, false)); // formatting must never cost an invitation
    if (sent.ok) return reply(200, { ok: true });
    console.error("Telegram refused the message:", sent.status);
  } catch {
    console.error("Telegram could not be reached");
  }
  return reply(502, { error: "telegram" });
}
