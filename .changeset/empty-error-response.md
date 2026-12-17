---
"@monocloud/management-core": patch
"@monocloud/management": patch
---

Throw the exception matching the status when an error response has neither a body nor a status text, as over HTTP/2. It was previously reported as a plain `MonoCloudException` with the message "Something went wrong."
