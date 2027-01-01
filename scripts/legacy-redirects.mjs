import { appendFileSync, readFileSync, readdirSync } from 'node:fs';
import yaml from 'js-yaml';

// Keep existing aliases. GitHub Pages published some posts a day later than
// the filename date, so the captured archive URLs below take precedence.
const aliases = Object.fromEntries(['writing','archive'].flatMap(collection =>
  readdirSync(`src/content/${collection}`).filter(name => /\.mdx?$/.test(name) && !name.startsWith('_')).flatMap(name => {
    const slug = name.replace(/\.mdx?$/, '');
    const source = readFileSync(`src/content/${collection}/${name}`, 'utf8');
    if (/^visibility: unlisted/m.test(source)) return [];
    const date = source.match(/^date:\s*["']?(\d{4})-(\d{2})-(\d{2})/m);
    const target = `/${collection}/${slug}/`;
    return [[`/blog/${slug}/`,target], ...(date ? [[`/${date[1]}/${date[2]}/${date[3]}/${slug}/`,target]] : [])];
  })
));
const published = JSON.parse(readFileSync('src/data/legacy-posts.json', 'utf8'));
const directories = {
  ...aliases,
  ...published,
  '/blog/': '/writing/',
  '/feed/': '/feed.xml',
  '/library/': '/reading/',
  '/test/': '/projects/',
  '/favorites/ipad-apps/': '/favorites/',
  '/favorites/podcasts/': '/podcasts/',
};
for (const year of [2022, 2023, 2024, 2025, 2026]) {
  directories[`/${year}/`] = `/recaps/${year}/`;
  directories[`/favorites/things-i-loved-in-${year}/`] = `/recaps/${year}/`;
}

const files = {
  '/blog.html': '/writing/',
  '/archive.html': '/archive/',
  '/projects.html': '/projects/',
  '/about.html': '/about/',
  '/feed/index.xml': '/feed.xml',
  '/atom.xml': '/feed.xml',
  '/feeds/posts/default': '/feed.xml',
  '/rss.xml': '/feed.xml',
  '/sitemap.xml': '/sitemap-index.xml',
};

// Placeholder notes stay in the repo. Their URLs should work again as soon
// as the author removes the placeholder flag, so never cache a permanent move.
const placeholders = Object.fromEntries(['favorites', 'guides'].flatMap(collection =>
  readdirSync(`src/content/${collection}`).flatMap(name => {
    if (!/\.mdx?$/.test(name) || name.startsWith('_')) return [];
    const source = readFileSync(`src/content/${collection}/${name}`, 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter || yaml.load(frontmatter[1])?.visibility !== 'placeholder') return [];
    const slug = name.replace(/\.mdx?$/, '');
    return [[`/${collection}/${slug}/`, { destination: `/${collection}/`, status: 302 }]];
  })
));

// Astro treats /slug and /slug/ as one route. Workers matches each literal
// request path separately, including links to the old index.html files.
export function legacyRedirects() {
  return {
    name: 'legacy-redirects',
    hooks: {
      'astro:config:setup'({ updateConfig }) {
        updateConfig({ redirects: { ...directories, ...files, ...placeholders } });
      },
      'astro:build:generated'({ dir }) {
        const rules = {};
        for (const [path, target] of Object.entries(directories)) {
          rules[path.slice(0, -1)] = target;
          if (!path.startsWith('/blog/') || path === '/blog/') rules[path + 'index.html'] = target;
        }
        const lines = Object.entries(rules).map(([path, target]) => `${path} ${target} 301`);
        for (const [path, { destination, status }] of Object.entries(placeholders)) {
          lines.push(`${path.slice(0, -1)} ${destination} ${status}`, `${path}index.html ${destination} ${status}`);
        }
        appendFileSync(new URL('_redirects', dir), '\n' + lines.join('\n') + '\n');
      },
    },
  };
}
