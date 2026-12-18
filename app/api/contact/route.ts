import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { createRateLimiter } from "@/lib/rate-limit";
import { formatContactMessage, sendTelegramMessage } from "@/lib/telegram";

export const runtime = "nodejs";

const limiter = createRateLimiter(5, 10 * 60 * 1000);

function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry, but send nothing.
  if (
    typeof body === "object" &&
    body &&
    "website" in body &&
    String((body as { website: unknown }).website ?? "").length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  if (!limiter.check(clientIp(req))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[contact] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not configured");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const ok = await sendTelegramMessage(
      formatContactMessage(parsed.data),
      token,
      chatId,
    );
    if (!ok) return NextResponse.json({ ok: false, error: "telegram" }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, error: "telegram" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
