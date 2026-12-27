---
title: "API xavfsizligini sezdirmay buzadigan 5 ta JWT xatosi"
description: "Hamma testdan oʻtadigan, lekin APIʼni ochiq qoldiradigan beshta xato."
date: 2026-12-01T11:33:15+00:00
cover: jwt
category: code
---

## Muammo

JWT autentifikatsiyani ishlatib yuborish ham, xato qilish ham oson. Token qaytaradigan login endpoint va uni tekshiradigan dependency hamma testdan oʻtishi, shunda ham API hujumga ochiq qolishi mumkin. Quyida beshta koʻp uchraydigan xato va ulardan qochish yoʻllari.

![JWT uch qismdan iborat: header, payload va signature](/art/jwt.svg)

## 1. Decode paytida algoritmni belgilamaslik

Kutubxonaga qaysi algoritmlarni qabul qilishingizni doim ayting. Bu qarorni tokenning oʻz headerʼiga topshirmang.

```python
import jwt
data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
```

PyJWTʼda algorithms argumenti aynan shu sababli majburiy.

## 2. Muddati tugamaydigan tokenlar

exp maydoni yoʻq token abadiy yaroqli. U sizib chiqsa, toʻxtata olmaysiz. Qisqa muddatli access token (masalan, 15 daqiqa) va alohida refresh token ishlating.

```python
from datetime import datetime, timedelta, timezone
payload = {
    "sub": str(user.id),
    "exp": datetime.now(timezone.utc) + timedelta(minutes=15),
}
token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")
```

## 3. Zaif yoki kodga yozib qoʻyilgan maxfiy kalit

"secret" kabi qisqa kalitni taxmin qilish yoki offline brute-force bilan topish mumkin. Uzun tasodifiy qiymat yarating va uni kodga emas, environment variableʼga yozing.

```bash
openssl rand -hex 32
```

## 4. Payload ichida maxfiy maʼlumot

JWT imzolanadi, lekin shifrlanmaydi. Token qoʻlida boʻlgan har kim payloadʼni base64 orqali ochib oʻqiy oladi. Faqat keraklisini saqlang, masalan user ID va rol. Parol, shaxsiy maʼlumot yoki maxfiy kalitlarni hech qachon qoʻymang.

## 5. Tokenni localStorageʼda saqlash

Sahifadagi istalgan JavaScript localStorageʼni oʻqiy oladi, demak bitta XSS xatosi hamma tokenni oshkor qiladi. Koʻp jamoalar mos SameSite sozlamasi bor HttpOnly, Secure cookieʼlarni afzal koʻradi. Cookieʼlar CSRF masalasini olib keladi, shuning uchun ikkala xavfni ham hisobga oling.

## Qisqa roʻyxat

- Decodeʼda algoritmlar roʻyxatini belgilang.
- Qisqa exp qoʻying va refresh token ishlating.
- Environmentʼdan olinadigan uzun tasodifiy kalit ishlating.
- Payloadʼni kichik va maxfiy maʼlumotsiz saqlang.
- Token saqlanadigan joyni oʻylab tanlang.
