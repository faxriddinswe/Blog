import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
import { createRateLimiter } from "@/lib/rate-limit";
import { escapeHtml, formatContactMessage, formatTashkentTime } from "@/lib/telegram";
import { formatUzPhone, isValidUzPhone } from "@/lib/phone";

const base = contactSchema.parse({
  name: "Ali",
  phone: "+998 90 123 45 67",
  locale: "ru",
});

describe("telegram message", () => {
  it("escapes HTML in user input", () => {
    expect(escapeHtml("<b>&</b>")).toBe("&lt;b&gt;&amp;&lt;/b&gt;");
    const msg = formatContactMessage({ ...base, name: "<script>", message: "a & b" });
    expect(msg).toContain("&lt;script&gt;");
    expect(msg).toContain("a &amp; b");
    expect(msg).not.toContain("<script>");
  });

  it("includes every field with Tashkent time", () => {
    const msg = formatContactMessage(
      { ...base, need: "bot", message: "Salom" },
      new Date("2026-03-01T10:30:00Z"),
    );
    expect(msg).toContain("🆕");
    expect(msg).toContain("Ali");
    expect(msg).toContain("+998 90 123 45 67");
    expect(msg).toContain("Telegram bot");
    expect(msg).toContain("Salom");
    expect(msg).toContain("RU");
    expect(msg).toContain("01.03.2026 15:30");
  });

  it("converts UTC to Asia/Tashkent (UTC+5)", () => {
    expect(formatTashkentTime(new Date("2026-12-31T20:00:00Z"))).toBe("01.01.2027 01:00");
  });
});

describe("contact schema & phone", () => {
  it("rejects short names and bad phones", () => {
    expect(
      contactSchema.safeParse({ name: "A", phone: "+998 90 123 45 67" }).success,
    ).toBe(false);
    expect(contactSchema.safeParse({ name: "Ali", phone: "+998 90 12" }).success).toBe(
      false,
    );
    expect(
      contactSchema.safeParse({ name: "Ali", phone: "+998 90 123 45 67" }).success,
    ).toBe(true);
  });
  it("formats and validates +998 numbers", () => {
    expect(formatUzPhone("901234567")).toBe("+998 90 123 45 67");
    expect(formatUzPhone("+998901234567")).toBe("+998 90 123 45 67");
    expect(isValidUzPhone("+998 90 123 45 67")).toBe(true);
    expect(isValidUzPhone("+7 900 123 45 67")).toBe(false);
  });
});

describe("rate limiter", () => {
  it("allows 5 requests per window then blocks, then recovers", () => {
    const rl = createRateLimiter(5, 1000);
    for (let i = 0; i < 5; i++) expect(rl.check("ip", 100)).toBe(true);
    expect(rl.check("ip", 200)).toBe(false);
    expect(rl.check("other", 200)).toBe(true);
    expect(rl.check("ip", 1200)).toBe(true);
  });
});
