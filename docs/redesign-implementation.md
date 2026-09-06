# Editorial redesign — September 6, 2026

The original version and review were preserved in commit `8814cce`. This implementation follows the approved home, projects, and recap concepts: a personal introduction, clearly separated sections, and more visual ways into the deeper content.

## What changed

- A new homepage introduces Josh, features selected writing and two projects, brings a personal photo story forward, and offers reading, watching, listening, and collection links.
- Shared typography, colors, spacing, navigation, and footer now support the same warm editorial direction. Mobile has a native disclosure menu; keyboard focus, a skip link, reduced motion, and saved light/dark preferences are supported.
- Projects has two visual features followed by a categorized index. About leads with a personal introduction, portrait, and life outside work. Explore provides a single entrance to the smaller collections.
- Writing has three selected starting points, visible reading times, dated public drafts, and an all-writing list. Article metadata now receives publication dates and article type through the layout.
- Recaps have open chapters, chapter navigation, photographs in the reading flow, and optional full galleries. Full-size gallery media loads when opened. Dialog focus, Escape, arrow keys, touch navigation, media cleanup, and Astro page transitions are handled.
- Search uses permanent, labeled controls, query/type URL state, collection filters, result counts, and pagination. Its default scope excludes Archive and Tweets; those remain accessible through explicit filters. Pagefind's `any` filter combines the current collections. Index pages and unlisted placeholders are excluded from search.
- Unfinished placeholder guides, travel pages, and favorites are unlisted and noindexed. Substantive public drafts remain visible. Duplicate annual-favorite URLs redirect to the canonical recaps; the podcast page renders the existing recommendations.
- Calendar dates render in UTC so date-only entries don't move to the previous day or month. The Now page adds a website-focused September entry while preserving the May entry.
- The historical Goals page uses the site layout and preserves its 2013 date and original list. Known blog and dated WordPress aliases are generated from the imported post files, including URLs with and without a trailing slash. Short recap URLs now point to the on-site recaps.
- Remote shelf requests have timeouts and friendly failure states. Independent requests run concurrently. Book shelves can use the existing local lists as a fallback. The colophon and `llms.txt` now describe the actual site.

## Restored project pages

The existing web artifacts from the `gh-pages` branches of Trust-Check, puzzle-points, ghostwriter, hard-linker, and UniGlo are preserved under their original paths in `public/`. These are the published landing pages, support/legal pages, and referenced web assets; application source was not copied. This restores the five project links that previously returned 404 in the rebuilt site.

## Validation

- `npm run build` succeeds, including a Pagefind index of 450 content pages and the collection filter.
- Sixteen primary page/detail layouts checked at 320px, 390px, and 1440px: no horizontal overflow. Desktop, mobile, and dark screenshots inspected.
- Browser checks cover mobile menu open/Escape, color theme toggling, search ranking and filters, query restoration with Back, result pagination, and the empty-result state.
- Gallery checks cover direct opening from a photo, next/previous keyboard navigation, Escape returning to the grid, a second Escape closing the dialog and restoring focus, and reopening after client-side navigation.
- Automated accessibility checks find no violations on Home (light and settled dark theme), Projects, Writing, Explore, Search, Recap, About, Travel, Favorites, Guides, Podcasts, an article, and an open photo dialog. Decorative arrow glyphs require manual contrast interpretation; these use the same verified accent colors as nearby text. This is not a claim of complete accessibility certification.
- The five restored project pages return 200 locally. Canonical recap/podcast redirects, legacy blog/date redirects, the feed, and the sitemap were checked. Unlisted pages carry `noindex, follow` and are excluded from the sitemap. The public writing draft remains discoverable.
- Static content-link inventory reports no broken fragment links.

## Remaining historical limitations

The imported archive still references 52 missing local image assets, primarily 2008 WordPress photos. A sampled missing original was also absent from the repository's available history. The original files are needed to restore those photographs; the redesign does not fabricate replacements. An old Pinterest verification HTML file also contains two inherited links to missing Pinterest-style privacy/terms paths; it is not linked from site navigation.

Remote photos and service data still depend on the original providers. Shelves reflect the most recent successful build, rather than live per-visitor requests. Deployment, production performance measurements, and verification of an automatic rebuild schedule are outside this local implementation.

## Local preview

Run `npm run build`, then `npm run preview -- --host 127.0.0.1 --port 4322`. Restart preview after rebuilding because the Cloudflare worker bundle changes. The redesign has not been pushed or deployed.
