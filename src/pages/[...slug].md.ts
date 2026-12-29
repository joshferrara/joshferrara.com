import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import legacy from '../data/legacy-posts.json';
import { isDiscoverable } from '../lib/editorial';

export const prerender = true;

// Both the old Markdown feeds and the dated .md URLs were public APIs.
// Generate them from the same public posts as the HTML, without Jekyll or a
// second copy of every article. Do not expose frontmatter or private entries.
export const getStaticPaths = (async () => {
  const posts = [
    ...await getCollection('writing', isDiscoverable),
    ...await getCollection('archive', isDiscoverable),
  ].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const pages = new Map<string, string>();
  const articles = posts.map(post => {
    const path = `${post.collection}/${post.id}`;
    const date = post.data.date.toISOString().slice(0, 10);
    const url = `https://joshferrara.com/${path}`;
    const title = post.data.title;
    const text = post.body?.trim() ?? '';
    pages.set(path, [
      '---', `title: ${JSON.stringify(title)}`, `date: ${date}`, 'author: Josh Ferrara',
      `url: ${url}/`, '---', '', text,
    ].join('\n'));
    const link = `[${title}](${url}/) — ${date} · [Markdown](${url}.md)`;
    return { link, full: `## ${link}\n\n${text}` };
  });
  for (const [from, to] of Object.entries(legacy)) {
    const article = pages.get(to.slice(1, -1));
    if (!article) throw new Error(`Missing legacy article ${to}`);
    pages.set(from.slice(1, -1), article);
  }

  const links = articles.map(a => '- ' + a.link);
  pages.set('index', ['# Josh Ferrara', '', ...links.slice(0, 10), '',
    '[Archive](/archive.md) · [Markdown feed](/feed.md) · [RSS](/feed.xml)'].join('\n'));
  pages.set('archive', ['# Archive', '', ...links].join('\n'));
  pages.set('blog', ['# Recent posts', ...articles.slice(0, 14).map(a => a.full)].join('\n\n'));
  pages.set('feed', ['# Josh Ferrara', ...articles.map(a => a.full)].join('\n\n'));

  return Array.from(pages, ([slug, body]) => ({ params: { slug }, props: { body } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.body + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
