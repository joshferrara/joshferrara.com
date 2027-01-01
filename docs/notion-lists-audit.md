# Josh’s Lists migration audit

December 29, 2026 · [Existing shortcut](https://lists.joshferrara.com/) · [Notion landing page](https://joshferrara.notion.site/) · [Preview directory](https://v9.joshferrara.workers.dev/explore/)

Of the 15 populated Notion entries, 14 have dedicated pages. The retired iPad Apps URL redirects to Favorites. The changes below are in the local build as of December 31, 2026. The preview links in the tables show the last deployed version.

## Before retiring the Notion redirect

- [x] **[Josh’s Lists](../src/pages/lists.astro)** links to Travel, Favorites, Guides and Annual Recaps. Explore and the site menu link back to Lists.
- [x] **Hospitals** has all 19 items from Josh’s screenshots. The four groups and individual items can be checked off. Progress stays in the current tab.
- [x] **Live Music** marks Justin Timberlake, Taylor Swift and Garth Brooks as seen.
- [x] **Mac Apps** links to nine entries within the list. The original Automated Shipment Tracking guide remains in Guides and describes the older Deliveries workflow.
- [x] **Guides** describes the three available articles.
- [x] **Placeholders** stay out of the build, search and sitemap. Their old URLs temporarily redirect to the parent section. When a page is ready, replace the notes with finished content and remove `visibility: placeholder`. Set `growthStage: published` for a finished guide.
- [ ] Check `/lists/` and the four destination pages on the deployed preview and then on the production domain before updating the shortcut.

## [Favorites](https://joshferrara.notion.site/a801100f6a404ee8a35e5b9e0dd418a4?v=1cd54b5bfd344d2da0e14347b289f4c0) → [Favorites on the preview](https://v9.joshferrara.workers.dev/favorites/)

| Notion page | New site | Review notes |
| --- | --- | --- |
| [Cameras](https://joshferrara.notion.site/Cameras-42daedfb8eb0480fb4d9565ed425c7f2) | [`/favorites/cameras/`](https://v9.joshferrara.workers.dev/favorites/cameras/) | Reviewed January 1, 2027. Confirmed the Canon and Leica kits. Everyday Camera is hidden for now. |
| [iPad Apps](https://joshferrara.notion.site/iPad-Apps-6caa17f04ff04aca88ed52730edd6eee) | [`/favorites/ipad-apps/`](https://v9.joshferrara.workers.dev/favorites/ipad-apps/) | Retired during review. The old URL permanently redirects to `/favorites/`. |
| [iPhone Apps](https://joshferrara.notion.site/iPhone-Apps-9e632078eacd4ff7b915d3684c9dc00c) | [`/favorites/iphone-apps/`](https://v9.joshferrara.workers.dev/favorites/iphone-apps/) | Updated January 1, 2027. The six reviewed categories include 39 apps, with Paprika and Mela grouped together. |
| [Live Music](https://joshferrara.notion.site/Live-Music-c4b642b21759401190730a82918da4f1) | [`/favorites/live-music/`](https://v9.joshferrara.workers.dev/favorites/live-music/) | The revised list covers 16 concerts from 2005 to 2024. The wishlist keeps the original nine entries and their checkmarks, plus six new artists. |
| [Mac Apps](https://joshferrara.notion.site/Mac-Apps-9319381b93114c76a256798e3998aee5) | [`/favorites/mac-apps/`](https://v9.joshferrara.workers.dev/favorites/mac-apps/) | Reviewed 17 top recommendations, 23 general purpose apps, seven development entries, five hardware picks and three honorable mentions. Plexamp is the primary music app. Rex and T3 Code link back to their top recommendations. |
| [Podcasts](https://joshferrara.notion.site/Podcasts-6d255c73b2514d078d34784de0e078ef) | [`/podcasts/`](https://v9.joshferrara.workers.dev/podcasts/) | Reviewed January 1, 2027. The original 20-show list is now 9 current favorites and 10 older favorites. Readers can still send recommendations by email. |
| [Tech Things](https://joshferrara.notion.site/Tech-Things-428867055133457ba992bdbc8a5ae1ac) | [`/favorites/tech-things/`](https://v9.joshferrara.workers.dev/favorites/tech-things/) | Reviewed January 1, 2027. Kept Main Gear and Supporting Gear and removed Accessories. |
| [TV Shows](https://joshferrara.notion.site/TV-Shows-109b90a3a06d49df9965d07edf3d8e43) | [`/favorites/tv-shows/`](https://v9.joshferrara.workers.dev/favorites/tv-shows/) | Reviewed January 1, 2027. Kept 48 shows and removed the unexplained asterisks. |
| [Clothing](https://joshferrara.notion.site/Clothing-828f670cee7344f89bd78ceeeb9ef83f) | [Placeholder source](../src/content/favorites/clothing.md) | Empty in Notion. |
| [Everyday Carry](https://joshferrara.notion.site/Everyday-Carry-6f6bfaff68e84152a1d3ec54db1055e8) | [Placeholder source](../src/content/favorites/everyday-carry.md) | Empty in Notion. |
| [Household Items](https://joshferrara.notion.site/Household-Items-a544686d798647fc813ff523ac02d636) | [Placeholder source](../src/content/favorites/household-items.md) | Empty in Notion. |
| [Movies](https://joshferrara.notion.site/Movies-56105ad88e044d99b7b344339e082d1e) | [Placeholder source](../src/content/favorites/movies.md) | Empty in Notion. |
| [Recipes](https://joshferrara.notion.site/Recipes-d905b9f54e9e4850b8dd6976bda7921a) | [Placeholder source](../src/content/favorites/recipes.md) | Empty in Notion. |

For an editorial refresh, use the latest annual recap as a shortlist of candidates. It mentions CARROT Weather, Flighty, T3 Code, Soulver 4, Acquired and other current picks. Confirm which recommendations should stay evergreen. Keep historical picks in their own years.

## [Guides](https://joshferrara.notion.site/37b97b3511dc44488f124df85385e13c?v=a16460d291b949249911162d4cd7a6d3&pvs=25) → [Guides on the preview](https://v9.joshferrara.workers.dev/guides/)

| Notion page | New site | Review notes |
| --- | --- | --- |
| [Automated Shipment Tracking](https://joshferrara.notion.site/Automated-Shipment-Tracking-8414872530d84cf9bfe003a4642e6af0) | [`/guides/automated-shipment-tracking/`](https://v9.joshferrara.workers.dev/guides/automated-shipment-tracking/) | The Gmail filter and instructions are present. Retest the 2021 workflow before recommending it today. |
| [Group Plans](https://joshferrara.notion.site/Group-Plans-6aa5ee7c99374ceab157314765f3ea1b) | [`/guides/group-plans/`](https://v9.joshferrara.workers.dev/guides/group-plans/) | The full article is present, including both sets of tips. |
| [Hospitals](https://joshferrara.notion.site/Hospitals-53eb334cad014ca5a1eddb6dc5d92260) | [`/guides/hospitals/`](https://v9.joshferrara.workers.dev/guides/hospitals/) | The six tips and full packing checklist are present. |
| [Data Backups](https://joshferrara.notion.site/Data-Backups-6486c76d3a9a4fd6b4e87087ead10832) | [Placeholder source](../src/content/guides/data-backups.md) | Only a coming-soon message in Notion. |
| [Drink Fridge](https://joshferrara.notion.site/Drink-Fridge-ca8af4880c384cac9cb29a34ff0b847d) | [Placeholder source](../src/content/guides/drink-fridge.md) | Empty in Notion. |
| [Moving](https://joshferrara.notion.site/Moving-5211d56cc95d43769fd99093db9217ee) | [Placeholder source](../src/content/guides/moving.md) | Only a coming-soon message in Notion. |
| [Notion](https://joshferrara.notion.site/Notion-5516bde8c3b248d8bdad0943fc5fc450) | [Placeholder source](../src/content/guides/notion.md) | Only a coming-soon message in Notion. |
| [Photo Organization](https://joshferrara.notion.site/Photo-Organization-8e538038e47448fdba298cf5daf12a7b) | [Placeholder source](../src/content/guides/photo-organization.md) | Only a coming-soon message in Notion. |
| [Travel](https://joshferrara.notion.site/Travel-35f47da422a04a1aadeff611254b5f27) | [Placeholder source](../src/content/guides/travel.md) | An outline for a packing checklist, itinerary tracking and hotel or rental car tips. Separate from the city guides. |

## Recaps and travel

The four annual entries moved out of Favorites into [Annual Recaps](https://v9.joshferrara.workers.dev/recaps/). Their Notion pages and corresponding previews are paired below. See the [recap audit](annual-recap-audit.md) for the prior media review.

- [2022 in Notion](https://joshferrara.notion.site/Things-I-Loved-In-2022-8bce19bdf6e84474876feae5b5f4d4ea) → [2022 on the preview](https://v9.joshferrara.workers.dev/recaps/2022/)
- [2023 in Notion](https://joshferrara.notion.site/Things-I-Loved-In-2023-ddbff4653ceb4c7fa2080d5631679768) → [2023 on the preview](https://v9.joshferrara.workers.dev/recaps/2023/)
- [2024 in Notion](https://joshferrara.notion.site/Things-I-Loved-In-2024-b6af7c8b0f134f92ae44bd8e8d0b46ff) → [2024 on the preview](https://v9.joshferrara.workers.dev/recaps/2024/)
- [2025 in Notion](https://joshferrara.notion.site/Things-I-Loved-In-2025-2ca180af1db6805884f4f90fba69510f) → [2025 on the preview](https://v9.joshferrara.workers.dev/recaps/2025/)

All 21 destinations on the [Notion travel index](https://joshferrara.notion.site/13a8f32e8e80434e8814b2d9ca6d188b?v=eb5f94910a2e41d3b72144885586f602) have entries among the 27 [city guides](https://v9.joshferrara.workers.dev/travel/). Dallas is now Dallas & Fort Worth. Napa Valley is now Napa & Sonoma.

## The shortcut after launch

Keep the existing rule during the [main domain change](launch.md). After verifying the new site on the apex, make a separate change for `lists.joshferrara.com`.

1. Verify that `https://joshferrara.com/lists/` returns the new landing page with all four links and the correct canonical URL.
2. Save the old rule for rollback. Check the destination on production, then test a temporary redirect for the exact lists host. Test HTTP as well as HTTPS because the old site links to the HTTP address. Check a path and query string too. Make it permanent once verified.
3. Keep the old public Notion links available during the transition. Add links to the new equivalents for anyone who bookmarked a Notion URL directly. Those requests never hit the lists subdomain.

## Coverage

Opened the public shortcut and the linked databases. Compared the rendered text, links and checklist state of the nonannual Favorites and Guides against the local build. Checked the deployed indexes and key detail pages including Hospitals, Live Music, Mac Apps and Podcasts. Recaps and travel were checked for destinations only. External link targets were compared as URLs without testing every external service.
