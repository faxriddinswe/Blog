# Faxriddin Baxtiyorov, shaxsiy sayt

Astro 7, statik, oʻzbekcha (`/`) va inglizcha (`/en`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build
pnpm test:e2e   # avval pnpm build
```

- Yangi maqola: `src/content/blog/<slug>.md` (namuna sifatida mavjud faylni oling). Muqova: `public/covers/<nom>.svg` yoki `src/assets/covers/<nom>.jpg`.
- Tashqi maqolalar, menyu, ijtimoiy tarmoqlar: `src/data/site.ts`.
- Loyihalar, sertifikatlar, takliflar, maʼruzalar: `src/data/*.json`. Sanasi bor yozuvlar bosh sahifadagi kataklarga oʻzi qoʻshiladi.
