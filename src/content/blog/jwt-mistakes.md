---
title: "5 JWT Authentication Mistakes That Quietly Break Your API Security"
description: "Five mistakes that pass every test and still leave an API open."
date: 2026-12-01T11:33:15+00:00
lang: en
cover: jwt
medium: https://medium.com/@faxriddinswe/5-jwt-authentication-mistakes-that-quietly-break-your-api-security-d07e7b1570a9
---

## The problem

JWT authentication is easy to get working and easy to get wrong. A login endpoint that returns a token and a dependency that checks it can pass every test and still leave your API open to attack. Here are five common mistakes and how to avoid them.

## 1. Not pinning the algorithm when decoding

Always tell the library which algorithms you accept. Never let the token’s own header decide.

```python
import jwt
data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
```

In PyJWT the algorithms argument is required for exactly this reason.

## 2. Tokens that never expire

A token without an exp claim is valid forever. If it leaks, you cannot stop it. Use short-lived access tokens (for example 15 minutes) and a separate refresh token.

```python
from datetime import datetime, timedelta, timezone
payload = {
    "sub": str(user.id),
    "exp": datetime.now(timezone.utc) + timedelta(minutes=15),
}
token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")
```

## 3. A weak or hardcoded secret

A short secret like "secret" can be guessed or brute-forced offline. Generate a long random value and load it from an environment variable, never from the source code.

```bash
openssl rand -hex 32
```

## 4. Putting sensitive data in the payload

A JWT is signed, not encrypted. Anyone who has the token can base64-decode the payload and read it. Keep only what you need, such as the user ID and role. Never put passwords, personal data or secrets inside.

## 5. Storing tokens in localStorage

Any JavaScript on the page can read localStorage, so a single XSS bug exposes every token. Many teams prefer HttpOnly, Secure cookies with a suitable SameSite setting. Cookies bring CSRF considerations, so choose with both risks in mind.

## Quick checklist

- Pin the algorithm list on decode.
- Set a short exp and use refresh tokens.
- Use a long random secret from the environment.
- Keep the payload minimal and non-sensitive.
- Choose token storage deliberately.
