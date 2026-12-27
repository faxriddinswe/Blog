import { expect, test } from "@playwright/test";
import { GET, POST } from "../api/coffee";

declare const process: { env: Record<string, string | undefined> };

const good = { name: "Ali <b>", contact: "+998 (90) 123-45-67", when: "2027-01-05 15:30", place: "onlayn", topic: "Backend haqida maslahat kerak" };
const ask = (body: unknown, headers: Record<string, string> = {}) =>
  POST(new Request("https://site.test/api/coffee", { method: "POST", headers: { origin: "https://site.test", host: "site.test", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) }));

test.describe.configure({ mode: "serial" });
const realFetch = globalThis.fetch;
let calls: { url: string; body: { chat_id: string; text: string; parse_mode?: string } }[] = [];
let status = 200;
test.beforeEach(() => {
  calls = []; status = 200;
  process.env.TELEGRAM_BOT_TOKEN = "test-token"; process.env.TELEGRAM_CHAT_ID = "42";
  globalThis.fetch = (async (url: string, init: RequestInit) => { calls.push({ url: String(url), body: JSON.parse(String(init.body)) }); return new Response("{}", { status }); }) as typeof fetch;
});
test.afterEach(() => { globalThis.fetch = realFetch; delete process.env.TELEGRAM_BOT_TOKEN; delete process.env.TELEGRAM_CHAT_ID; });

test("sends a valid invitation to the owner", async () => {
  expect(await GET().json()).toEqual({ ready: true });
  expect((await ask(good, { "x-forwarded-for": "1.1.1.1" })).status).toBe(200);
  expect(calls).toHaveLength(1);
  expect((await ask({ ...good, topic: "a" }, { "x-forwarded-for": "4.4.4.4" })).status).toBe(200);
  expect(calls[0].body.chat_id).toBe("42");
  expect(calls[0].body.parse_mode).toBe("HTML");
  expect(calls[0].body.text).toBe("☕ <b>Yangi qahva taklifi!</b>\n\n👤 <b>Ism:</b> Ali &lt;b&gt;\n📞 <b>Telefon:</b> +998901234567\n\n📅 <b>Kun:</b> 2027-yil 5-yanvar, seshanba\n🕒 <b>Vaqt:</b> 15:30 (Toshkent)\n📍 <b>Joy:</b> onlayn\n\n💬 <b>Mavzu:</b>\n<blockquote>Backend haqida maslahat kerak</blockquote>");
});

test("refuses bad input, other sites, bots and floods", async () => {
  for (const [k, v] of [["name", " "], ["contact", "x"], ["contact", "12345"], ["contact", "ali@example.com"], ["contact", "ali vali"], ["when", "ertaga"], ["when", "2027-13-05 15:30"], ["when", "2027-01-05 25:30"], ["place", ""], ["topic", " "], ["topic", "a".repeat(601)], ["name", 5]]) expect((await ask({ ...good, [k as string]: v })).status, String(k)).toBe(400);
  expect((await ask("{oops")).status).toBe(400);
  expect((await ask("null")).status).toBe(400);
  expect((await ask("x".repeat(9000))).status).toBe(413);
  expect((await ask(good, { origin: "https://evil.test" })).status).toBe(403);
  expect((await ask({ ...good, website: "spam" })).status).toBe(200);
  expect(calls).toHaveLength(0);
  const codes = [];
  for (let i = 0; i < 6; i++) codes.push((await ask(good, { "x-forwarded-for": "2.2.2.2" })).status);
  expect(codes).toEqual([200, 200, 200, 200, 200, 429]);
});

test("reports a Telegram failure and a missing setup without leaking the token", async () => {
  status = 401;
  const failed = await ask(good, { "x-forwarded-for": "3.3.3.3" });
  expect(failed.status).toBe(502);
  expect(await failed.text()).not.toContain("test-token");
  delete process.env.TELEGRAM_BOT_TOKEN;
  expect(await GET().json()).toEqual({ ready: false });
  expect((await ask(good)).status).toBe(503);
});

test("falls back to plain text when Telegram rejects the formatting", async () => {
  status = 400;
  expect((await ask(good, { "x-forwarded-for": "5.5.5.5" })).status).toBe(502);
  expect(calls).toHaveLength(2);
  expect(calls[1].body.parse_mode).toBeUndefined();
  expect(calls[1].body.text).toContain("👤 Ism: Ali <b>");
  expect(calls[1].body.text).not.toContain("blockquote");
});

test("turns every way of writing a username into a tappable one", async () => {
  for (const contact of ["ali_dev", "@ali_dev", "t.me/ali_dev", "https://t.me/ali_dev"]) expect((await ask({ ...good, contact }, { "x-forwarded-for": "6.6.6.6" })).status, contact).toBe(200);
  for (const c of calls) expect(c.body.text).toContain("✈️ <b>Telegram:</b> @ali_dev\n");
});
