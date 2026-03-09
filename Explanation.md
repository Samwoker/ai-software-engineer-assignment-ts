# EXPLANATION.md

## What was the bug?

The HTTP client only refreshed the OAuth2 token when the token was `null` or an expired `OAuth2Token` instance.
If the token existed as a plain object (for example `{ accessToken, expiresAt }`), it was treated as valid because it was truthy, but it was not an instance of `OAuth2Token`.
As a result, the Authorization header was not set and the request was sent without authentication.

---

## Why did it happen?

The code relied on `instanceof OAuth2Token` to determine validity.
When tokens are deserialized from JSON, cache, or external storage, they lose their class prototype and become plain objects.
Because of this, the expiration check and header assignment were skipped.

---

## Why does the fix solve it?

The fix refreshes the token unless it is a non-expired `OAuth2Token` instance.
This guarantees that missing, expired, or plain-object tokens are replaced with a valid token before making an API request.
The change is minimal and does not modify unrelated behavior.

---

## Edge case not covered

A malformed `OAuth2Token` instance (e.g., `expiresAt = NaN` or invalid internal state) would still be treated as valid until expiration logic fails.
