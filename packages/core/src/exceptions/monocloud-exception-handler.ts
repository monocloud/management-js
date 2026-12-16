import { IdentityValidationProblemDetails } from '../models/identity-validation-problem-details';
import { KeyValidationProblemDetails } from '../models/key-validation-problem-details';
import { ProblemDetails } from '../models/problem-details';
import { MonoCloudBadRequestException } from './monocloud-bad-request-exception';
import { MonoCloudConflictException } from './monocloud-conflict-exception';
import { MonoCloudIdentityValidationException } from './monocloud-identity-validation-exception';
import { MonoCloudException } from './monocloud-exception';
import { MonoCloudKeyValidationException } from './monocloud-key-validation-exception';
import { MonoCloudModelStateException } from './monocloud-model-state-exception';
import { MonoCloudNotFoundException } from './monocloud-not-found-exception';
import { MonoCloudResourceExhaustedException } from './monocloud-resource-exhausted-exception';
import { MonoCloudServerException } from './monocloud-server-exception';
import { MonoCloudUnauthorizedException } from './monocloud-unauthorized-exception';
import { MonoCloudPaymentRequiredException } from './monocloud-payment-required-exception';
import { MonoCloudForbiddenException } from './monocloud-forbidden-exception';
import { MonoCloudServiceUnavailableException } from './monocloud-service-unavailable-exception';

/**
 * The MonoCloud Exception Handler
 * @export
 * @class MonoCloudExceptionHandler
 */
export class MonoCloudExceptionHandler {
  /**
   * Converts the Problem Details returned from the server into an exception
   * @param problemDetails - The problem details returned from the server.
   */
  public static ThrowProblemErr(problemDetails: ProblemDetails): void {
    switch (problemDetails.status) {
      case 400:
        throw new MonoCloudBadRequestException(problemDetails);
      case 401:
        throw new MonoCloudUnauthorizedException(problemDetails);
      case 402:
        throw new MonoCloudPaymentRequiredException(problemDetails);
      case 403:
        throw new MonoCloudForbiddenException(problemDetails);
      case 404:
        throw new MonoCloudNotFoundException(problemDetails);
      case 409:
        throw new MonoCloudConflictException(problemDetails);
      case 422:
        if (problemDetails instanceof IdentityValidationProblemDetails) {
          throw new MonoCloudIdentityValidationException(problemDetails);
        }

        if (problemDetails instanceof KeyValidationProblemDetails) {
          throw new MonoCloudKeyValidationException(problemDetails);
        }

        throw new MonoCloudModelStateException(problemDetails);
      case 429:
        throw new MonoCloudResourceExhaustedException(problemDetails);
      case 500:
        throw new MonoCloudServerException(problemDetails);
      case 503:
        throw new MonoCloudServiceUnavailableException(problemDetails);
      default:
        throw new MonoCloudException(
          problemDetails.title ?? 'An Unknown Error Occured'
        );
    }
  }

  /**
   * Converts the error returned from the server into an exception
   * @param statusCode - The response status code.
   * @param message - The error message returned from the server.
   */
  public static ThrowErr(statusCode: number, message?: string): void {
    switch (statusCode) {
      case 400:
        throw new MonoCloudBadRequestException(message ?? 'Bad Request');
      case 401:
        throw new MonoCloudUnauthorizedException(message ?? 'Unauthorized');
      case 402:
        throw new MonoCloudPaymentRequiredException(
          message ?? 'Payment Required'
        );
      case 403:
        throw new MonoCloudForbiddenException(message ?? 'Forbidden');
      case 404:
        throw new MonoCloudNotFoundException(message ?? 'Not Found');
      case 409:
        throw new MonoCloudConflictException(message ?? 'Conflict');
      case 422:
        throw new MonoCloudModelStateException(
          message ?? 'Unprocessable entity'
        );
      case 429:
        throw new MonoCloudResourceExhaustedException(
          message ?? 'Resource Exhausted'
        );
      case 500:
        throw new MonoCloudServerException(message ?? 'Server Error');
      case 503:
        throw new MonoCloudServiceUnavailableException(
          message ?? 'Service Unavailable'
        );
      default:
        throw new MonoCloudException(message ?? 'An Unknown Error Occured');
    }
  }
}
