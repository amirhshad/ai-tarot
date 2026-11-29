/**
 * Static brand image used for Open Graph and Twitter cards.
 *
 * The file is `public/og.png`. A dynamic `next/og` render was slow on a cold
 * start (multi-second TTFB) because it built the PNG per request. Pages point
 * metadata at this file, and `/opengraph-image` plus `/twitter-image` rewrite
 * to it so older URLs keep working.
 */
export const brandOgSize = { width: 1200, height: 630 };
export const brandOgContentType = 'image/png';
export const brandOgAlt = 'TarotVeil — AI-Powered Tarot Readings';
export const brandOgPath = '/og.png';

export const brandOgImage = {
  url: brandOgPath,
  width: brandOgSize.width,
  height: brandOgSize.height,
  alt: brandOgAlt,
};
