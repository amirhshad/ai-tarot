import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** Hosts that must not be a second indexed copy of the site. Exact match. */
const ALIAS_HOSTS = ['tarotveil.vercel.app', 'app-six-pearl-82.vercel.app'];

function aliasHostHeaders(source, headers) {
  return ALIAS_HOSTS.map((host) => ({
    source,
    has: [{ type: 'host', value: host }],
    headers,
  }));
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['@libsql/client', 'bcryptjs', 'jsonwebtoken'],
  // Inlined at build so sitemap lastmod stays on the deploy date. Computing
  // `new Date()` inside the ISR sitemap would move lastmod on every cold start.
  env: {
    SITEMAP_BUILD_DATE: new Date().toISOString().slice(0, 10),
  },
  async headers() {
    return [
      {
        // Covers routes the middleware matcher skips (API, metadata images,
        // sitemap, robots) as well as pages. Middleware sets the same values
        // on the responses it builds, including auth redirects.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
        ],
      },
      {
        // User data and session routes. Marketing HTML is cached separately;
        // these must not be stored by a shared cache.
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
      // API and auth stay on the alias host (webhooks, OAuth). Tell crawlers
      // not to index them instead of redirecting.
      ...aliasHostHeaders('/api/:path*', [{ key: 'X-Robots-Tag', value: 'noindex' }]),
      ...aliasHostHeaders('/auth/:path*', [{ key: 'X-Robots-Tag', value: 'noindex' }]),
    ];
  },
  async rewrites() {
    return {
      // Serve English at unprefixed URLs. This is next-intl's
      // `localePrefix: 'as-needed'` rewrite, done by the router so a static
      // page costs no middleware invocation. Middleware still runs first for
      // the requests that can need a redirect (see its matcher). Keep the
      // exclusions here in step with that matcher.
      //
      // beforeFiles, not afterFiles: on Vercel the latter runs after `/` has
      // been mapped to its RSC file, and a client-side navigation to the
      // homepage would be answered with HTML.
      beforeFiles: [
        { source: '/', destination: '/en' },
        {
          source:
            '/:path((?!api|_vercel|_next/static|_next/image|favicon.ico|opengraph-image|twitter-image|apple-icon|icon|cards/|images/|sitemap\\.xml|(?:en|fa|ar)(?:/|$)|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt)$).*)',
          destination: '/en/:path',
        },
      ],
      afterFiles: [
        { source: '/opengraph-image', destination: '/og.png' },
        { source: '/twitter-image', destination: '/og.png' },
      ],
    };
  },
  async redirects() {
    return [
      // `/cards/...` is excluded from the middleware matcher so the static
      // card images under public/cards keep being served. The legacy slug
      // redirect therefore has to live here, where it runs before middleware.
      {
        source: '/cards',
        destination: '/tarot-card-meanings',
        statusCode: 301,
      },
      {
        source: '/cards/:slug',
        destination: '/tarot-card-meanings/:slug',
        statusCode: 301,
      },
      // Everything except /api and /auth. Preview hosts are not in ALIAS_HOSTS,
      // so `tarotveil-git-*` and `tarotveil-*-amirs-projects-*` are untouched.
      // Middleware repeats this for HTML in case a path misses the pattern.
      ...ALIAS_HOSTS.flatMap((host) => [
        {
          source: '/',
          has: [{ type: 'host', value: host }],
          destination: 'https://www.tarotveil.com/',
          statusCode: 301,
        },
        {
          source: '/:path((?!api$|api/|auth$|auth/).*)',
          has: [{ type: 'host', value: host }],
          destination: 'https://www.tarotveil.com/:path',
          statusCode: 301,
        },
      ]),
    ];
  },
};

export default withNextIntl(nextConfig);
