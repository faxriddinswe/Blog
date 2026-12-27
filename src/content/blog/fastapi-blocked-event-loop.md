---
title: "Why async def Doesn't Make Your FastAPI App Fast: Fixing a Blocked Event Loop"
description: "One blocking call can make every other request wait. Three ways to free the event loop."
date: 2026-12-01T11:35:11+00:00
lang: en
cover: eventloop
medium: https://medium.com/@faxriddinswe/why-async-def-doesnt-make-your-fastapi-app-fast-fixing-a-blocked-event-loop-1b2083cf6de0
---

## The problem

You switched your endpoints to async def and expected better performance. Instead, one slow request makes every other request wait. The cause is almost always a **blocked event loop**.

## Why it happens

An async server runs many requests on a single event loop. Code in async def shares that loop. When it calls something blocking, the whole loop stops until the call finishes, and no other request can make progress.

```python
@app.get("/report")
async def report():
    time.sleep(5)  # blocks the entire event loop
    return {"ok": True}
```

Typical culprits are time.sleep(), the requests library, synchronous database drivers, file or image processing and heavy CPU work.

## Fix 1: use async libraries

Replace blocking calls with their async versions and await them.

```python
import httpx
async with httpx.AsyncClient() as client:
    response = await client.get(url)
await asyncio.sleep(5)
```

## Fix 2: move blocking code to a thread

If there is no async version, run the blocking function in a worker thread so the loop stays free.

```python
result = await asyncio.to_thread(blocking_function, arg)
```

## Fix 3: use a plain def endpoint

FastAPI runs normal def endpoints in a thread pool. If the whole endpoint is blocking, a plain def is often the simplest and safest choice.

## CPU-heavy work

Threads do not help much with pure CPU work in Python. Use a process pool or a background worker queue for that kind of job.

## How to find the blocker

- Run asyncio in debug mode. It logs callbacks that take too long.
- Add timing logs around suspicious calls.
- Load test with several parallel requests. A blocked loop shows up as latency that grows with concurrency.

## Takeaways

- async def only helps when everything inside it is non-blocking.
- Prefer async libraries, then asyncio.to\_thread, then plain def.
- Send CPU-heavy jobs to workers, not to the event loop.
