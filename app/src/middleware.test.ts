import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { getMiddlewareMatchers } from 'next/dist/build/analysis/get-page-static-info';
import { getMiddlewareRouteMatcher } from 'next/dist/shared/lib/router/utils/middleware-route-matcher';
import { config, middleware } from './middleware';

/**
 * The matcher decides which requests cost a middleware invocation, and a
 * request it skips is served as-is. So it has to skip enough to be worth
 * having, and never skip a request the middleware would have redirected.
 */
// Cloned because Next rewrites the matcher objects it is given.
const matches = getMiddlewareRouteMatcher(
  getMiddlewareMatchers(structuredClone(config.matcher), {}),
);

function runs(path: string, acceptLanguage?: string): boolean {
  const headers = acceptLanguage === undefined ? {} : { 'accept-language': acceptLanguage };
  return matches(path, { headers } as never, {});
}

/** What the middleware sends an unprefixed page request to, if anywhere. */
function redirectFor(acceptLanguage: string): string | null {
  const request = new NextRequest('https://www.tarotveil.com/spreads', {
    headers: { 'accept-language': acceptLanguage },
  });
  return middleware(request).headers.get('location');
}

const EN = 'en-US,en;q=0.9';

describe('middleware matcher', () => {
  it('skips page loads that need no decision', () => {
    for (const path of [
      '/', '/spreads', '/reading/free', '/tarot-card-meanings/the-moon', '/login', '/s/token',
      '/fa', '/ar', '/fa/spreads', '/ar/reading/free', '/fa/tarot-card-meanings/the-moon',
    ]) {
      expect(runs(path), `${path}, no header`).toBe(false);
      expect(runs(path, EN), path).toBe(false);
      expect(runs(path, 'de-DE,de;q=0.9,en;q=0.8'), path).toBe(false);
    }
    // Already prefixed, so the browser language is irrelevant.
    expect(runs('/fa/spreads', 'ar')).toBe(false);
  });

  it('skips files and API routes in every language', () => {
    for (const path of [
      '/api/auth/me', '/api/reading/free', '/_next/static/chunks/a.js', '/_next/image',
      '/favicon.ico', '/robots.txt', '/sitemap.xml', '/cards/the-moon.jpg', '/og.png', '/icon',
    ]) {
      expect(runs(path, EN), path).toBe(false);
      expect(runs(path, 'fa'), path).toBe(false);
    }
  });

  it('runs on every protected path', () => {
    for (const locale of ['', '/fa', '/ar', '/en']) {
      for (const path of ['/dashboard', '/reading', '/reading/new', '/reading/abc', '/settings', '/billing', '/admin']) {
        expect(runs(locale + path), locale + path).toBe(true);
      }
    }
  });

  it('runs where the path itself must change', () => {
    for (const path of ['/daily', '/fa/daily', '/ar/daily', '/en', '/en/spreads', '/FA/spreads', '/Ar']) {
      expect(runs(path, EN), path).toBe(true);
    }
  });

  it('runs on unprefixed pages for Farsi and Arabic browsers', () => {
    for (const language of ['fa', 'fa-IR,fa;q=0.9,en;q=0.8', 'ar-EG', 'de,fa;q=0.5', 'en, ar', 'FA', 'arz']) {
      expect(runs('/', language), language).toBe(true);
      expect(runs('/spreads', language), language).toBe(true);
    }
  });

  // next-intl matches fuzzily (prs -> fa, ckb -> ar, az-IR -> fa), so the
  // header pattern is checked against its real answer, not a list of two.
  it('never skips a language next-intl would redirect', () => {
    const az = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const two = az.flatMap((a) => az.map((b) => a + b));
    const tags = [
      ...two,
      ...two.flatMap((l) => [`${l}-IR`, `${l}-EG`, `${l}-Arab`]),
      'ar', 'ary', 'arz', 'apc', 'ckb', 'prs', 'pes', 'per', 'mzn', 'azb', 'und-AF', '*',
    ];
    const missed = tags.filter((tag) => !runs('/spreads', tag) && redirectFor(tag) !== null);
    expect(missed).toEqual([]);
  }, 30_000);
});

describe('next.config rewrite', () => {
  // A path rewritten but not matched would skip locale detection; one matched
  // but not rewritten would 404 for English visitors.
  it('uses the same exclusions as the matcher', () => {
    const text = readFileSync(new URL('../next.config.mjs', import.meta.url), 'utf8');
    const rewrite = /'\/:path\((\(\?!api.*)\)',/.exec(text)?.[1].replace(/\\\\/g, '\\');
    const matcher = config.matcher.find((m) => typeof m !== 'string');
    expect(rewrite).toBeTruthy();
    expect((matcher as { source: string }).source).toBe(`/(${rewrite})`);
  });
});

describe('middleware', () => {
  it('redirects a Farsi browser to /fa, and leaves an English one alone', () => {
    expect(redirectFor('fa-IR,fa;q=0.9')).toBe('https://www.tarotveil.com/fa/spreads');
    expect(redirectFor(EN)).toBeNull();
  });

  it('sends signed-out visitors to login with the path they wanted', () => {
    const response = middleware(new NextRequest('https://www.tarotveil.com/fa/reading/new'));
    expect(response.headers.get('location')).toBe(
      'https://www.tarotveil.com/login?redirect=%2Ffa%2Freading%2Fnew',
    );
    expect(response.headers.get('cache-control')).toBe('private, no-store');
  });

  it('sends a Farsi browser from /daily to /fa/daily', () => {
    const response = middleware(
      new NextRequest('https://www.tarotveil.com/daily', { headers: { 'accept-language': 'fa' } }),
    );
    expect(response.headers.get('location')).toBe('https://www.tarotveil.com/fa/daily');
  });

  it('strips /en with a 308', () => {
    const response = middleware(new NextRequest('https://www.tarotveil.com/en/spreads'));
    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('https://www.tarotveil.com/spreads');
  });
});
