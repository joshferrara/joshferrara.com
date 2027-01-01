import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Include the standalone sites copied from public/ as well as Astro pages.
export function siteAnalytics() {
  return {
    name: 'site-analytics',
    hooks: {
      'astro:build:generated'({ dir }) {
        const root = fileURLToPath(dir);
        for (const file of readdirSync(root, { recursive: true })) {
          // The Pinterest verification file must stay byte-for-byte identical.
          if (!file.endsWith('.html') || file === 'pinterest-f8f2c.html') continue;
          const path = join(root, file);
          const html = readFileSync(path, 'utf8');
          if (html.includes('src="/site-analytics.js"')) continue;
          writeFileSync(path, html.replace(/<\/head>/i, '<script defer src="/site-analytics.js"></script></head>'));
        }
      },
    },
  };
}
