/**
 * Production aliases that should not be indexed as a second copy of the site.
 *
 * Match the host exactly. Preview hosts
 * (`tarotveil-git-*.vercel.app`, `tarotveil-*-amirs-projects-*.vercel.app`),
 * localhost, and www.tarotveil.com must not be treated as aliases.
 */
export const ALIAS_HOSTS = ['tarotveil.vercel.app', 'app-six-pearl-82.vercel.app'] as const;

const ALIAS_HOST_SET = new Set<string>(ALIAS_HOSTS);

/** Host header, without a port, compared exactly. */
export function isAliasHost(hostHeader: string | null | undefined): boolean {
  const host = (hostHeader ?? '').split(':')[0].toLowerCase();
  return ALIAS_HOST_SET.has(host);
}

/**
 * API and auth callbacks stay on the alias host. A 301 would break Stripe
 * webhooks and the Google OAuth redirect. Those paths get `X-Robots-Tag`
 * instead of a redirect.
 */
export function aliasHostSkipsRedirect(pathname: string): boolean {
  return (
    pathname === '/api' ||
    pathname.startsWith('/api/') ||
    pathname === '/auth' ||
    pathname.startsWith('/auth/')
  );
}

export const CANONICAL_ORIGIN = 'https://www.tarotveil.com';
