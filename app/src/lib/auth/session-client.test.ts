import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const signedIn = {
  user: { id: 'u1', email: 'a@example.com' },
  profile: { display_name: null, language: 'en', tier: 'pro' },
  credits: { balance: 3, grant: 3 },
};
const fetchMock = vi.fn();
const cookie = { cookie: '' };

async function load() {
  vi.resetModules();
  return import('./session-client');
}

beforeEach(() => {
  cookie.cookie = '';
  fetchMock.mockReset().mockImplementation(async () => ({ ok: true, json: async () => signedIn }));
  vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('document', cookie);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('header session lookup', () => {
  it('makes no request when the browser is known to be signed out', async () => {
    const { getHeaderSession } = await load();
    cookie.cookie = 'a=1; tarot_signed_in=0';
    await expect(getHeaderSession()).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('asks when there is no hint, so existing sessions still show', async () => {
    const { getHeaderSession } = await load();
    await expect(getHeaderSession()).resolves.toEqual(signedIn);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('reuses a signed-in answer, then refreshes it', async () => {
    vi.useFakeTimers();
    const { getHeaderSession } = await load();
    cookie.cookie = 'tarot_signed_in=1';
    await getHeaderSession();
    await getHeaderSession();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(5 * 60 * 1000 + 1);
    await getHeaderSession();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('forgets the user as soon as the hint says signed out', async () => {
    const { getHeaderSession } = await load();
    await getHeaderSession();
    cookie.cookie = 'tarot_signed_in=0';
    await expect(getHeaderSession()).resolves.toBeNull();
  });

  it('shares concurrent lookups but never reuses a balance', async () => {
    const { fetchSession, getHeaderSession } = await load();
    await Promise.all([fetchSession(), getHeaderSession(), fetchSession()]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await fetchSession();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('recovers after a failed lookup', async () => {
    const { fetchSession } = await load();
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    await expect(fetchSession()).rejects.toThrow('500');
    await expect(fetchSession()).resolves.toEqual(signedIn);
  });
});
