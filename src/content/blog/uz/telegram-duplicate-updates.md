---
title: "Telegram bot xabarni ikki marta qayta ishlayaptimi? Takroriy update va race condition yechimi"
description: "Nega bot productionʼda ikki marta javob beradi va takroriy update hamda yoʻqolgan yozuvlarni qanday toʻxtatish mumkin."
date: 2026-12-01T11:37:51+00:00
cover: telegram
category: code
---

## Muammo

Telegram bot testda yaxshi ishlaydi, productionʼda esa ikki marta javob beradi, bitta yozuvni ikki marta saqlaydi yoki toʻlovni ikki marta oʻtkazadi. Bunday xatolarni qayta hosil qilish qiyin, chunki ular vaqtga bogʻliq. Koʻpchiligi uchta sababdan kelib chiqadi.

![Bot 200 OK javobini darhol qaytaradi, ogʻir ish navbatga tushadi](/art/telegram.svg)

## 1-sabab: webhook sekin javob beradi

Telegram webhookʼingizga update yuborganda tezda muvaffaqiyatli HTTP javob kutadi. Handler sekin ishlasa yoki xato qaytarsa, Telegram oʻsha updateʼni yana yuboradi. Handler hamma ishni javob berishdan oldin bajarsa, qayta yuborishlar takrorlarga olib keladi.

**Yechim:** soʻrovni tez tasdiqlang, ogʻir ishni esa fonda bajaring (task queue yoki background task).

## 2-sabab: updateʼlarni bir nechta nusxa oʻqiydi

Long pollingʻda botning ikki nusxasini bir vaqtda ishga tushirish ziddiyat keltiradi. Bitta bot uchun getUpdatesʼni bir nechta jarayon chaqirsa, Telegram 409 Conflict xatosini qaytaradi. Webhookʼda esa load balancer ortidagi har bir nusxa qayta yuborilgan soʻrovlarni olishi mumkin. Faqat kerakli miqdordagi worker ishlayotganiga ishonch hosil qiling.

## 3-sabab: idempotentlik yoʻq

Har bir updateʼning oʻz `update_id` raqami bor. Qayta ishlangan IDʼlarni saqlang va takrorlarni oʻtkazib yuboring. Eng ishonchli yoʻl bazadagi unique constraint, chunki u ikki worker poyga qilganda ham ishlaydi.

```python
from sqlalchemy.dialects.postgresql import insert
stmt = insert(ProcessedUpdate).values(update_id=uid).on_conflict_do_nothing()
result = await session.execute(stmt)
if result.rowcount == 0:
    return  # already handled
```

Baza drayveringiz bu soʻrov uchun rowcountʼni qanday qaytarishini tekshiring. Aniqroq tekshiruv kerak boʻlsa, RETURNINGʻdan foydalaning.

## Umumiy maʼlumotdagi race condition

Bitta foydalanuvchining ikki xabari bir vaqtda qayta ishlanishi mumkin, masalan, u tugmani ikki marta bosganda. Ikkalasi ham balansni oʻqib, oʻzgartirib, qayta yozsa, bitta oʻzgarish yoʻqoladi. Ishlayotgan paytingizda qatorni qulflang.

```python
stmt = select(Account).where(Account.id == account_id).with_for_update()
account = (await session.execute(stmt)).scalar_one()
```

Oddiy hisoblagichlar uchun bitta atomar `UPDATE ... SET value = value + 1` yanada yaxshi.

## Xulosa

- Telegramʼga tez javob bering, ishni fonda bajaring.
- Har bir bot tokeni uchun faqat bitta polling jarayoni ishlasin.
- `update_id`ni unique constraint bilan saqlang.
- Umumiy holat uchun qator qulfi yoki atomar update ishlating.
