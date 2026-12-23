# @monocloud/management

## 0.7.0

### Minor Changes

- c5e2604: Expose `errorCode` on `MonoCloudResourceExhaustedException`, which now extends `MonoCloudCodedException`. The error code of a 429 was previously only readable from `response.error_code`. The exception also carries the rate limit the server reported, as `retryAfter`, `limit`, `remaining` and `reset`.

### Patch Changes

- Updated dependencies [c5e2604]
  - @monocloud/management-core@0.7.0

## 0.6.0

### Minor Changes

- 3bae648: Expose `errorCode` on `MonoCloudUnauthorizedException`, which now extends `MonoCloudCodedException`. The error code of a 401 was previously only readable from `response.error_code`.

### Patch Changes

- 3bae648: Throw the exception matching the status when an error response has neither a body nor a status text, as over HTTP/2. It was previously reported as a plain `MonoCloudException` with the message "Something went wrong."
- Updated dependencies [3bae648]
- Updated dependencies [3bae648]
  - @monocloud/management-core@0.6.0

## 0.5.0

### Minor Changes

- f31c756: Add `MonoCloudServiceUnavailableException` for 503 responses. It keeps the problem details and exposes `errorCode`. A 503 was previously reported as a plain `MonoCloudException` without either.

### Patch Changes

- Updated dependencies [f31c756]
  - @monocloud/management-core@0.5.0

## 0.4.1

### Patch Changes

- f64f07d: Preserve every Set-Cookie response header as a string array in `response.headers['set-cookie']`, including responses from paginated requests. Other headers remain strings. Server-side consumers can forward each cookie separately without losing authentication, browser-binding, or logout cookies, or splitting Expires dates on commas. Browsers still hide Set-Cookie from JavaScript. Add descriptions for configuration and response properties.
- Updated dependencies [f64f07d]
  - @monocloud/management-core@0.4.1

## 0.4.0

### Patch Changes

- bc3b680: Add cancellable server-sent event iteration to the shared client runtime. Events preserve their names, text payloads, and IDs. Aborting the supplied signal or breaking the loop closes the stream, and server EOF ends iteration without reconnecting. Streaming requests reuse existing HTTP error mapping and do not inherit the ordinary JSON request timeout.

  Preserve request headers and caller-provided cancellation signals in the default fetcher so streaming requests work through the existing transport abstraction.

  Update development dependencies across both packages, upgrade pnpm to 12.6.0, and migrate the TypeScript 6 configuration to Node16 module resolution.

- Updated dependencies [bc3b680]
  - @monocloud/management-core@0.4.0

## 0.3.0

### Patch Changes

- Updated dependencies [ca97c89]
  - @monocloud/management-core@0.3.0

## 0.2.11

### Patch Changes

- d4e601f: Updated SDKs to latest APIs
  - @monocloud/management-core@0.2.11

## 0.2.10

### Patch Changes

- fe10e58: Updated SDKs to latest APIs
- Updated dependencies [fe10e58]
  - @monocloud/management-core@0.2.10

## 0.2.9

### Patch Changes

- 49e0579: CI fix release
- Updated dependencies [49e0579]
  - @monocloud/management-core@0.2.9

## 0.2.8

### Patch Changes

- 3424290: Updated to the latest API version
  - @monocloud/management-core@0.2.8

## 0.2.7

### Patch Changes

- a6e67a6: - Add network zones, API access policies, and S3 trust store sources to management SDK
  - @monocloud/management-core@0.2.7

## 0.2.6

### Patch Changes

- fa8c021: Refactor environment variable names for consistency in MonoCloudManagementClient
  - @monocloud/management-core@0.2.6

## 0.2.5

### Patch Changes

- 6c4d62e: Update management SDK models with consent settings and subscription tier notes
  - Add enable_consent field to Application, CreateApplicationRequest, and PatchApplicationRequest
  - Document subscription tier requirements (Secure+, Pro, ScaleX) across consent, PAR, channel logout, sign-up restrictions, and removeApplicationFromGroup
  - Remove immutable identifier fields from PATCH requests: audience (PatchApiResourceRequest) and name (PatchApiScopeRequest, PatchScopeRequest, PatchClaimResourceRequest)
  - @monocloud/management-core@0.2.5

## 0.2.4

### Patch Changes

- 4d4ff73: Refactored clients API
  - @monocloud/management-core@0.2.4

## 0.2.3

### Patch Changes

- 6184bbc: Add change password endpoint
  - @monocloud/management-core@0.2.3

## 0.2.2

### Patch Changes

- 9d5b5b6: - Refactor terminology: replace 'blacklist' with 'blocklist' and 'whitelist' with 'allowlist'
  - Added 'UsageThresholdReached' event code
  - Added IsSessionBound property
  - @monocloud/management-core@0.2.2

## 0.2.1

### Patch Changes

- Updated dependencies [dee26f6]
  - @monocloud/management-core@0.2.1

## 0.2.0

### Minor Changes

- 656b183: Version bump

### Patch Changes

- Updated dependencies [656b183]
  - @monocloud/management-core@0.2.0

## 0.1.5

### Patch Changes

- 3a40217: Version bump
- Updated dependencies [3a40217]
  - @monocloud/management-core@0.1.5

## 0.1.4

### Patch Changes

- 9d6da52: Combined Admin and Identity SDK
  - @monocloud/management-core@0.1.4
