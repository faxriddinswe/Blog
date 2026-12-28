# Blog yozish qoʻllanmasi

Maqola bu `.md` (Markdown) fayl. Faylni yozasiz, sayt undan sahifani oʻzi yasaydi.

## 1. Fayl ochish

Har bir maqola ikki tilda, **bir xil nomli** ikkita fayl boʻladi:

```text
src/content/blog/uz/mening-maqolam.md   → oʻzbekchasi
src/content/blog/en/mening-maqolam.md   → inglizchasi
```

Fayl nomi sahifa manziliga aylanadi: `faxriddinswe.uz/blog/mening-maqolam`.
Nomda faqat kichik lotin harflari, raqam va chiziqcha ishlating.

## 2. Faylning boshi

Har bir fayl shu qism bilan boshlanadi. Beshta qatorning hammasi shart:

```md
---
title: "Maqola sarlavhasi"
description: "Maqola haqida bir gap."
date: 2026-12-28
cover: mening-rasmim
category: code
---
```

| Qator | Nima yoziladi |
| --- | --- |
| `title` | Sarlavha. Matnda uni qayta yozmang, sahifa oʻzi chiqaradi |
| `description` | Qisqa tavsif, Google va Telegramda koʻrinadi |
| `date` | Sana: yil-oy-kun. Eng yangisi birinchi turadi |
| `cover` | Muqova rasmining nomi, `.jpg` siz |
| `category` | `code` (Dasturlash), `growth` (Shaxsiy rivojlanish) yoki `thoughts` (Fikrlarim) |

## 3. Rasm qoʻshish

### Muqova

1. Rasmni `src/assets/covers/mening-rasmim.jpg` ga qoʻying. Faqat `.jpg` boʻlsin.
2. Fayl boshida `cover: mening-rasmim` deb yozing.

Muqova blog sahifasidagi kartada va maqola orqasida fon boʻlib koʻrinadi.

### Maqola ichidagi rasm

1. Rasmni `public/art/` papkasiga qoʻying, masalan `public/art/sxema.png`.
2. Rasm qayerda chiqishi kerak boʻlsa, shu qatorni oʻsha yerga yozing:

```md
![Rasmda nima borligi](/art/sxema.png)
```

Manzilda `public` yozilmaydi. Qatorning tepasi va pastida boʻsh qator qoldiring.

**Boshida:** fayl boshidagi ikkinchi `---` dan keyin darrov yozasiz.

```md
---

![Rasm tavsifi](/art/sxema.png)

Birinchi xatboshi.
```

**Oʻrtasida:** ikki xatboshi orasiga yozasiz.

```md
Birinchi xatboshi.

![Rasm tavsifi](/art/sxema.png)

Ikkinchi xatboshi.
```

**Oxirida:** eng oxirgi xatboshidan keyin yozasiz.

```md
Oxirgi xatboshi.

![Rasm tavsifi](/art/sxema.png)
```

## 4. Matnni bezash

| Nima kerak | Qanday yoziladi |
| --- | --- |
| **Qalin** | `**Qalin**` |
| *Qiya* | `*Qiya*` |
| ***Qalin va qiya*** | `***Qalin va qiya***` |
| ~~Oʻchirilgan~~ | `~~Oʻchirilgan~~` |
| `kod` | `` `kod` `` |
| [Havola](https://example.com) | `[Havola](https://example.com)` |

### Xatboshi

Yangi xatboshi uchun oraga **bitta boʻsh qator** qoldiring. Shunchaki Enter bosilsa, matn bir qatorda qoʻshilib ketadi.

### Sarlavhalar

`#` dan keyin boʻsh joy qoʻying. Bitta `#` ishlatmang, u maqola sarlavhasi uchun.

```md
## Katta boʻlim

### Uning ichidagi kichik boʻlim
```

### Roʻyxatlar

```md
- olma
- anor

1. Birinchi qadam
2. Ikkinchi qadam
```

### Iqtibos

```md
> Kamroq gapir, koʻproq ish qil.
```

### Ajratuvchi chiziq

Tepasi va pastida boʻsh qator boʻlsin:

```md
---
```

### Jadval

```md
| Til | Yil |
| --- | --- |
| Python | 1991 |
| Go | 2009 |
```

## 5. Kod yozish

Gap ichida bitta soʻz boʻlsa, bittadan teskari tirnoq: `` `git push` ``.

Bir necha qator boʻlsa, tepasi va pastiga uchtadan teskari tirnoq qoʻying. Tepadagisidan keyin til nomini yozing, shunda kod rangli chiqadi:

````md
```python
def salom(ism):
    print(f"Salom, {ism}!")
```
````

Koʻp ishlatiladigan nomlar: `python`, `js`, `ts`, `go`, `html`, `css`, `sql`, `json`, `bash`. Oddiy matn uchun `text`.

Teskari tirnoq (`` ` ``) klaviaturada `Esc` tugmasi ostida.

## 6. Toʻliq namuna

Nusxalab oling va ichini oʻzgartiring:

````md
---
title: "Python nega oson"
description: "Python bilan birinchi dasturimni qanday yozganim haqida."
date: 2026-12-28
cover: fundamentals
category: code
---

![Kod tepada, uni fundamental bilimlar koʻtarib turadi](/art/fundamentals.svg)

Men dasturlashni **Python** dan boshlaganman. Sababi *oddiy*: uni oʻqish oson.

## Birinchi dastur

`print` ekranga matn chiqaradi:

```python
ism = "Faxriddin"
print(f"Salom, {ism}!")
```

### Nima oʻrgandim

- har kuni ozgina yozish
- xatodan qoʻrqmaslik

1. Python oʻrnating
2. Fayl oching
3. Dasturni ishga tushiring

> Boshlash mukammal boʻlishdan muhimroq.

| Til | Yil |
| --- | --- |
| Python | 1991 |
| Go | 2009 |

---

Batafsil: [Python sayti](https://www.python.org).

![Birinchi qadamdan keyin yoʻl yuqoriga davom etadi](/art/start.svg)
````

## 7. Koʻrish va saytga chiqarish

Oʻz kompyuteringizda koʻrish, manzil `http://localhost:4321/blog`:

```bash
pnpm dev
```

Xato yoʻqligini tekshirish:

```bash
pnpm build
```

Saytga chiqarish. Push qilingach, Vercel saytni oʻzi yangilaydi:

```bash
git add .
git commit -m "Yangi maqola: Python nega oson"
git push
```

## Koʻp uchraydigan xatolar

- **Sayt yigʻilmayapti:** fayl boshidagi beshta qatordan biri yoʻq yoki `category` notoʻgʻri yozilgan.
- **Rasm chiqmayapti:** fayl nomi bir xil emas (`Rasm.jpg` va `rasm.jpg` boshqa-boshqa) yoki manzilga `public` yozilgan.
- **Muqova chiqmayapti:** rasm `.jpg` emas yoki `cover` ga `.jpg` qoʻshib yozilgan.
- **Sarlavhada tirnoq bor:** tashqarisiga bittalik tirnoq qoʻying: `title: 'Kitob: "Atom odatlar"'`.
