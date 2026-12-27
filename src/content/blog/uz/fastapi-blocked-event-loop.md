---
title: "Nega async def FastAPIʼni tezlashtirmaydi: bloklangan event loopʼni tuzatish"
description: "Bitta bloklovchi chaqiruv boshqa hamma soʻrovni kuttiradi. Event loopʼni boʻshatishning uch yoʻli."
date: 2026-12-01T11:35:11+00:00
cover: eventloop
category: code
---

## Muammo

Endpointʼlaringizni async defʼga oʻtkazdingiz va tezlik kutdingiz. Aksincha, bitta sekin soʻrov qolgan hammasini kuttirib qoʻyyapti. Sabab deyarli har doim **bloklangan event loop**.

![Bitta bloklovchi soʻrov qolganlarini kuttiradi, await esa ularni oʻtkazib yuboradi](/art/eventloop.svg)

## Nega shunday boʻladi

Async server koʻp soʻrovni bitta event loopʼda bajaradi. async def ichidagi kod shu loopʼni boʻlishadi. U bloklovchi narsani chaqirsa, chaqiruv tugaguncha butun loop toʻxtaydi va boshqa hech bir soʻrov oldinga siljimaydi.

```python
@app.get("/report")
async def report():
    time.sleep(5)  # blocks the entire event loop
    return {"ok": True}
```

Odatiy aybdorlar: `time.sleep()`, requests kutubxonasi, sinxron baza drayverlari, fayl yoki rasm bilan ishlash va ogʻir CPU ishlari.

## 1-yechim: async kutubxonalar

Bloklovchi chaqiruvlarni async variantiga almashtiring va await qiling.

```python
import httpx
async with httpx.AsyncClient() as client:
    response = await client.get(url)
await asyncio.sleep(5)
```

## 2-yechim: bloklovchi kodni threadʼga oʻtkazing

Async varianti boʻlmasa, bloklovchi funksiyani worker threadʼda ishga tushiring, loop boʻsh qoladi.

```python
result = await asyncio.to_thread(blocking_function, arg)
```

## 3-yechim: oddiy def endpoint

FastAPI oddiy def endpointʼlarni thread poolʼda bajaradi. Butun endpoint bloklovchi boʻlsa, oddiy def koʻpincha eng sodda va xavfsiz tanlov.

## Ogʻir CPU ishlari

Pythonʼda sof CPU ishiga threadʼlar koʻp yordam bermaydi. Bunday vazifalar uchun process pool yoki fondagi worker navbatidan foydalaning.

## Aybdorni qanday topish mumkin

- asyncioʻni debug rejimida ishga tushiring. U juda uzoq ishlagan callbackʼlarni logga yozadi.
- Shubhali chaqiruvlar atrofiga vaqt oʻlchovchi log qoʻshing.
- Bir nechta parallel soʻrov bilan yuklama testi oʻtkazing. Bloklangan loopʼda kechikish parallel soʻrovlar soni bilan birga oʻsadi.

## Xulosa

- async def faqat ichidagi hamma narsa bloklamaydigan boʻlsa yordam beradi.
- Avval async kutubxonalar, keyin `asyncio.to_thread`, keyin oddiy def.
- Ogʻir CPU vazifalarini event loopʼga emas, workerʼlarga yuboring.
