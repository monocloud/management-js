import { ProblemDetails } from '../models/problem-details';
import { MonoCloudCodedException } from './monocloud-coded-exception';

/**
 * The MonoCloud Service Unavailable Exception
 * @export
 * @class MonoCloudServiceUnavailableException
 */
export class MonoCloudServiceUnavailableException extends MonoCloudCodedException {
  /**
   * Initializes the MonoCloudServiceUnavailableException Class
   * @param response - The problem details returned from the server.
   */
  constructor(response: ProblemDetails);

  /**
   * Initializes the MonoCloudServiceUnavailableException Class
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
