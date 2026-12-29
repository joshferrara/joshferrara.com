import { handle } from '@astrojs/cloudflare/handler';
import wordpress from './data/wordpress-links.json';

const feeds = new Map([
  ['/UniGlo/appcast.xml', 'UniGlo'],
  ['/UniGlo/releases/appcast.xml', 'UniGlo'],
  ['/hard-linker/appcast.xml', 'hard-linker'],
]);

// The apps' release workflows still publish Sparkle XML to gh-pages.
// Keep the signed enclosures unchanged and use the bundled copy on failure.
async function appcast(request, env, url, repo) {
  const file = url.pathname.slice(repo.length + 2);
  const source = `https://raw.githubusercontent.com/joshferrara/${repo}/gh-pages/${file}`;
  try {
    const response = await fetch(source, {
      redirect: 'manual',
      signal: AbortSignal.timeout(4000),
      cf: { cacheEverything: true, cacheTtlByStatus: { '200': 300, '400-599': -1 } },
    });
    if (response.ok) {
      const xml = await response.text();
      if (xml.includes('<rss ') && xml.includes('<enclosure ') && xml.includes('</rss>')) {
        return new Response(request.method === 'HEAD' ? null : xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=300',
            'X-Robots-Tag': 'noindex',
          },
        });
      }
    }
  } catch {
    // A timeout or network failure must not break an update check.
  }
  console.warn('Using bundled appcast', url.pathname);
  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (request.method === 'GET' || request.method === 'HEAD') {
      const repo = feeds.get(url.pathname);
      if (import.meta.env.PROD && repo) return appcast(request, env, url, repo);

      // Static _redirects cannot match query strings. Keep the normal
      // homepage prerendered while supporting the original WordPress IDs.
      if (url.pathname === '/' || url.pathname === '/index.php') {
        const id = url.searchParams.get('p');
        if (id && Object.hasOwn(wordpress, id)) {
          url.pathname = wordpress[id];
          url.searchParams.delete('p');
          return Response.redirect(url, 301);
        }
        if (import.meta.env.PROD && url.pathname === '/') return env.ASSETS.fetch(request);
      }

      // Serve the literal verification URL without a .html normalization hop.
      if (import.meta.env.PROD && url.pathname === '/pinterest-f8f2c.html') {
        url.pathname = '/pinterest-f8f2c';
        return env.ASSETS.fetch(new Request(url, request));
      }
    }
    return handle(request, env, context);
  },
};
