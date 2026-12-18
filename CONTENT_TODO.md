# CONTENT_TODO — to'ldirilishi kerak bo'lgan placeholderlar

Har bir qator: `fayl:qator` — nima almashtirish kerak. (Avtomatik topilgan `[...]` placeholderlar.)

## Fayllar (rasm / hujjat)

- `public/images/me.jpg` — hozirgi profil rasm (640×640, fonli). Xohlasangiz yuqori sifatli (≥800×1000) fonsiz portret bilan almashtiring.
- `public/resume.pdf` — placeholder CV. O'zingizning CV'ingizni qo'ying.
- `public/images/projects/blogen.png`, `helpernote.png`, `placeholder.png` — generatsiya qilingan muqova. Haqiqiy skrinshotlar (16:10) bilan almashtiring.
- `public/images/certificates/placeholder-{1,2,3}.png` — haqiqiy sertifikat rasmlari (4:3).

## Tekshirish kerak

- `content/projects.ts` — `githubUrl` manzillari taxminiy (`github.com/faxriddinswe/Blogen`, `.../HelperNote`). To'g'ri repoga o'zgartiring.
- `content/projects.ts` — qolgan loyihalarni qo'shing, 3–6 tasiga `featured: true`.
- `content/lessons.ts` — `youtubeId` hozir `XXXXXXXXXXX` (placeholder). 2 ta haqiqiy YouTube ID kiriting.
- `content/articles.ts` — URL'lar profil manzillari; har bir maqolaning haqiqiy URL va sanasini kiriting.
- `content/certificates.ts` — `verifyUrl` qo'shing (bo'lsa).
- `content/site.ts` — statistika (`projects`, `clients`) raqamlari.

## Matn placeholderlari

- `content/site.ts:19` — `// CONTENT_TODO: replace "[X]" placeholders with real numbers`
- `content/site.ts:22` — `projects: "[X]" as number | string,`
- `content/site.ts:23` — `clients: "[X]" as number | string,`
- `content/lessons.ts:10` — `title: L("[Darslik nomi 1]", "[Название урока 1]", "[Lesson title 1]"),`
- `content/lessons.ts:12` — `duration: "[00:00]",`
- `content/lessons.ts:15` — `title: L("[Darslik nomi 2]", "[Название урока 2]", "[Lesson title 2]"),`
- `content/lessons.ts:17` — `duration: "[00:00]",`
- `content/articles.ts:8` — `title: L("[Maqola sarlavhasi 1]", "[Название статьи 1]", "[Article title 1]"),`
- `content/articles.ts:11` — `date: "[Sana]",`
- `content/articles.ts:14` — `title: L("[Maqola sarlavhasi 2]", "[Название статьи 2]", "[Article title 2]"),`
- `content/articles.ts:17` — `date: "[Sana]",`
- `content/articles.ts:20` — `title: L("[Maqola sarlavhasi 3]", "[Название статьи 3]", "[Article title 3]"),`
- `content/articles.ts:23` — `date: "[Sana]",`
- `content/testimonials.ts:9` — `text: L("[Mijoz fikri 1]", "[Отзыв клиента 1]", "[Client feedback 1]"),`
- `content/testimonials.ts:10` — `name: "[Ism Familiya]",`
- `content/testimonials.ts:11` — `role: L("[Lavozim, kompaniya]", "[Должность, компания]", "[Role, company]"),`
- `content/testimonials.ts:15` — `text: L("[Mijoz fikri 2]", "[Отзыв клиента 2]", "[Client feedback 2]"),`
- `content/testimonials.ts:16` — `name: "[Ism Familiya]",`
- `content/testimonials.ts:17` — `role: L("[Lavozim, kompaniya]", "[Должность, компания]", "[Role, company]"),`
- `content/about.ts:14` — `"Hozir [universitet nomi]da 2-kursda o'qiyman. Bilganlarimni maqolalar va video darslar orqali ulashaman. [Qo'shimcha 1–2 gap]",`
- `content/about.ts:22` — `"[Universitet], 2-kurs",`
- `content/about.ts:36` — `year: "[Yil]",`
- `content/about.ts:38` — `"[Dasturlashni boshlagan payt]",`
- `content/about.ts:45` — `year: "[Yil]",`
- `content/about.ts:47` — `"[Birinchi real loyiha]",`
- `content/about.ts:54` — `year: "[Yil]",`
- `content/about.ts:55` — `text: L("[Muhim yutuq]", "[Важное достижение]", "[Key achievement]"),`
- `content/certificates.ts:8` — ``[Sertifikat nomi ${n}]`,`
- `content/certificates.ts:12` — `issuer: "[Tashkilot]",`
- `content/certificates.ts:13` — `year: "[Yil]",`
