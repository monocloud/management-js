import { ProblemDetails } from '../models/problem-details';
import { MonoCloudCodedException } from './monocloud-coded-exception';

/**
 * The MonoCloud Resource Exhausted Exception
 * @export
 * @class MonoCloudResourceExhaustedException
 */
export class MonoCloudResourceExhaustedException extends MonoCloudCodedException {
  /**
   * The number of seconds to wait before retrying. Undefined when the server did not send a `Retry-After` header in seconds.
   * @type {number}
   * @memberof MonoCloudResourceExhaustedException
   */
  retryAfter?: number;

  /**
   * The number of requests the exceeded limit allows. Undefined when the server did not send it.
   * @type {number}
   * @memberof MonoCloudResourceExhaustedException
   */
  limit?: number;

  /**
   * The number of requests left in the exceeded limit. Undefined when the server did not send it.
   * @type {number}
   * @memberof MonoCloudResourceExhaustedException
   */
  remaining?: number;

  /**
   * The time (in Epoch) at which the exceeded limit next frees up. Undefined when the server did not send it.
   * @type {number}
   * @memberof MonoCloudResourceExhaustedException
   */
  reset?: number;

  /**
   * Initializes the MonoCloudResourceExhaustedException Class
   * @param response - The problem details returned from the server.
   */
  constructor(response: ProblemDetails);

  /**
   * Initializes the MonoCloudResourceExhaustedException Class
   * @param message - The error message.
   */
  constructor(message: string);

  constructor(arg: ProblemDetails | string) {
    if (typeof arg === 'string') {
      super(arg);
    } else {
      super(arg);
    }
  }
}
