# Faxriddin Baxtiyorov, shaxsiy sayt

Astro 7, statik, oʻzbekcha (`/`) va inglizcha (`/en`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build
pnpm test:e2e   # avval pnpm build
```

- Yangi maqola: `src/content/blog/uz/<slug>.md` va `en/<slug>.md`, ikkalasida ham bir xil slug. Boʻlimi `category`: `code` (Dasturlash), `growth` (Shaxsiy rivojlanish) yoki `thoughts` (Fikrlarim). Muqova: `public/covers/<nom>.svg` yoki `src/assets/covers/<nom>.jpg`.
- Maqola yozish boʻyicha toʻliq qoʻllanma: [src/README.md](src/README.md).
- Maqola ichidagi rasmlar: `public/art/` yoki `src/assets/`.
- Menyu, ijtimoiy tarmoqlar: `src/data/site.ts`.
- Loyihalar, sertifikatlar, maʼruzalar: `src/data/*.json`. Sanasi bor yozuvlar bosh sahifadagi faoliyat panelida oʻzi koʻrinadi; GitHub hissalari har build paytida yangilanadi.

## Qahva formasi

`api/coffee.ts` (Vercel funksiyasi) taklifni bot orqali Telegramga yuboradi. Vercel → Settings → Environment Variables:

- `TELEGRAM_BOT_TOKEN`: @BotFather bergan token
- `TELEGRAM_CHAT_ID`: xabar keladigan Telegram ID (oldin botga `/start` bosilgan boʻlishi kerak)

Qoʻshgach, qayta deploy qiling. Ular boʻlmasa, forma Telegramni tayyor matn bilan ochadi.
