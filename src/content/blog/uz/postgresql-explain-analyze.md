---
title: "PostgreSQL soʻrovi sekinmi? EXPLAIN ANALYZEʼni oʻqing va toʻgʻri indeks qoʻshing"
description: "Avval soʻrov rejasini oʻqing, keyin soʻrovga mos bitta indeks qoʻshing."
date: 2026-12-01T11:36:39+00:00
cover: postgres
category: code
---

## Muammo

Developmentʼda tez ishlagan API endpoint productionʼda sekinlashadi. Jadval oʻsgan, avval bir necha qatorga tegadigan soʻrov endi millionlab qatorni koʻrib chiqadi. Qaysi indeks kerakligini taxmin qilish kamdan-kam ish beradi. Soʻrov rejasini oʻqish esa ish beradi.

![Seq Scan hamma qatorni oʻqiydi, Index Scan faqat keraklisini](/art/postgres.svg)

## Odatiy sekin soʻrov

```sql
SELECT * FROM orders
WHERE user_id = 42
ORDER BY created_at DESC
LIMIT 20;
```

## 1-qadam: rejaga qarang

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders
WHERE user_id = 42
ORDER BY created_at DESC
LIMIT 20;
```

Natijada nimalarga eʼtibor berish kerak:

- Katta jadvalda **Seq Scan**: PostgreSQL har bir qatorni oʻqiyapti.
- Juda katta **Rows Removed by Filter** soni: ishning koʻpi bekorga ketyapti.
- Koʻp qator ustida alohida **Sort** qadami.
- Vaqt qayerga ketayotganini koʻrish uchun har bir tugunning **actual time** qiymati.

Ehtiyot boʻling: EXPLAIN ANALYZE soʻrovni haqiqatan bajaradi. INSERT, UPDATE yoki DELETE uchun uni tranzaksiya ichida ishga tushirib, rollback qiling.

## 2-qadam: soʻrovga mos indeks qoʻshing

Filtr ustuni birinchi, saralash ustuni ikkinchi turadi. Shunda baza qatorlarni tayyor tartibda oʻqiydi.

```sql
CREATE INDEX CONCURRENTLY idx_orders_user_created
ON orders (user_id, created_at DESC);
```

CONCURRENTLY indeksni jadvalga yozishni toʻsmasdan quradi. U tranzaksiya bloki ichida ishlamaydi, shuning uchun migratsiya vositalarida maxsus sozlama kerak boʻlishi mumkin.

## 3-qadam: qayta tekshiring

Oʻsha `EXPLAIN (ANALYZE, BUFFERS)`ni yana ishga tushiring. Endi Index Scan koʻrinishi, alohida Sort qadami esa yoʻqolishi kerak. Planner indeksni baribir ishlatmasa, statistikani yangilash uchun `ANALYZE orders;` ni bajaring.

## Koʻp uchraydigan tuzoqlar

- Indekslangan ustunga funksiya qoʻllash, masalan `WHERE lower(email) = ...`, oddiy indeksni chetlab oʻtadi. Buning oʻrniga expression index ishlating.
- Boshida wildcard bor `LIKE '%text'` oddiy B-tree indeksdan foydalana olmaydi.
- Ortiqcha indekslar yozishni sekinlashtiradi va diskni egallaydi. Faqat haqiqiy soʻrovlar uchun qoʻshing.
- Kichik jadvalda sequential scan koʻpincha eng yaxshi reja, indeksni majburlamang.

## Xulosa

- Avval `EXPLAIN (ANALYZE, BUFFERS)` bilan oʻlchang.
- Indeksni soʻrovning WHERE va ORDER BY qismiga moslang.
- Har bir oʻzgarishdan keyin yangi rejani tekshiring.
