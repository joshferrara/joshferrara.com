// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import { legacyRedirects } from './scripts/legacy-redirects.mjs';
import { archiveMedia } from './scripts/archive-media.mjs';
import { siteAnalytics } from './scripts/site-analytics.mjs';

const site = 'https://joshferrara.com';
const unlistedPaths = ['travel','guides','favorites'].flatMap(collection =>
  readdirSync(`src/content/${collection}`).filter(name => /\.mdx?$/.test(name)).filter(name => /visibility: unlisted/.test(readFileSync(`src/content/${collection}/${name}`, 'utf8'))).map(name => `/${collection}/${name.replace(/\.mdx?$/, '')}/`)
);
const excluded = new Set([...unlistedPaths, '/goals/', '/search/']);

// Include public standalone sites, which Astro does not discover in public/.
const projectPages = [
  'Trust-Check', 'Trust-Check/privacy', 'Trust-Check/support', 'Trust-Check/terms',
  'UniGlo', 'UniGlo/get-started', 'ghostwriter', 'hard-linker',
  'puzzle-points', 'puzzle-points/privacy', 'puzzle-points/support',
  'ai-week', 'plex', 'popcorn', 'sea', 'tmux',
];

export default defineConfig({
  site,
  markdown: { remarkPlugins: [archiveMedia] },
  integrations: [mdx(), legacyRedirects(), siteAnalytics(), sitemap({
    customPages: projectPages.map(path => `${site}/${path}/`),
    filter: page => !excluded.has(new URL(page).pathname),
  })],
  adapter: cloudflare({
    // Compile images at build time. This Worker has no Images binding.
    imageService: 'compile',
  }),
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
