/**
 * Readable companion to the httpOnly session cookie: '1' signed in, '0' signed
 * out, absent when this browser has not been asked yet. A display hint only;
 * never use it for authorization.
 */
export const SESSION_HINT_COOKIE = 'tarot_signed_in';

/** False only when the browser is known to be signed out. */
export function mayHaveSession(cookieString: string): boolean {
  return !cookieString.split(/;\s*/).includes(`${SESSION_HINT_COOKIE}=0`);
}
