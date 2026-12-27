# Faxriddin Baxtiyorov, shaxsiy sayt

Astro 7, statik, oʻzbekcha (`/`) va inglizcha (`/en`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build
pnpm test:e2e   # avval pnpm build
```

- Yangi maqola: `src/content/blog/uz/<slug>.md` va `en/<slug>.md`, ikkalasida ham bir xil slug. Muqova: `public/covers/<nom>.svg` yoki `src/assets/covers/<nom>.jpg`.
- Maqola ichidagi rasmlar: `public/art/` yoki `src/assets/`.
- Menyu, ijtimoiy tarmoqlar: `src/data/site.ts`.
- Loyihalar, sertifikatlar, takliflar, maʼruzalar: `src/data/*.json`. Sanasi bor yozuvlar bosh sahifadagi faoliyat panelida oʻzi koʻrinadi; GitHub hissalari har build paytida yangilanadi.
