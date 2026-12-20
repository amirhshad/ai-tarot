import { NextRequest, NextResponse } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { localePathPattern } from './i18n/locales';
import { aliasHostSkipsRedirect, CANONICAL_ORIGIN, isAliasHost } from './lib/seo/alias-host';
import { dailyDatePath, getTodayDateStr } from './lib/tarot/daily';

const COOKIE_NAME = 'tarot_session';

const intlMiddleware = createIntlMiddleware(routing);

// Built once per isolate rather than per request.
const LOCALE_PREFIX = localePathPattern();
const PROTECTED_PATHS = ['/dashboard', '/reading', '/settings', '/billing', '/admin'];
const PUBLIC_PATHS = ['/reading/free', '/s/', '/api/auth/google', '/daily'];

/**
 * Lightweight JWT check for Edge Runtime middleware.
 * Only decodes the payload to check expiry — no signature verification.
 * Full verification happens in API routes (Node.js runtime).
 */
function hasValidSession(token: string): boolean {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) return false;
    return !!payload.id;
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  // next-intl rewrites an unprefixed URL to /en/... and that rewrite re-enters
  // this function. Stripping /en on the way through, or letting next-intl
  // redirect the prefixed path back, loops the default locale. The locale
  // header is present only on that internal rewrite. Auth still runs.
  if (request.headers.get('x-next-intl-locale')) {
    return enforceAuth(request) ?? withSecurityHeaders(NextResponse.next());
  }

  // Leave the alias host before any other rewrite so the Location keeps the
  // path the visitor asked for. next.config does the same redirect for paths
  // this matcher skips (sitemap, robots, the static OG image).
  const alias = redirectAliasHost(request);
  if (alias) return alias;

  // Permanent redirects used to live in next.config, which cannot attach the
  // security headers. Handle them here so the response carries both.
  const permanent = redirectPermanent(request);
  if (permanent) return permanent;

  // Before next-intl: a signed-out visitor is redirected whatever the locale
  // resolves to, so there is no reason to pay for Accept-Language matching.
  const denied = enforceAuth(request);
  if (denied) return denied;

  // /daily is rewritten to /daily/YYYY-MM-DD before next-intl so the ISR cache
  // key is the UTC date. The browser URL stays /daily. English becomes an
  // intl rewrite to /en/daily/<date>. fa/ar are already prefixed, so intl
  // returns next() and the rewrite has to be issued here or the undated
  // route 404s.
  const dated = dailyDatePath(request.nextUrl.pathname, getTodayDateStr());
  const intlRequest = dated ? withPathname(request, dated) : request;
  let response = intlMiddleware(intlRequest);
  // A Farsi or Arabic browser on /daily is being sent to its own locale.
  // Redirect to the public URL, not the dated one.
  if (dated && response.headers.get('location')) {
    return withSecurityHeaders(intlMiddleware(request));
  }
  if (dated && !response.headers.get('x-middleware-rewrite')) {
    const url = request.nextUrl.clone();
    url.pathname = dated;
    response = NextResponse.rewrite(url);
  }

  return withSecurityHeaders(response);
}

function enforceAuth(request: NextRequest): NextResponse | null {
  const pathname = request.nextUrl.pathname;
  const pathWithoutLocale = pathname.replace(LOCALE_PREFIX, '') || '/';

  const isPublic = PUBLIC_PATHS.some((path) => pathWithoutLocale.startsWith(path));
  const isProtected =
    !isPublic && PROTECTED_PATHS.some((path) => pathWithoutLocale.startsWith(path));

  if (!isProtected) return null;

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (token && hasValidSession(token)) return null;

  const url = request.nextUrl.clone();
  url.pathname = '/login';
  url.searchParams.set('redirect', pathname);
  const redirect = NextResponse.redirect(url);
  // A cached 307 would keep sending a later signed-in visitor to /login.
  redirect.headers.set('Cache-Control', 'private, no-store');
  return withSecurityHeaders(redirect);
}

const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ['X-Content-Type-Options', 'nosniff'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['X-Frame-Options', 'SAMEORIGIN'],
  // Frame protection only. A broader enforcing CSP would block Stripe,
  // PostHog, Vercel Analytics, or Google OAuth.
  ['Content-Security-Policy', "frame-ancestors 'self'"],
];

/**
 * `/en` used to be a next.config redirect, which cannot carry the security
 * headers. It runs here, before next-intl, so it stays a 308 and the response
 * includes the headers. `/cards` stays in next.config: the matcher skips
 * `cards/` so image files under public/cards are served as static files.
 */
function redirectAliasHost(request: NextRequest): NextResponse | null {
  if (!isAliasHost(request.headers.get('host'))) return null;
  const { pathname } = request.nextUrl;
  if (aliasHostSkipsRedirect(pathname)) {
    const pass = NextResponse.next();
    pass.headers.set('X-Robots-Tag', 'noindex');
    return withSecurityHeaders(pass);
  }
  const canonical = new URL(CANONICAL_ORIGIN);
  const url = request.nextUrl.clone();
  url.protocol = canonical.protocol;
  url.hostname = canonical.hostname;
  url.port = '';
  return withSecurityHeaders(NextResponse.redirect(url, 301));
}

function withPathname(request: NextRequest, pathname: string): NextRequest {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return new NextRequest(url, { headers: request.headers });
}

function redirectPermanent(request: NextRequest): NextResponse | null {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  // `/cards` and `/cards/:slug` stay in next.config. The matcher skips
  // `cards/` so public/cards images are not rewritten, which means middleware
  // never sees `/cards/the-fool`.

  // `/en` is the default locale with a prefix. 308, not next-intl's 307.
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const stripped = pathname.replace(/^\/en(?=\/|$)/, '');
    url.pathname = stripped === '' ? '/' : stripped;
    return withSecurityHeaders(NextResponse.redirect(url, 308));
  }

  return null;
}

function withSecurityHeaders(response: NextResponse): NextResponse {
  for (const [key, value] of SECURITY_HEADERS) {
    response.headers.set(key, value);
  }
  return response;
}

/**
 * Every invocation is billed CPU, and most of that is booting the isolate, so
 * this lists only requests that need a decision made. Everything else is
 * routed without running any code:
 *
 * - `/fa/...` and `/ar/...` already match `app/[locale]`.
 * - Unprefixed (English) paths are rewritten to `/en/...` by `beforeFiles` in
 *   next.config.mjs.
 * - Files, images and `/api` never needed this.
 *
 * Prefetch and RSC requests are not excluded by header. For the paths below
 * they need the same answer as a page load: skipping `/daily` would 404, and
 * skipping a protected path would lose `?redirect=`.
 *
 * Next reads this object statically: literals only, no imports or templates.
 * `middleware.test.ts` checks it against next-intl's own negotiation.
 */
export const config = {
  matcher: [
    // Auth-gated, any locale. `/reading/free` is public.
    '/:locale(en|fa|ar)?/:section(dashboard.*|settings.*|billing.*|admin.*|reading(?!/free).*)',
    // Rewritten to today's dated page.
    '/:locale(fa|ar)?/daily',
    // The default locale's prefix is stripped with a 308.
    '/en/:path*',
    // Wrong-case prefixes are redirected to the lowercase locale.
    '/:locale(FA|Fa|fA|AR|Ar|aR|EN|En|eN)/:path*',
    // Unprefixed paths, but only for a browser that might be sent to /fa or
    // /ar. The value matches any language tag that can resolve there: `fa`,
    // `ar`, every three-letter code (arz, ckb, prs, ...), and any tag with an
    // Arab script or an IR/EG region (az-IR, ug-EG). A tag matched here that
    // turns out to be English is still handled correctly, just not for free.
    {
      source:
        '/((?!api|_vercel|_next/static|_next/image|favicon.ico|opengraph-image|twitter-image|apple-icon|icon|cards/|images/|sitemap\\.xml|(?:en|fa|ar)(?:/|$)|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt)$).*)',
      has: [
        {
          type: 'header',
          key: 'accept-language',
          value: '(?:.*[, ])?(?:[aA][rR]|[fF][aA]|[a-zA-Z]{3,}|[a-zA-Z]{2}-[^,;]*(?:[aA]rab|IR|EG)).*',
        },
      ],
    },
  ],
};
