---
"@monocloud/management-core": minor
"@monocloud/management": minor
---

Expose `errorCode` on `MonoCloudUnauthorizedException`, which now extends `MonoCloudCodedException`. The error code of a 401 was previously only readable from `response.error_code`.
