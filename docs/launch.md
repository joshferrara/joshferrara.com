# Launching joshferrara.com

## What is serving the domain

On December 28, 2026, GitHub Pages reported [joshferrara.github.com](https://github.com/joshferrara/joshferrara.github.com/tree/3f276eb1a5ac3e0dfd710e98481f52d33f53802d) as the source, built from the root of master at `3f276eb`. The original checkout matched that commit. The user site also serves seven separate GitHub Pages projects under its domain.

Cloudflare proxies the apex through four GitHub A records and four AAAA records. The proxied `www` CNAME points at the apex. The new site builds to the [v9 Worker preview](https://v9.joshferrara.workers.dev/). At the time of the audit it had no custom domains. The checks below distinguish the next preview build from the one already online.

## App update URLs

The signed release ZIPs matched their published SHA-256 digests. Reading the apps’ Info.plist files showed that UniGlo 1.0.0 checks `https://joshferrara.com/UniGlo/appcast.xml` directly. Hard Linker 1.0.9 checks `https://joshferrara.github.io/hard-linker/appcast.xml`. GitHub Pages currently responds with a 301 to **HTTP** on the main domain. HTTPS enforcement is off there. The Cloudflare rule below upgrades the second request. It cannot change that first GitHub response.

Check the complete redirect chain and the installed app's update check after the switch. Use `https://joshferrara.com/hard-linker/appcast.xml` directly for future Hard Linker releases. Keep the GitHub Pages path working for existing installations. No installed-app update or release was performed as part of this audit.

## Before changing traffic

- [ ] After building, run `node scripts/test-interactions.js` with Playwright Chromium installed to check the packing list and travel map. Check the [Lists audit](notion-lists-audit.md) before changing the shortcut separately after launch.
- [ ] Run `npm ci`, then `npm run build` and `npm run check:launch -- ../joshferrara.github.com`. Use Node 22.12 or later. Without a sibling checkout, `npm run check:launch` still checks the built Worker and its assets. The three fallback warnings during this test are deliberate simulations of bad upstream feeds.
- [ ] Check for new commits to the old site and the seven projects in the table below. Refresh any changed public pages and downloads. Include the new files in the deployment commit. Check `git status` for unrelated changes first.
- [ ] Deploy the reviewed revision to the existing v9 preview. Match the successful Workers Build to its commit and check the preview response, including the new `X-Robots-Tag: noindex`. Check a full-size photo in Travel and Recaps, the reading and listening data, search results, and the URLs below. The launch changes must reach v9 before routing the domain.
- [ ] Save the current apex and www records and the existing redirect rules privately for rollback. Use the project account from the ignored `.env.local` with `cf`. Keep the old Pages site, its CNAME, and the seven project branches intact. Leave mail records, domain verification, `images`, `lists`, and all other subdomains alone.

## At the switch

1. Add a [Cloudflare redirect rule](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/) scoped to the two exact hosts below. Preserve the existing Notion Lists rule. HTTP currently returns 200 at the apex, and GitHub currently handles the www redirect. Send both variants directly to HTTPS on the apex with status 301 and **preserve the query string**.

   Match expression

   ```text
   (http.host eq "www.joshferrara.com") or (http.host eq "joshferrara.com" and not ssl)
   ```

   Dynamic target

   ```text
   concat("https://joshferrara.com", http.request.uri.path)
   ```

2. Attach **only** `joshferrara.com` to v9 as a [Worker Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Confirm the proposed DNS changes replace only the old apex web records. Keep www proxied for the redirect. Verify certificate status. Do not point the entire zone or a wildcard at this Worker.
3. Check the production URLs below, including the query strings. Look for cached GitHub pages at the apex and purge stale URLs if needed. Check that Cloudflare's managed robots file still includes the sitemap line and that the apex has **no** site-wide noindex header.
4. [Submit the sitemap index](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) at `https://joshferrara.com/sitemap-index.xml` in the existing Search Console property. Inspect the homepage, an old dated article and its destination, and a product page. Watch the Worker logs for 404s, 5xx errors, and repeated bundled appcast warnings. Recheck indexing, feed readers and domain verification after the initial crawl.

## Smoke checks

| Request | Expected result |
| --- | --- |
| `http://joshferrara.com/archive/?ref=test` and `https://www.joshferrara.com/archive/?ref=test` | 301 to `https://joshferrara.com/archive/?ref=test` |
| `/`, `/projects/`, `/archive/` | 200, new site, self-canonical HTTPS URL |
| `/lists/` | 200 with links to Travel, Favorites, Guides and Annual Recaps |
| `/guides/hospitals/#my-hospital-packing-list` | Check a group, uncheck one item and return in the same tab to confirm the partial selection persists. |
| `/2009/05/06/interesting-thoughts/` and `/2009/05/05/interesting-thoughts/` | Both 301 to `/archive/interesting-thoughts/` |
| `/?p=16&ref=test` | 301 to `/archive/red/?ref=test` |
| `/feed/` and `/feed/index.xml` | 301 to valid RSS at `/feed.xml` |
| `/feed.md`, `/archive.md`, `/2013/09/23/hello-svbtle.md` | Markdown, with no Jekyll template syntax |
| `/2025`, `/2026/` | 301 to the matching year in `/recaps/` |
| `/keybase.txt`, `/pinterest-f8f2c.html`, `/public/images/me-large.jpg` | 200 on the exact path |
| `/twitter/`, `/twitter/tweets.csv`, `/goals/` | 200 by direct link, excluded from the sitemap |
| `/UniGlo/appcast.xml`, `/UniGlo/releases/appcast.xml`, `/hard-linker/appcast.xml` | Signed Sparkle enclosures match the publishing branches |
| `/UniGlo/releases/UniGlo-1.0.0.zip` | 3,890,680 bytes, SHA-256 `40a0c42e093c2fb0cc5b6c541b1f11c0311f66151ba3cbddf4df5c08f8b72c20` |
| `/Trust-Check/privacy/`, `/puzzle-points/support/` | 200 with correctly cased paths |
| `/bogus-missing-page/` | Actual HTTP 404 with site navigation |

## Rollback

If the apex fails, detach the new custom domain and restore the saved proxied GitHub web records. The audited IPv4 addresses were `185.199.108.153` through `185.199.111.153`. The IPv6 addresses were `2606:50c0:8000::153` through `2606:50c0:8003::153`. Recheck the saved records before restoring. Revert only the new redirect rule if needed. Verify GitHub's homepage, archived posts, www, and downloads again. Keep GitHub Pages running until the new site has been verified and the rollback window has passed.

## Migration inventory

The original tree produced 1,276 paths after accounting for Jekyll output, including 264 dated posts and 264 Markdown versions. The live archive had 65 URLs whose dates differed from their filenames. [The mapping](../src/data/legacy-posts.json) preserves both sets of dates and four additional WordPress paths. [The query map](../src/data/wordpress-links.json) comes from the original `wordpress_url` fields. The empty `/test/` page only loaded a localhost script and now redirects to Projects. Goals stays unlisted. The original Twitter viewer and monthly data remain at `/twitter/` alongside the new `/tweets/` collection.

The old `/public/` URLs live in `public/public/`, including the compiled stylesheet downloaded from the live domain. The original verification file is unchanged, including its two pre-existing Pinterest footer links. The updated S.E.A. site and the new site's favicon take precedence. The old domain was missing 52 WordPress photos. Two posts now have images again, leaving [50 photos to find](missing-archive-photos.md).

The seven projects contributed 93 more public files. Other Pages repositories with their own custom domains were left alone.

| Project path | gh-pages revision checked | Notes |
| --- | --- | --- |
| `/Trust-Check/` | `63ca3cd` | Includes support, privacy, terms and assets |
| `/UniGlo/` | `2d15dc1` | Includes setup, icons, appcasts and the verified ZIP. The live HTML matched this revision. The 25 incidental development files redirect to the same public Git revision. |
| `/ghostwriter/` | `5f8d39f` | Social metadata points at the new canonical host |
| `/hard-linker/` | `a920fe4` | Includes assets and appcast |
| `/oc-test-case-builder/` | `134f9f7` | Only the published site and public README, excluded from indexing |
| `/puzzle-points/` | `50c63f7` | Includes privacy, support and assets |
| `/theblessedleaf/` | `285c9c1` | Includes the original poster and public README |

Future product page edits need to reach this repo too. [The Worker](../src/worker.js) reads the three current appcasts from the release workflows' public branches, with bundled copies for outages. Refresh those backups with new releases. Keep the public repositories and their release assets accessible. The test substitutes new and invalid upstream feeds to check both paths without publishing a release.
