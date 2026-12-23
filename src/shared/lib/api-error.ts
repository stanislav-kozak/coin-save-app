import messages from '@/shared/i18n/messages/uk.json';

export type ErrorMessageKey = keyof typeof messages.errors;

const KNOWN_CODES = new Set<string>(Object.keys(messages.errors));

/** Key under `errors.*` to show for an API error; never the backend's raw message. */
export function getErrorCode(error: unknown): ErrorMessageKey {
  // Our own throttling carries a generic code (HTTP_ERROR); the status is what the user needs to know.
  // A specific 429 (an AI provider limiting the user's key: AI_RATE_LIMITED) keeps its own text.
  if (
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    error.statusCode === 429 &&
    !('code' in error && error.code === 'AI_RATE_LIMITED')
  ) {
    return 'TOO_MANY_REQUESTS';
  }
  // Too large an upload: the proxy may answer before the API does, without our error shape.
  if (
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    error.statusCode === 413
  ) {
    return 'PAYLOAD_TOO_LARGE';
  }
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof error.code === 'string' &&
    KNOWN_CODES.has(error.code)
  ) {
    return error.code as ErrorMessageKey;
  }
  return 'UNKNOWN_ERROR';
}
