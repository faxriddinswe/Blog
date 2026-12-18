# DECISIONS

Spetsifikatsiyada aniq yozilmagan joylarda qabul qilingan qarorlar.

- **Next.js 16.5 + `proxy.ts`**: Next 16 da `middleware` → `proxy`. next-intl middleware `proxy.ts` da ishlaydi.
- **`cacheComponents` / `partialPrefetching` o'chirildi** (scaffold yoqib qo'ygan edi): next-intl bilan statik sahifalar uchun ortiqcha murakkablik.
- **Tailwind v4** (CSS-first): tokenlar `app/globals.css` da `@theme inline` orqali.
- **Tema**: `next-themes`, `data-theme` atributi, `storageKey: "theme"`, system rejimi yo'q.
- **Space Grotesk** kirill harflarni qo'llamaydi → `ru` sarlavhalarida kirill glifler Inter'ga (per-glyph fallback) tushadi.
- **Navbar breakpoint**: havolalar `≥1280px` da; undan pastda burger menyu (7 ta havola 768–1279 da sig'maydi). Spetsifikatsiyadagi `<768` qoidasi mobil uchun saqlanadi, planshetda ham burger.
- **Hero H1** desktopda `clamp(56px, 5.4vw, 80px)` (spetsifikatsiyada 100px gacha): ikki ustunli maketda "Saytlar, tizimlar" bir qatorga sig'ishi uchun. Mobilda asl `clamp(46px, 7.4vw, 100px)`.
- **Kontent lokalizatsiyasi**: UI matnlari `messages/*.json`, kontent `content/*.ts` ichida `{uz, ru, en}`; `zod` sxemalar `content/schema.ts` da, `tests/content.test.ts` da tekshiriladi.
- **Placeholder rasmlar** (`me.png`, loyiha/sertifikat muqovalari, `resume.pdf`) PIL bilan generatsiya qilingan; hammasi `CONTENT_TODO.md` da.
- **Texnologiya logolari**: `simple-icons` (OpenAI, LinkedIn, aiogram, SQL, REST, Webhooks, RAG, Vector DB, Prompt engineering — rasmiy ikonka yo'q → `lucide`). LinkedIn (ijtimoiy) uchun inline SVG. Qora logolar (Next.js, Vercel, Cursor) `currentColor`.
- **Sariq matn kontrasti**: `--y` ni matn sifatida ishlatganda `color-mix(--y 55%, --fg)` (light temada AA uchun).
- **CSP**: statik sahifalar nonce'siz, shuning uchun `script-src 'unsafe-inline'`; `unsafe-eval` faqat dev'da.
- **OG rasm**: faqat lotin matn (default shriftda kirill yo'q), barcha tillar uchun bir xil.
- **Rate limit**: in-memory (5 ta / 10 daqiqa / IP) — serverless instansiya bo'yicha; jiddiy trafik bo'lsa Upstash'ga o'tkazing.
- **Honeypot**: to'ldirilgan bo'lsa API `200 ok` qaytaradi, lekin Telegram'ga hech narsa yubormaydi.
- **E2E**: `reducedMotion: "reduce"` (barqarorlik uchun); formada hydration kutiladi.
