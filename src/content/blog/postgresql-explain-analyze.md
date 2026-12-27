---
title: "Slow PostgreSQL Query? Read EXPLAIN ANALYZE and Add the Right Index"
description: "Read the query plan first, then add the one index that matches the query."
date: 2026-12-01T11:36:39+00:00
lang: en
cover: postgres
medium: https://medium.com/@faxriddinswe/slow-postgresql-query-read-explain-analyze-and-add-the-right-index-7adda821c5cc
---

## The problem

An API endpoint that was fast in development becomes slow in production. The database table has grown, and a query that once touched a few rows now scans millions. Guessing which index to add rarely works. Reading the query plan does.

## A typical slow query

```sql
SELECT * FROM orders
WHERE user_id = 42
ORDER BY created_at DESC
LIMIT 20;
```

## Step 1: look at the plan

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders
WHERE user_id = 42
ORDER BY created_at DESC
LIMIT 20;
```

Things to look for in the output:

- **Seq Scan** on a large table, which means PostgreSQL reads every row.
- **Rows Removed by Filter** with a huge number, which means most of the work is thrown away.
- An explicit **Sort** step on many rows.
- The **actual time** of each node, to see where the time goes.

Be careful: EXPLAIN ANALYZE really executes the statement. For INSERT, UPDATE or DELETE, run it inside a transaction and roll back.

## Step 2: add an index that matches the query

The filter column comes first and the sort column second, so the database can read rows already in the right order.

```sql
CREATE INDEX CONCURRENTLY idx_orders_user_created
ON orders (user_id, created_at DESC);
```

CONCURRENTLY builds the index without blocking writes on the table. It cannot run inside a transaction block, so migration tools may need a special setting for it.

## Step 3: check again

Run the same EXPLAIN (ANALYZE, BUFFERS). You should now see an Index Scan and no separate Sort step. If the planner still ignores the index, run ANALYZE orders; to refresh table statistics.

## Common traps

- Functions on indexed columns, such as WHERE lower(email) = ..., skip a normal index. Use an expression index instead.
- A LIKE '%text' pattern with a leading wildcard cannot use a normal B-tree index.
- Too many indexes slow down writes and use disk space. Add them for real queries only.
- On tiny tables a sequential scan is often the best plan, so do not force an index.

## Takeaways

- Measure first with EXPLAIN (ANALYZE, BUFFERS).
- Match the index to the WHERE and ORDER BY of the query.
- Verify the new plan after every change.
