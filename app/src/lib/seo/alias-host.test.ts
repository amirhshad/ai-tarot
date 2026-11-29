import { describe, expect, it } from 'vitest';
import { aliasHostSkipsRedirect, isAliasHost } from './alias-host';

describe('isAliasHost', () => {
  it('matches only the two production alias hosts', () => {
    expect(isAliasHost('tarotveil.vercel.app')).toBe(true);
    expect(isAliasHost('app-six-pearl-82.vercel.app')).toBe(true);
    expect(isAliasHost('TarotVeil.vercel.app')).toBe(true);
    expect(isAliasHost('tarotveil.vercel.app:443')).toBe(true);
  });

  it('does not match preview hosts, localhost, or the canonical host', () => {
    for (const host of [
      'www.tarotveil.com',
      'tarotveil.com',
      'localhost',
      'localhost:3000',
      '127.0.0.1',
      'tarotveil-git-seo-audit-fixes-bfb9.vercel.app',
      'tarotveil-abc123-amirs-projects-1a2b3c.vercel.app',
      'tarotveil-git-main-amirs-projects-xyz.vercel.app',
      'preview.tarotveil.vercel.app',
      '',
      null,
    ]) {
      expect(isAliasHost(host), host ?? 'null').toBe(false);
    }
  });
});

describe('aliasHostSkipsRedirect', () => {
  it('leaves API and auth paths on the alias host', () => {
    expect(aliasHostSkipsRedirect('/api/stripe/webhook')).toBe(true);
    expect(aliasHostSkipsRedirect('/api/auth/google/callback')).toBe(true);
    expect(aliasHostSkipsRedirect('/auth/callback')).toBe(true);
    expect(aliasHostSkipsRedirect('/')).toBe(false);
    expect(aliasHostSkipsRedirect('/reading/free')).toBe(false);
    expect(aliasHostSkipsRedirect('/login')).toBe(false);
  });
});
