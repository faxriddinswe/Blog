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

const rules: Record<string, (v: string) => boolean> = {
  name: (v) => v.length >= 1 && v.length <= 100,
  email: (v) => v.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  when: (v) => /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(v),
  place: (v) => v.length >= 1 && v.length <= 300,
  topic: (v) => v.length >= 20 && v.length <= 700,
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

  const text = `☕ Qahva taklifi\n\nIsm: ${v.name}\nEmail: ${v.email}\nVaqt: ${v.when} (Toshkent)\nJoy: ${v.place}\n\n${v.topic}`;
  try {
    const sent = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(8000),
    });
    if (sent.ok) return reply(200, { ok: true });
    console.error("Telegram refused the message:", sent.status);
  } catch {
    console.error("Telegram could not be reached");
  }
  return reply(502, { error: "telegram" });
}
