---
"@monocloud/management-core": minor
"@monocloud/management": minor
---

Expose `errorCode` on `MonoCloudResourceExhaustedException`, which now extends `MonoCloudCodedException`. The error code of a 429 was previously only readable from `response.error_code`. The exception also carries the rate limit the server reported, as `retryAfter`, `limit`, `remaining` and `reset`.
