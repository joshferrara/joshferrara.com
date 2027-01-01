// Run against the production build, including Cloudflare's assets router, not
// the development server. No credentials or network access are required.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { Miniflare } from 'miniflare';
import { parse } from 'parse5';

const origin = 'https://joshferrara.com';
const root = resolve('dist/server');
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const config = json(resolve(root, 'wrangler.json'));
const client = resolve(root, config.assets.directory);
const read = path => readFileSync(client + path, 'utf8');
const posts = json('src/data/legacy-posts.json');
const wordpress = json('src/data/wordpress-links.json');
const paths = new Set([
  '/lists/', '/favorites/', '/guides/', '/travel/', '/recaps/', '/podcasts/',
  '/', '/goals/', '/twitter/', '/twitter/tweets.csv', '/feed.xml', '/feed.md', '/index.md',
  '/blog.md', '/archive.md', '/sitemap-index.xml', '/sitemap-0.xml', '/robots.txt', '/llms.txt',
  '/pagefind/pagefind.js', '/pinterest-f8f2c.html', '/keybase.txt', '/public/styles/main.css',
  '/public/images/me-large.jpg', '/public/site.webmanifest', '/feed/favicon.ico',
  '/Trust-Check/', '/puzzle-points/', '/hard-linker/', '/ghostwriter/', '/UniGlo/',
  '/UniGlo/get-started/', '/oc-test-case-builder/', '/theblessedleaf/', '/theblessedleaf/webview.png',
  '/hard-linker/appcast.xml', '/UniGlo/appcast.xml', '/UniGlo/releases/appcast.xml',
  '/UniGlo/releases/UniGlo-1.0.0.zip', '/charity-water/', '/ai-week/', '/wordle/', '/sea/',
  '/weather/', '/tmux/', '/beef-tallow/', '/nuts/', '/popcorn/', '/path/', '/plex/',
  '/jeeves/9.wav', '/jeeves/auto-open.xml', '/jeeves/test.xml',
]);

// With a second checkout, also test every public path directly from its
// committed tree, including orphaned downloads and Jekyll's generated pages.
if (process.argv[2]) {
  const tree = execFileSync('git', ['-C', process.argv[2], 'ls-tree', '-rz', '--name-only', 'HEAD'], { encoding: 'utf8' });
  const legacy = new Set();
  for (const name of tree.split('\0')) {
    if (!name || name.startsWith('.') || name.includes('/.') || ['CNAME', 'Gemfile'].includes(name)) continue;
    const post = name.match(/^_(posts|markdown_posts)\/(\d{4})-(\d\d)-(\d\d)-(.+)\.(?:md|markdown)$/);
    if (post) {
      const [, kind, year, month, day, slug] = post;
      legacy.add(`/${year}/${month}/${day}/${slug}${kind === 'posts' ? '/' : '.md'}`);
    } else if (!name.startsWith('_')) {
      legacy.add('/' + name.replace(/^(archive|blog)\.html$/, '$1/index.html').replace(/\.scss$/, '.css'));
    }
  }
  for (const path of legacy) paths.add(path);
  console.log(`Comparing ${legacy.size} original site paths from Git.`);
}

const redirects = new Map();
const temporary = new Set();
for (const line of read('/_redirects').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  const [from, to, status] = line.split(/\s+/);
  assert(!redirects.has(from), `Duplicate redirect ${from}`);
  if (status === '302') {
    const placeholder = from.match(/^(\/(?:favorites|guides)\/)([^/]+)(?:\/(?:index\.html)?)?$/);
    assert(placeholder, `Unexpected temporary redirect: ${from}`);
    assert.equal(to, placeholder[1], from);
    temporary.add(from);
  } else assert.equal(status, '301', from);
  redirects.set(from, to);
  if (to.startsWith('/')) paths.add(to);
}
assert(redirects.size <= 2000, 'Over the Workers static redirect limit');
assert.equal(new Set(Object.values(posts)).size, 264);
for (const [from, to] of Object.entries(posts)) {
  for (const url of [from, from.slice(0, -1), from + 'index.html']) {
    assert.equal(redirects.get(url), to, url);
  }
  const md = from.slice(0, -1) + '.md';
  assert(read(md).includes('url: ' + origin + to), md);
  paths.add(md);
}
for (const [from, to] of Object.entries({
  '/feed': '/feed.xml', '/feed/': '/feed.xml', '/feed/index.xml': '/feed.xml',
  '/blog/': '/writing/', '/sitemap.xml': '/sitemap-index.xml', '/2025': '/recaps/2025/',
  '/favorites/ipad-apps': '/favorites/', '/favorites/ipad-apps/': '/favorites/',
  '/favorites/ipad-apps/index.html': '/favorites/',
})) assert.equal(redirects.get(from), to, from);

const sitemap = new Set([...read('/sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
assert(read('/robots.txt').includes(origin + '/sitemap-index.xml'));
assert(read('/sitemap-index.xml').includes(origin + '/sitemap-0.xml'));
assert(read('/feed.xml').includes('<link>' + origin + '/</link>'));
assert(sitemap.has(origin + '/lists/'));
assert(!sitemap.has(origin + '/favorites/ipad-apps/'));
assert(!read('/favorites/index.html').includes('/favorites/ipad-apps'));
for (const path of temporary) assert(!sitemap.has(origin + path), path);
const canonicals = new Map();
const sources = new Map();
function track(ref, page) {
  if (!ref || /^(data:|#|mailto:|tel:|javascript:)/i.test(ref)) return;
  const url = new URL(ref, origin + page);
  if (url.origin !== origin) return;
  const path = url.pathname;
  // Pinterest supplied these footer links relative to its own domain. Keep
  // the verification document byte-for-byte intact.
  if (page === '/pinterest-f8f2c.html' && ['/about/terms/', '/about/privacy/'].includes(path)) return;
  paths.add(path);
  sources.set(path, page);
}

function visit(node, page) {
  if (node.attrs) {
    const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
    for (const key of ['href', 'src', 'data-src', 'poster', 'action']) track(attrs[key], page);
    for (const key of ['srcset', 'data-srcset']) {
      for (const image of attrs[key]?.split(/,\s+/) ?? []) track(image.trim().split(/\s+/)[0], page);
    }
    if (attrs.property === 'og:image') track(attrs.content, page);
    if (attrs.rel === 'canonical') {
      assert.equal(attrs.href, origin + page, page);
      canonicals.set(page, attrs.href);
    }
    if (attrs.type === 'application/ld+json') JSON.parse(node.childNodes[0].value);
    if (attrs.name === 'robots' && attrs.content.includes('noindex')) {
      assert(!sitemap.has(origin + page), `Unlisted page in sitemap: ${page}`);
    }
  }
  for (const child of node.childNodes ?? []) visit(child, page);
}
let html = 0;
for (const file of readdirSync(client, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const path = resolve(file.parentPath, file.name).slice(client.length);
  if (path.endsWith('.html')) {
    const page = path.replace(/index\.html$/, '');
    const body = read(path);
    if (/^\/(guides|favorites)\//.test(page)) {
      assert.doesNotMatch(body, /TODO:|not available from the public crawl/, page);
    }
    visit(parse(body), page);
    paths.add(page);
    html++;
  } else if (path.endsWith('.css')) {
    for (const m of read(path).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) track(m[1], path);
  }
  if (!path.startsWith('/_') && !path.startsWith('/pagefind/') && !path.startsWith('/.')
    && !path.endsWith('.html')) paths.add(path);
}
for (const url of sitemap) {
  const page = new URL(url).pathname;
  assert.equal(canonicals.get(page), url, `Sitemap needs a canonical page: ${url}`);
}
for (const path of Object.values(posts)) assert(sitemap.has(origin + path), path);

const modules = [config.main, ...readdirSync(root, {recursive: true})
  .filter(name => name.endsWith('.mjs') && name !== config.main)];
const feeds = {
  '/UniGlo/appcast.xml': 'UniGlo/gh-pages/appcast.xml',
  '/UniGlo/releases/appcast.xml': 'UniGlo/gh-pages/releases/appcast.xml',
  '/hard-linker/appcast.xml': 'hard-linker/gh-pages/appcast.xml',
};
let upstream;
let fetched;
const runtime = new Miniflare({
  outboundService(request) {
    fetched = request.url;
    return new Response(upstream ?? '<rss version="2.0"><channel><item><enclosure /></item></channel></rss>');
  },
  name: config.name,
  compatibilityDate: config.compatibility_date,
  compatibilityFlags: config.compatibility_flags,
  modulesRoot: root,
  modules: modules.map(path => ({ type: 'ESModule', path: resolve(root, path) })),
  assets: {
    workerName: config.name, directory: client, binding: config.assets.binding,
    routerConfig: { has_user_worker: true, static_routing: { user_worker: config.assets.run_worker_first } },
  },
});
const request = (path, method = 'HEAD') =>
  runtime.dispatchFetch(new URL(path, origin), { method, redirect: 'manual' });
const failures = [];
async function check(path) {
  try {
    const response = await request(path);
    if (redirects.has(path)) {
      assert.equal(response.status, temporary.has(path) ? 302 : 301);
      assert.equal(new URL(response.headers.get('location'), origin).href, new URL(redirects.get(path), origin).href);
      return;
    }
    let result = response;
    // Workers automatically normalizes .html and trailing slashes.
    for (let i = 0; result.status === 307 && i < 2; i++) result = await request(result.headers.get('location'));
    assert.equal(result.status, 200);
    if (sitemap.has(origin + path)) {
      assert.equal(response.status, 200);
      assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/);
    }
    if (path.endsWith('.md')) assert.match(result.headers.get('content-type'), /text\/markdown/);
  } catch (error) {
    failures.push(`${path} (from ${sources.get(path) ?? 'inventory'}) ${error.message}`);
  }
}
try {
  await runtime.ready;
  const checks = Array.from(new Set([...paths, ...redirects.keys()]));
  for (let i = 0; i < checks.length; i += 12) await Promise.all(checks.slice(i, i + 12).map(check));
  for (const [id, to] of Object.entries(wordpress)) {
    const response = await request(`/?p=${id}&ref=archive`, 'GET');
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), origin + to + '?ref=archive');
  }
  for (const prefix of ['v9', 'preview-v9']) {
    const preview = await request(`https://${prefix}.joshferrara.workers.dev/`);
    assert.match(preview.headers.get('x-robots-tag'), /noindex/);
  }
  for (const [path, source] of Object.entries(feeds)) {
    fetched = undefined;
    upstream = read(path).replace('<channel>', '<channel><!-- new release -->');
    const live = await request(path, 'GET');
    assert.equal(fetched, 'https://raw.githubusercontent.com/joshferrara/' + source);
    assert.equal(await live.text(), upstream);
    upstream = '<html>unexpected error</html>';
    const fallback = await request(path, 'GET');
    assert.equal(await fallback.text(), read(path));
  }
  const verification = await request('/pinterest-f8f2c.html', 'GET');
  assert.equal(verification.status, 200);
  assert.equal(await verification.text(), read('/pinterest-f8f2c.html'));
  assert.equal((await request('/bogus-missing-page/', 'GET')).status, 404);
  assert(!failures.length, `${failures.length} failed checks\n${failures.slice(0, 20).join('\n')}`);
  console.log(`Verified ${checks.length} paths including ${redirects.size} redirects, plus ${Object.keys(wordpress).length} WordPress IDs.`);
  console.log(`Checked ${html} HTML files, ${sitemap.size} sitemap entries, and ${Object.keys(posts).length} dated post aliases.`);
} finally {
  await runtime.dispose();
}
