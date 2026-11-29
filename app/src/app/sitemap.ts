import { MetadataRoute } from 'next';
import cardContent from '@/data/card-content.json';
import { LOCALES, DEFAULT_LOCALE, type Locale } from '@/i18n/locales';
import { CARD_CONTENT_LOCALES, cardLocales } from '@/lib/seo/alternates';
import { getCardLastModifiedMap } from '@/lib/db/card-queries';
import { authoredLocales, subHubAuthoredLocales } from '@/lib/seo/published-cards';

// Pages without a content row (homepage, hubs, spreads) used to share one
// hardcoded date, which went stale and told Google nothing had shipped.
// Stamp them with the deploy date instead. Card pages still prefer the
// per-card database date and only fall back here when that read has no row.
//
// SITEMAP_BUILD_DATE is inlined from next.config at build time so a daily
// sitemap revalidation does not bump lastmod on a cold start.
export const SITEMAP_BUILD_DATE =
  process.env.SITEMAP_BUILD_DATE || new Date().toISOString().slice(0, 10);

const baseUrl = 'https://www.tarotveil.com';

// Regenerate daily so /daily's lastModified is truthful rather than frozen at
// build time. Google discounts lastmod signals it learns to distrust.
export const revalidate = 86400;

/**
 * Emit one sitemap entry per locale for a given path, each carrying the full
 * hreflang cluster.
 *
 * Every locale URL needs its own <loc>. Listing only the English URL and
 * pointing at the others via xhtml:link leaves /fa/* and /ar/* discoverable
 * only by crawl, which is why Search Console reported "URL is unknown to
 * Google" for Farsi card pages that have existed for months.
 *
 * `locales` narrows the set for a path that does not exist in every locale.
 * Arabic card-meaning routes 404 until Phase 2, so they are listed — and
 * cross-referenced — for `CARD_CONTENT_LOCALES` only.
 */
function withAlternates(
  path: string,
  entry: Omit<MetadataRoute.Sitemap[0], 'url'>,
  locales: readonly Locale[] = LOCALES,
): MetadataRoute.Sitemap {
  const urlFor = (locale: Locale) =>
    locale === DEFAULT_LOCALE
      ? (path === '' ? `${baseUrl}/` : `${baseUrl}${path}`)
      : `${baseUrl}/${locale}${path}`;

  const languages: Record<string, string> = { 'x-default': urlFor(DEFAULT_LOCALE) };
  for (const locale of locales) languages[locale] = urlFor(locale);

  return locales.map((locale) => ({ url: urlFor(locale), ...entry, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Real per-card content dates. Empty if the database is unreachable, in
  // which case every card falls back to SITEMAP_BUILD_DATE below.
  const cardDates = await getCardLastModifiedMap();

  // Each withAlternates() call yields one entry per locale it covers, so this
  // is a list of groups that gets flattened before it is returned.
  const staticPages: MetadataRoute.Sitemap[] = [
    withAlternates('', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'weekly',
      priority: 1,
    }),
    withAlternates('/reading/free', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'weekly',
      priority: 0.9,
    }),
    // Master hub
    withAlternates('/tarot-card-meanings', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
    }, CARD_CONTENT_LOCALES),
    // Sub-hubs. Listed per locale, because a sub-hub is only as published as
    // its contents: the Arabic cohort has no Wand, so that page 404s for `ar`
    // and must not appear here.
    ...['major-arcana', 'suit-of-wands', 'suit-of-cups', 'suit-of-swords', 'suit-of-pentacles'].map(slug =>
      withAlternates(`/tarot-card-meanings/${slug}`, {
        lastModified: SITEMAP_BUILD_DATE,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      }, cardLocales(subHubAuthoredLocales(slug))),
    ),
    withAlternates('/spreads', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
    }),
    withAlternates('/spreads/single-card', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/spreads/three-card', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/spreads/celtic-cross', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/spreads/horseshoe', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/love-tarot', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/yes-or-no', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/career-tarot', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
    withAlternates('/daily', {
      lastModified: new Date().toISOString().split('T')[0],
      changeFrequency: 'daily',
      priority: 0.85,
    }),
    withAlternates('/about', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.6,
    }),
    withAlternates('/privacy', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'yearly',
      priority: 0.3,
    }),
    withAlternates('/terms', {
      lastModified: SITEMAP_BUILD_DATE,
      changeFrequency: 'yearly',
      priority: 0.3,
    }),
    // /login and /signup stay out. They are noindex and not search targets.
  ];

  // Generate entries for all 78 card meaning pages.
  //
  // The slug list stays sourced from the bundled JSON rather than the database:
  // it is the stable set of 78, so a database hiccup degrades the dates but
  // never drops URLs out of the sitemap.
  const cardPages: MetadataRoute.Sitemap[] = Object.keys(
    cardContent as Record<string, unknown>
  ).map(slug =>
    withAlternates(`/tarot-card-meanings/${slug}`, {
      lastModified: cardDates[slug] ?? SITEMAP_BUILD_DATE,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }, cardLocales(authoredLocales(slug))),
  );

  return [...staticPages, ...cardPages].flat();
}
