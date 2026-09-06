# Site review — September 6, 2026

The rebuild has a coherent visual language and an unusually rich body of material. Its biggest opportunity is editorial: make stronger decisions about what visitors should notice, what they should read first, and what makes this Josh Ferrara’s site.

My recommendation is a personal publication with a working studio inside it. Give the writing, projects, and life stories distinct presentations. Keep the paper palette, green accent, readable prose, and low-friction publishing. Let photography, useful tools, and specific opinions supply the character.

## What I reviewed

Built the current checkout successfully with `npm run build`, served its production output locally, and inspected the homepage, every major section, representative detail pages, search, 404, and legacy Goals page. Tested desktop at 1440px and mobile at 390px, with a 320px homepage overflow check; inspected light and dark themes. Exercised navigation, search, recap galleries, keyboard photo navigation, and return visits. Ran targeted axe accessibility checks and a static link/asset inventory across 534 output HTML files. Pagefind indexed 531 pages.

This review covers the local rebuild, including the two existing untracked writing files. The public domain still showed the older landing page when checked. I did not alter application code, publish anything, or change the existing drafts. This is not an exhaustive functional test of every standalone mini-app, an external-link audit, or a production performance benchmark. No visitor analytics were used.

## Why it feels “fine”

1. **The strongest visual statement is your name.** The oversized name and italic three-item tagline take considerable space, but the opening says little about what you do or why someone should explore.
2. **The page organization exposes the collection structure.** Writing, tweets, media, and lists arrive as similarly weighted sections. Newest content gets precedence automatically; your best work receives no deliberate introduction.
3. **The visual treatment is uniformly restrained.** Muted summaries, small-cap labels, fine rules, quiet cards, and generous whitespace produce consistency but little contrast between moments. The site needs a few stronger focal points.
4. **Your personality sits behind links.** The homepage has no selected projects. Travel has no visible place photography. Recap photos require opening a gallery. The family, music, food, and playful tools are much more distinctive than their presentation suggests.
5. **The visible breadth exceeds the finished content.** Visitors can enter empty city guides, TODO favorites, draft guide shells, and an empty Podcasts page. This makes the whole site feel less finished than its strongest pages actually are.

The existing design brief identifies professional peers as the primary audience. They need to understand your judgment through examples. A beautiful type system helps, but choosing what to show is the more persuasive demonstration of taste.

## The homepage I would build

Use this order on both desktop and mobile. Desktop can pair related sections in unequal columns, but mobile should retain the editorial order.

| Order | Content | Treatment |
|---|---|---|
| 1 | A human introduction | Smaller name; a short, specific introduction; an engaging portrait; clear links to your work and contact |
| 2 | One selected essay, then two recent pieces | A strong headline and an intentionally written summary; secondary stories get compact rows |
| 3 | Two selected projects | Large, legible product details or demos, plus why you made each thing |
| 4 | A personal feature | A photographic preview of the latest annual recap, with a specific story to draw people in |
| 5 | What has your attention | One book, one film, and one artist, each with a sentence from you; link to the full shelves |
| 6 | Explore and keep in touch | Travel, useful guides, favorites, Now, RSS, and a straightforward email link |

Possible opening copy, to edit in your own voice:

> I’m Josh, a product strategist and builder in Baton Rouge. I help turn rough ideas into useful software. Here I write about the work, share things I’ve made, and keep track of what I love.

Make “Start here” a small editorial selection spanning your range: one product/AI essay, one personal piece, and one useful or playful project. For example, “AI That Actually Works,” “A Little Late to Country Music,” and a selected tool give three different reasons to stay.

Feature the strongest essay intentionally; keep recency visible beneath it. Write homepage summaries rather than cutting off the first 150 characters. Those first paragraphs often set up an argument without explaining its value.

Move the four recent tweets off the main homepage sequence. Preserve the archive and its searchability through an explicit archive filter. Use that homepage space for original work and selected personal material.

## Visual direction

**Keep the warm paper and forest green.** The palette already suits you. Use a larger green surface or strong rule in one selected feature rather than distributing equal accent treatments everywhere. Dark mode should receive the same hierarchy.

**Edit the typography.** Keep Source Serif for comfortable reading and Source Sans for interface text. Test using the reading serif for more headings, reserving Playfair for the masthead and occasional display moments. The current combination of a huge Playfair name and large italic tagline makes the hero much more theatrical than the content below it. Reduce reliance on small caps for dates and navigation labels; use readable sentence-case metadata.

**Create different layouts for different material.** Essays want strong headlines and a clear reading measure. Projects want demonstrative imagery. Travel wants a sense of place. Annual recaps want photos and narrative. Reusing the same neutral card for each loses those distinctions.

**Bring photography into the normal reading flow.** Choose a few actual photographs you have already elected to publish. Give them captions and room to breathe. In recaps, show one strong image or a short strip for a moment, then offer the full gallery. Avoid requiring two successive clicks to reach every photograph.

**Make mobile feel deliberately composed.** The current hero leaves the portrait aligned left while centering the name and tagline below it. Choose a consistent alignment, shorten the empty gaps, and let the first content item begin sooner. Use a compact identity and a menu when navigation no longer fits. Keep controls comfortably tappable, ideally around 44px.

**Simplify motion.** A brief settling effect can remain part of the identity, but the title should quickly become crisp and stop moving. The current ink effect runs an ongoing animation loop. Remove continuous breathing and unnecessary reveal delays; reserve transitions for interactions where continuity helps. Cancel animation work when leaving the page and fully honor reduced-motion preferences.

## Recommendations by section

| Section | Recommended change |
|---|---|
| Writing | Add three editorial starting points; move topic browsing near the top; consolidate the current 35 tags into a handful of useful themes. Distinguish recent writing from older work without hiding the archive. |
| Article pages | Keep the readable serif. Test a 660–700px text measure against the current maximum of 780px. Add reading time, a useful related essay, and an understated RSS/contact invitation at the end. Add a contents list only for pieces long enough to need one. |
| Projects | Feature two or three projects with a short account of the problem, your role, a meaningful decision, and the result. Use legible product UI or a small demo instead of screenshots of entire marketing-page heroes. Keep the full collection underneath, including playful projects. Add clear “Try it,” “Source,” or “Read the story” destinations. |
| About | Lead with your current work and a concrete example of what you help teams do. Put personal context before the long career chronology. Link Make directly and include a clear email invitation. Add a candid image if you have one you want to publish. |
| Now | Refresh the May 2026 entry. Show an explicit update date near the title and a short preview on the homepage. Avoid creating a demanding publishing schedule: occasional honest updates are enough. |
| Travel | Publish the useful guides first. Eight city pages currently contain only empty section headings. Start with a strong Baton Rouge guide as a personal anchor. Add your top three picks, why to go, what to order, neighborhood, map links, and a real last-verified date. A map view is optional after the recommendations are useful. |
| Guides | Surface the three substantive guides; finish or unlist the six shells. Add prerequisites, updated dates, contents links, and copy buttons where they help. Recheck old service-specific instructions before presenting them as current. |
| Favorites | Remove five TODO pages from discovery. Separate annual recaps from evergreen favorites. Organize around visitor needs and include a reason for each recommendation. Use “current,” “still recommended,” or “retired” where useful rather than implying that a 2022 list has been maintained. |
| Annual recaps | Make this a signature part of the site. Give each year a distinct photo and a specific introductory sentence. Add section jump links and selected inline photography; keep galleries for the complete sets. Consolidate the separate favorites copies into one canonical recap per year. |
| Reading / Watching / Listening | Keep the cover grids as complete shelves, but lead with a few personal picks and short notes. Display dates and periods so “recent” has meaning. Add links between a favorite, a related essay, and the relevant recap. |
| Podcasts | The dedicated page is empty while the favorites podcast list has content. Use one useful destination for now, with a few show or episode recommendations, and remove authoring instructions from the public page. |
| Tweets / Archive | Preserve the history with dates and context. Offer year navigation and a dedicated search filter. Main search should favor authored material. Fix missing archive assets and migrated links rather than presenting accidental breakage as preservation. |
| Colophon / RSS / 404 | Update the colophon to match the actual integrations. Make RSS discoverable after essays as well as in the footer. The 404 already offers useful recovery links; preserve those. |
| Legacy standalone pages | Keep intentional mini-app identities, with an easy way back to the main site. Establish which pages belong in site search. Migrate Goals through an actual layout; it currently serves raw Jekyll frontmatter and template syntax. |

## Verified fixes to prioritize

| Priority | Finding and evidence | Recommended fix |
|---|---|---|
| Before launch | At 390px, the full nav identity overlaps Writing and Projects on inner pages. The identity is absolutely positioned and does not reserve its visible width. | Change the small-screen header layout; test both homepage scroll states and inner pages. Source: `src/components/Nav.astro:200`. |
| Before launch | Search works initially, but navigating away and returning through the client router leaves the Search heading with no input. | Initialize per page visit, guard against duplicate initialization, and clean up as needed. Source: `src/pages/search.astro:13` and `:70`. |
| Before launch | The dynamically created search input/results do not receive Astro’s scoped style attributes. At 390px, the input measured 149px inside a 342px container, with the browser’s 13.33px font; results formed an unformatted stream. | Render the search shell in the Astro template and use deliberately scoped global selectors for generated results. Add a real label, loading/error states, result announcements, and query persistence in the URL. |
| Before launch | Recap Photos buttons work on the initial visit, including keyboard next-photo navigation, but stop opening dialogs after leaving and returning. The click produced zero open dialogs on the return visit. | Reinitialize gallery behavior on page visits. Manage listeners and media cleanup. Source: `src/components/MediaGallery.astro:183`. |
| Before launch | Five project destinations return 404 in the local production preview: `/Trust-Check/`, `/puzzle-points/`, `/ghostwriter/`, `/hard-linker/`, `/UniGlo/`. | Point each to its verified intended destination or restore its route. Check these again on the deployment host in case separate edge routing exists. |
| Before launch | Eight empty city pages, five TODO favorites, six draft guide shells, and an empty podcast destination are reachable. Collections says “3 guides,” while the index lists nine. | Add one shared discovery rule and count only the entries shown. Separate visibility from growth stage so intentional public drafts can remain public. |
| Next | Searching “AI” ranks tag indexes, the Writing index, and miscellaneous material above relevant essays. The build indexed 531 pages with zero filters. | Index the intended content body, exclude utility/duplicate pages, add type filters, and make archive/tweets an intentional choice. Prefer relevant article titles in ranking. |
| Next | Light-theme axe checks found footer text at about 4.4:1 and the tan recap year at 2.53:1. | Darken those foreground colors; verify against actual background surfaces. Add a skip link and check keyboard focus through navigation, search, and galleries. |
| Next | Static inventory found 52 referenced local archive image paths absent from the output. A sampled thumbnail request returned 404. Goals contains unresolved `{{ post.url }}`. | Restore or remap archived assets and migrate remaining templates. Audit historical URL aliases, including dated WordPress URLs, before cutover. |
| Next | Travel dates supplied as June 1, 2026 render as May 2026 in the local preview. Date-only values are being formatted in a timezone that shifts them backward. | Treat editorial dates as calendar dates or format consistently in UTC. Use the same helper across indexes, articles, and feeds. |
| Next | Article schema support exists in BaseHead but article pages do not pass type/date through BaseLayout; Open Graph type is always website. | Pass article metadata through the layout, set the correct type, and generate useful per-article share images and descriptions. |
| Next | Public copy is stale: Now says May; colophon describes YAML books despite Hardcover integration and older tweet dates/counts; `llms.txt` advertises a missing `/notes/` route. | Update or generate these descriptions from the same source as the site. |

The search and gallery return failures match the script lifecycle behavior documented by [Astro](https://docs.astro.build/en/guides/view-transitions/#script-behavior-with-view-transitions). Pagefind provides controls for [indexed content](https://pagefind.app/docs/indexing/) and [filters](https://pagefind.app/docs/filtering/), so the search cleanup fits the existing stack.

## Reliability and maintenance

- Keep Astro and Pagefind. The evidence does not justify a framework rewrite.
- Confirm the scheduled refresh described in the brief actually exists. The media pages are prerendered and freshness depends on rebuilding; local configuration alone did not establish an external schedule.
- Add request timeouts and a last-successful snapshot for external feeds. A transient provider failure currently becomes an empty list and can remove a shelf from a build. Public fallbacks should help readers, not tell them to set API environment variables.
- Fetch independent feeds concurrently where sensible. The current homepage waits for its three media sources sequentially during the build; this is a build reliability opportunity, not a measured runtime performance complaint.
- Use reading completion dates if “recently read” is the promise; the current Hardcover query sorts by the date a book was added.
- Optimize the portrait, reserve image dimensions, and consider self-hosted/subset fonts to remove the external CSS font dependency. Measure the deployed result before setting a performance budget.
- Validate descriptions, visibility, destinations, and required content at build time. Keep authoring a small Markdown edit rather than introducing an elaborate CMS workflow.

## Suggested sequence

**First, remove the unfinished feeling.** Fix navigation, search, galleries, broken project destinations, and placeholder discovery. These have observable acceptance criteria and affect trust immediately.

**Then, design the homepage and one representative article together.** Use real content and real photography. Establish the hero, selected essay, project feature, and personal feature before applying the system across every section. Compare desktop and mobile compositions side by side.

**Next, finish three signature experiences.** Two thoughtful project stories, one excellent hometown travel guide, and a photographic annual recap would give the site memorable destinations. The existing writing already supplies a strong foundation.

**Finally, carry the system through the shelves and archive.** Clean up metadata, feeds, old assets, search ranking, related links, and content freshness. Add email subscription delivery only if you want to maintain it; a visible RSS feed and direct contact link already give readers useful next steps.

Success means a new visitor can explain what you do, find a representative piece, see something you have made, and encounter something unmistakably personal within a short visit. Every prominent link should lead to a complete experience, and every interaction should still work on the second visit.

## Evidence

Saved screenshots and machine-readable checks are in [the review evidence folder](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review).

- [Current desktop homepage](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/home-desktop.png)
- [Mobile navigation overlap](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/projects-mobile.png)
- [Search result styling](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/search-dark-results.png)
- [Search missing its input on return](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/search-return.png)
- [Recap before opening photos](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/recaps-2025.png)
- [Loaded recap gallery](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/gallery-loaded.png)
- [Static link and asset inventory](/Users/joshferrara/.codex/visualizations/2026/09/06/01a0775e-960b-7ab1-949d-83bd6fb7b87e/site-review/crawl.json) — missing-target candidates include runtime redirects; use the confirmed findings above rather than treating every candidate as a production error.
