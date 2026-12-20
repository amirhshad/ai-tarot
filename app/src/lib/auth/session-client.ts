import { mayHaveSession } from './session-hint';

/** Response of GET /api/auth/me. */
export interface SessionResponse {
  user: { id: string; email: string } | null;
  profile: { display_name: string | null; language: string; tier: string } | null;
  credits: { balance: number; grant: number } | null;
}

/** The header shows an email and a tier, which rarely change mid-visit. */
const HEADER_TTL_MS = 5 * 60 * 1000;

let inFlight: Promise<SessionResponse> | null = null;
let lastSignedIn: { data: SessionResponse; at: number } | null = null;

/**
 * The current session from the server. Concurrent callers share one request;
 * a later call always refetches, because the credit balance changes with use.
 */
export function fetchSession(): Promise<SessionResponse> {
  if (!inFlight) {
    inFlight = fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`Session lookup failed: ${res.status}`);
        return res.json() as Promise<SessionResponse>;
      })
      .then((data) => {
        lastSignedIn = data.user ? { data, at: Date.now() } : null;
        return data;
      })
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}

/**
 * Session for the site header. Makes no request for a visitor known to be
 * signed out, and reuses a recent signed-in answer. The hint is checked first
 * so signing out takes effect immediately.
 */
export async function getHeaderSession(): Promise<SessionResponse | null> {
  if (!mayHaveSession(document.cookie)) {
    lastSignedIn = null;
    return null;
  }
  if (lastSignedIn && Date.now() - lastSignedIn.at < HEADER_TTL_MS) {
    return lastSignedIn.data;
  }
  return fetchSession();
}
