---
title: "Telegram Bot Handling Messages Twice? Fixing Duplicate Updates and Race Conditions"
description: "Why a bot replies twice in production, and how to stop duplicate updates and lost writes."
date: 2026-12-01T11:37:51+00:00
lang: en
cover: telegram
medium: https://medium.com/@faxriddinswe/telegram-bot-handling-messages-twice-fixing-duplicate-updates-and-race-conditions-4db58484415c
---

## The problem

A Telegram bot works in testing, then in production it replies twice, saves the same record two times, or applies a payment twice. These bugs are hard to reproduce because they depend on timing. Most of them come from three causes.

## Cause 1: slow webhook responses

When Telegram sends an update to your webhook, it expects a successful HTTP response quickly. If your handler is slow or returns an error, Telegram sends the same update again. If your handler does all the work before responding, retries lead to duplicates.

**Fix:** acknowledge the request fast and do the heavy work in the background (a task queue or background task).

## Cause 2: several instances reading updates

With long polling, running two copies of the bot at once causes conflicts. Telegram returns a 409 Conflict error when more than one process calls getUpdates for the same bot. With a webhook, several instances behind a load balancer can each handle retries. Make sure only the intended number of workers are running.

## Cause 3: no idempotency

Every update has a unique update\_id. Store the IDs you have handled and skip repeats. A unique constraint in the database is the safest way, because it works even when two workers race.

```python
from sqlalchemy.dialects.postgresql import insert
stmt = insert(ProcessedUpdate).values(update_id=uid).on_conflict_do_nothing()
result = await session.execute(stmt)
if result.rowcount == 0:
    return  # already handled
```

Check how your database driver reports rowcount for this statement, and use RETURNING if you prefer a more explicit check.

## Race conditions on shared data

Two messages from the same user can be processed at the same time, for example when the user taps a button twice. If both read a balance, change it and write it back, one change is lost. Lock the row while you work on it.

```python
stmt = select(Account).where(Account.id == account_id).with_for_update()
account = (await session.execute(stmt)).scalar_one()
```

For simple counters, a single atomic UPDATE ... SET value = value + 1 is even better.

## Takeaways

- Respond to Telegram quickly and process in the background.
- Run exactly one polling process per bot token.
- Record update\_id with a unique constraint.
- Use row locks or atomic updates for shared state.
