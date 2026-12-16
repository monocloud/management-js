---
"@monocloud/management-core": minor
"@monocloud/management": minor
---

Add `MonoCloudServiceUnavailableException` for 503 responses. It keeps the problem details and exposes `errorCode`. A 503 was previously reported as a plain `MonoCloudException` without either.
