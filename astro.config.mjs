// @ts-check
import { defineConfig } from 'astro/config';

import { readdirSync, readFileSync } from 'node:fs';

const unlistedPaths = ['travel','guides','favorites'].flatMap(collection =>
  readdirSync(`src/content/${collection}`).filter(name => /\.mdx?$/.test(name)).filter(name => /visibility: unlisted/.test(readFileSync(`src/content/${collection}/${name}`, 'utf8'))).map(name => `/${collection}/${name.replace(/\.mdx?$/, '')}/`)
);

// Preserve the known blog and dated WordPress URLs using the imported dates.
const legacyRedirects = Object.fromEntries(['writing','archive'].flatMap(collection =>
  readdirSync(`src/content/${collection}`).filter(name => /\.mdx?$/.test(name) && !name.startsWith('_')).flatMap(name => {
    const slug = name.replace(/\.mdx?$/, '');
    const date = readFileSync(`src/content/${collection}/${name}`, 'utf8').match(/^date:\s*["']?(\d{4})-(\d{2})-(\d{2})/m);
    const target = `/${collection}/${slug}/`;
    return [[`/blog/${slug}/`,target], ...(date ? [[`/${date[1]}/${date[2]}/${date[3]}/${slug}/`,target]] : [])];
  })
));

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://joshferrara.com',
  integrations: [mdx(), sitemap({ filter: page => !unlistedPaths.includes(new URL(page).pathname) && !new URL(page).pathname.startsWith('/search') })],
  adapter: cloudflare({
    // Optimize <Image> at build time into static /_astro assets. The v13
    // default ('cloudflare-binding') needs a Cloudflare Images binding we
    // don't provision, so its runtime /_image endpoint 404s on Workers.
    imageService: 'compile',
  }),
  // Prefetch internal links on hover/focus so navigation feels instant.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  redirects: Object.fromEntries(Object.entries({
    ...legacyRedirects,
    '/blog/': '/writing/',
    '/2022/': '/recaps/2022/',
    '/2023/': '/recaps/2023/',
    '/2024/': '/recaps/2024/',
    '/2025/': '/recaps/2025/',

    '/feed/': '/feed.xml',
    '/library/': '/reading/',
    '/favorites/podcasts/': '/podcasts/',
    '/favorites/things-i-loved-in-2022/': '/recaps/2022/',
    '/favorites/things-i-loved-in-2023/': '/recaps/2023/',
    '/favorites/things-i-loved-in-2024/': '/recaps/2024/',
    '/favorites/things-i-loved-in-2025/': '/recaps/2025/',
  }).flatMap(([from, to]) => [[from, to], [from.replace(/\/$/, ''), to]])),
});