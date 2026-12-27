---
title: "N+1 Queries in FastAPI and SQLAlchemy: How to Spot Them and Fix Them"
description: "How to spot N+1 queries in FastAPI and SQLAlchemy, and load relationships in bulk."
date: 2026-12-01T11:30:44+00:00
lang: en
cover: nplus1
medium: https://medium.com/@faxriddinswe/n-1-queries-in-fastapi-and-sqlalchemy-how-to-spot-them-and-fix-them-0fa547f71b77
---

## The problem

Your endpoint works fine with 10 rows in the database. With 5,000 rows it takes seconds. The code looks innocent, but behind the scenes the ORM is sending one query to load the parent rows and then one extra query for every parent to load its children. That is the **N+1 query problem**.

## What it looks like

```python
users = session.execute(select(User)).scalars().all()   # 1 query
for user in users:
    print(len(user.posts))   # lazy load: 1 extra query per user
```

If there are 1,000 users, that is 1,001 round trips to the database. Each trip is cheap, but together they add up fast.

Note: with async SQLAlchemy, lazy loading inside async code usually fails with a MissingGreenlet error instead of silently running extra queries. The fix below is the same in both cases.

## How to spot it

- Turn on SQL logging with create\_engine(url, echo=True) and look for the same query repeating with different IDs.
- Check the number of queries per request in development. A list endpoint that runs dozens of queries is a red flag.
- Run EXPLAIN ANALYZE on the repeated query to see how often it runs, not only how long one run takes.

## The fix: eager loading

Tell SQLAlchemy up front which relationships you need, so it loads them in bulk.

```python
from sqlalchemy.orm import selectinload
stmt = select(User).options(selectinload(User.posts))
users = (await session.execute(stmt)).scalars().all()
```

selectinload runs one extra query that fetches all posts for all loaded users with an IN clause. The total is 2 queries instead of N+1. For many-to-one relationships, joinedload is often a good choice because it uses a single JOIN.

## Takeaways

- Decide which relationships an endpoint needs and load them explicitly.
- Do not return ORM objects with lazy relationships straight into response models.
- Log query counts in development so regressions show up early.
- Always test list endpoints with realistic amounts of data, not 10 rows.
