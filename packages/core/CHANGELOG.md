# @monocloud/management-core

## 0.7.0

### Minor Changes

- c5e2604: Expose `errorCode` on `MonoCloudResourceExhaustedException`, which now extends `MonoCloudCodedException`. The error code of a 429 was previously only readable from `response.error_code`. The exception also carries the rate limit the server reported, as `retryAfter`, `limit`, `remaining` and `reset`.

## 0.6.0

### Minor Changes

- 3bae648: Expose `errorCode` on `MonoCloudUnauthorizedException`, which now extends `MonoCloudCodedException`. The error code of a 401 was previously only readable from `response.error_code`.

### Patch Changes

- 3bae648: Throw the exception matching the status when an error response has neither a body nor a status text, as over HTTP/2. It was previously reported as a plain `MonoCloudException` with the message "Something went wrong."

## 0.5.0

### Minor Changes

- f31c756: Add `MonoCloudServiceUnavailableException` for 503 responses. It keeps the problem details and exposes `errorCode`. A 503 was previously reported as a plain `MonoCloudException` without either.

## 0.4.1

### Patch Changes

- f64f07d: Preserve every Set-Cookie response header as a string array in `response.headers['set-cookie']`, including responses from paginated requests. Other headers remain strings. Server-side consumers can forward each cookie separately without losing authentication, browser-binding, or logout cookies, or splitting Expires dates on commas. Browsers still hide Set-Cookie from JavaScript. Add descriptions for configuration and response properties.

## 0.4.0

### Minor Changes

- bc3b680: Add cancellable server-sent event iteration to the shared client runtime. Events preserve their names, text payloads, and IDs. Aborting the supplied signal or breaking the loop closes the stream, and server EOF ends iteration without reconnecting. Streaming requests reuse existing HTTP error mapping and do not inherit the ordinary JSON request timeout.

  Preserve request headers and caller-provided cancellation signals in the default fetcher so streaming requests work through the existing transport abstraction.

  Update development dependencies across both packages, upgrade pnpm to 12.6.0, and migrate the TypeScript 6 configuration to Node16 module resolution.

## 0.3.0

### Minor Changes

- ca97c89: Exposed the error code the api reports as `errorCode` on the exceptions of the statuses that carry one (400, 402, 403, 404, 409), through a new `MonoCloudCodedException` base, typed `error_code` and `trace_id` on `ProblemDetails`, and added an overridable `throwProblem` seam to `MonoCloudClientBase` so an sdk can throw its own exception for the errors its api declares

## 0.2.11

## 0.2.10

### Patch Changes

- fe10e58: Updated SDKs to latest APIs

## 0.2.9

### Patch Changes

- 49e0579: CI fix release

## 0.2.8

## 0.2.7

## 0.2.6

## 0.2.5

## 0.2.4

## 0.2.3

## 0.2.2

## 0.2.1

### Patch Changes

- dee26f6: Fix exception handling for 403 status code by using MonoCloudForbiddenException

## 0.2.0

### Minor Changes

- 656b183: Version bump

## 0.1.5

### Patch Changes

- 3a40217: Version bump

## 0.1.4

## 0.1.3

### Patch Changes

- 23d39e4: Added Unused Imports Plugin for ESLint
- 10c4b1c: Admin - Added New Fields
- b6e9fbb: Identity - Added New Fields & Updated Descriptions

## 0.1.2

### Patch Changes

- 4d39fec: Changed Repository Url

## 0.1.1

### Patch Changes

- 9051170: Initial Release of the MonoCloud Management SDKs
