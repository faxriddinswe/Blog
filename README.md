# faxriddinswe.uz — portfolio

Next.js 16 (App Router) · TypeScript strict · Tailwind v4 · next-intl (uz/ru/en) · next-themes · Motion · Vitest · Playwright.

## Ishga tushirish

```bash
pnpm install
cp .env.example .env.local   # TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID ni to'ldiring
pnpm dev                     # http://localhost:3000 → /uz
```

| Buyruq                         | Vazifa                                               |
| ------------------------------ | ---------------------------------------------------- |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc --noEmit`                              |
| `pnpm test`                    | Vitest (kontent sxemalari, Telegram formatter, util) |
| `pnpm test:e2e`                | Playwright (desktop 1440 + iPhone 14), axe a11y      |
| `pnpm check`                   | lint + typecheck + test + build                      |

Playwright birinchi marta: `pnpm exec playwright install chromium`.

## Kontent qo'shish

Hammasi `content/` ichida; matnlar `L(uz, ru, en)` bilan 3 tilda. Sxema `content/schema.ts`; `pnpm test` xatoni ko'rsatadi.

- **Loyiha** — `content/projects.ts` ga obyekt qo'shing (`image` → `public/images/projects/…`, `liveUrl` bo'lsa "Live" belgisi chiqadi, `featured: true` bosh sahifada ko'rsatadi, max 6).
- **Sertifikat** — rasmni `public/images/certificates/` ga (4:3), so'ng `content/certificates.ts` ga qo'shing.
- **Maqola** — `content/articles.ts` (`source`: medium | linkedin | telegram; asl manbaga yangi tabda ochiladi).
- **Darslik** — `content/lessons.ts` (`youtubeId` — 11 belgili ID).
- Xizmat, fikr, texnologiya — `services.ts`, `testimonials.ts`, `skills.ts`.
- UI matnlari — `messages/{uz,ru,en}.json` (kalitlar 3 tilda bir xil bo'lishi testda tekshiriladi).

To'ldirilishi kerak bo'lgan placeholderlar: `CONTENT_TODO.md`. Qarorlar: `DECISIONS.md`.

## Telegram

`POST /api/contact` — zod validatsiya, honeypot, IP rate limit, Telegram `sendMessage` (HTML, escape qilingan). Token: @BotFather; chat ID: botga yozing, so'ng `https://api.telegram.org/bot<TOKEN>/getUpdates`.

## Deploy (Vercel)

1. Repo'ni Vercel'ga ulang (yoki `vercel --prod`).
2. Environment Variables: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `NEXT_PUBLIC_SITE_URL=https://faxriddinswe.uz`.
3. Domen: Vercel → Settings → Domains → `faxriddinswe.uz`; registrar'da apex uchun `A 76.76.21.21`, `www` uchun `CNAME cname.vercel-dns.com` (Vercel ko'rsatgan qiymatlarni tasdiqlang).
4. CI: `.github/workflows/ci.yml` (lint → typecheck → test → build → e2e).
