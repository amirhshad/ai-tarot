/**
 * One-shot renderer for public/og.png and public/logo.png.
 * Run with: node scripts/generate-brand-images.mjs
 * The PNGs are committed; the site does not render them per request.
 */
import { writeFile } from 'node:fs/promises';
import { createElement as h } from 'react';
import { ImageResponse } from '@vercel/og';

const gold = 'rgba(212, 160, 67, 0.85)';
const goldSoft = 'rgba(212, 160, 67, 0.45)';

function frame(width, height) {
  return h('div', {
    style: {
      position: 'absolute',
      inset: Math.round(Math.min(width, height) * 0.03),
      border: '1px solid rgba(212, 160, 67, 0.15)',
      display: 'flex',
    },
  });
}

function diamond(size) {
  return h('div', {
    style: {
      width: size,
      height: size,
      marginBottom: Math.round(size * 1.4),
      background: goldSoft,
      transform: 'rotate(45deg)',
      display: 'flex',
    },
  });
}

async function png(element, width, height) {
  const response = new ImageResponse(element, { width, height });
  return Buffer.from(await response.arrayBuffer());
}

const og = h(
  'div',
  {
    style: {
      background: 'linear-gradient(to bottom, #0a0612, #060208)',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'serif',
      position: 'relative',
    },
  },
  frame(1200, 630),
  diamond(18),
  h('div', { style: { color: gold, fontSize: 72, fontWeight: 700, letterSpacing: '0.05em', display: 'flex' } }, 'TarotVeil'),
  h('div', { style: { width: 120, height: 1, background: 'rgba(212, 160, 67, 0.3)', marginTop: 24, marginBottom: 24, display: 'flex' } }),
  h(
    'div',
    { style: { color: 'rgba(214, 211, 209, 0.7)', fontSize: 28, fontWeight: 300, display: 'flex' } },
    'AI-Powered Tarot Readings That Tell Your Story',
  ),
  h(
    'div',
    {
      style: {
        position: 'absolute',
        bottom: 40,
        color: 'rgba(212, 160, 67, 0.35)',
        fontSize: 14,
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        display: 'flex',
      },
    },
    'tarotveil.com',
  ),
);

const logo = h(
  'div',
  {
    style: {
      background: '#0a0612',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  h('div', {
    style: {
      width: 180,
      height: 180,
      background: '#d4a043',
      transform: 'rotate(45deg)',
      display: 'flex',
    },
  }),
);

const [ogPng, logoPng] = await Promise.all([png(og, 1200, 630), png(logo, 512, 512)]);
await writeFile(new URL('../public/og.png', import.meta.url), ogPng);
await writeFile(new URL('../public/logo.png', import.meta.url), logoPng);
console.log('wrote og.png', ogPng.length, 'logo.png', logoPng.length);
