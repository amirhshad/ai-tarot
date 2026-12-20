import { defineRouting } from 'next-intl/routing';
import { LOCALES, DEFAULT_LOCALE } from './locales';

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'as-needed',
  localeCookie: false,
  // hreflang lives in each page's <head> (buildAlternates) and in the sitemap.
  // The middleware's Link header repeated it, but could not know which cards
  // are unpublished in Arabic, so it advertised /ar URLs that 404.
  alternateLinks: false,
});
