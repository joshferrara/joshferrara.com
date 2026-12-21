interface Hit {
  url: string;
  meta: { title?: string };
  filters?: { type?: string[] };
  excerpt?: string;
  sub_results?: { title: string; url: string; excerpt: string }[];
}
export interface SearchResult { data(): Promise<Hit> }
interface Index {
  init(): Promise<void>;
  search(term: string, options: object): Promise<{ results: SearchResult[] }>;
}
let index: Promise<Index> | undefined;
async function load() {
  const path = '/pagefind/pagefind.js';
  const module: Index = await import(/* @vite-ignore */ path);
  await module.init();
  return module;
}

export async function searchSite(term: string, scope = 'current') {
  index ??= load().catch(error => { index = undefined; throw error; });
  const types = scope === 'current'
    ? ['Writing', 'Projects', 'Guides', 'Travel', 'Recaps', 'Favorites', 'Elsewhere']
    : [scope];
  return (await index).search(term, scope === 'all' ? {} : { filters: { type: { any: types } } });
}

export function resultTitle(item: Hit) {
  return (item.meta.title || item.url).replace(/ — Josh Ferrara$/, '');
}

// A project match can jump straight to its heading on the shared Building page.
export function matchingSection(hit: Hit): Hit {
  if (hit.url !== '/projects/') return hit;
  const section = hit.sub_results?.find(result => result.url.includes('#') && result.title);
  return section ? { ...hit, url: section.url, meta: { title: section.title }, excerpt: section.excerpt } : hit;
}
