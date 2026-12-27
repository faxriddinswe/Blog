---
title: "FastAPI va SQLAlchemyʼda N+1 soʻrovlar: qanday topish va tuzatish"
description: "N+1 soʻrovlarni qanday payqash va bogʻlangan maʼlumotlarni birdaniga yuklash."
date: 2026-12-01T11:30:44+00:00
cover: nplus1
category: code
---

## Muammo

Bazada 10 ta qator boʻlganda endpoint yaxshi ishlaydi. 5 000 ta qatorda esa bir necha soniya oladi. Kod beozor koʻrinadi, lekin ORM ortda asosiy qatorlar uchun bitta soʻrov, keyin har bir qatorning bogʻlangan yozuvlari uchun yana bittadan soʻrov yuboradi. Bu **N+1 soʻrov muammosi**.

![Har foydalanuvchiga bittadan soʻrov oʻrniga jami ikkita soʻrov](/art/nplus1.svg)

## U qanday koʻrinadi

```python
users = session.execute(select(User)).scalars().all()   # 1 query
for user in users:
    print(len(user.posts))   # lazy load: 1 extra query per user
```

1 000 ta foydalanuvchi boʻlsa, bazaga 1 001 marta borib kelinadi. Har biri arzon, lekin birgalikda tez yigʻilib qoladi.

Eslatma: async SQLAlchemyʼda async kod ichidagi lazy loading odatda jimgina qoʻshimcha soʻrov yubormaydi, balki MissingGreenlet xatosini beradi. Quyidagi yechim ikkala holatda ham bir xil.

## Qanday payqash mumkin

- `create_engine(url, echo=True)` bilan SQL logini yoqing va turli ID bilan takrorlanayotgan bir xil soʻrovni qidiring.
- Developmentʼda har bir requestʼdagi soʻrovlar sonini tekshiring. Oʻnlab soʻrov yuboradigan roʻyxat endpointʼi xavf belgisi.
- Takrorlanayotgan soʻrovda EXPLAIN ANALYZEʼni ishga tushiring va bitta ishlash vaqtiga emas, necha marta ishlashiga ham qarang.

## Yechim: eager loading

SQLAlchemyʼga qaysi bogʻlanishlar kerakligini oldindan ayting, u ularni birdaniga yuklaydi.

```python
from sqlalchemy.orm import selectinload
stmt = select(User).options(selectinload(User.posts))
users = (await session.execute(stmt)).scalars().all()
```

selectinload yuklangan hamma foydalanuvchining postlarini IN sharti bilan bitta qoʻshimcha soʻrovda oladi. Jami N+1 emas, 2 ta soʻrov. Many-to-one bogʻlanishlar uchun joinedload koʻpincha yaxshi tanlov, chunki u bitta JOIN ishlatadi.

## Xulosa

- Endpointʼga qaysi bogʻlanishlar kerakligini hal qiling va ularni aniq yuklang.
- Lazy bogʻlanishi bor ORM obyektlarini toʻgʻridan-toʻgʻri response modelʼga qaytarmang.
- Developmentʼda soʻrovlar sonini logga yozing, regressiya erta koʻrinadi.
- Roʻyxat endpointʼlarini 10 ta qator bilan emas, haqiqiy hajmdagi maʼlumot bilan sinang.
