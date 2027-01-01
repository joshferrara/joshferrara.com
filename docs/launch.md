# Launching joshferrara.com

## What is serving the domain

[joshferrara.com](https://joshferrara.com/) went live on January 1, 2027. The Cloudflare [Worker Route](https://developers.cloudflare.com/workers/configuration/routing/routes/) `joshferrara.com/*` sends all paths on the exact host to `v9`. Cloudflare declined the Custom Domain because of the existing web records. The route leaves all four proxied A and four proxied AAAA records in place for rollback. The proxied `www` CNAME still points at the apex.

**A push to main now publishes to production.** The [workers.dev URL](https://v9.joshferrara.workers.dev/) serves the same Worker with a preview-only `noindex` header. Use a non-production branch to review changes before release. The route is managed in Cloudflare. Check both hosts after changes to deployment settings.

Keep [the GitHub Pages site](https://github.com/joshferrara/joshferrara.github.com/tree/3f276eb1a5ac3e0dfd710e98481f52d33f53802d), its CNAME and the seven project branches available. At launch the original site still pointed to `master` at `3f276eb`, and all seven project revisions below matched.

## App update URLs

The signed release ZIPs matched their published SHA-256 digests. Reading the apps’ Info.plist files showed that UniGlo 1.0.0 checks `https://joshferrara.com/UniGlo/appcast.xml` directly. Hard Linker 1.0.9 checks `https://joshferrara.github.io/hard-linker/appcast.xml`. GitHub Pages currently responds with a 301 to **HTTP** on the main domain. HTTPS enforcement is off there. The Cloudflare rule below upgrades the second request. It cannot change that first GitHub response.

The GitHub URL returned two redirects followed by an HTTPS 200 with the XML at launch. Check the installed app separately. Use `https://joshferrara.com/hard-linker/appcast.xml` directly for future Hard Linker releases. Keep the GitHub Pages path working for existing installations. No installed-app update or release was performed as part of this audit.

## Release checks

- Use Node 22.12 or later. Run `npm ci`, `npm run build` and `npm run check:launch -- ../joshferrara.github.com`. Without the sibling checkout, `npm run check:launch` still checks the built Worker and its assets. The three fallback warnings simulate bad upstream feeds.
- Run `node scripts/test-interactions.js` with Playwright Chromium installed to check the packing list and travel map.
- Match the successful Workers Build to its commit. Verify production canonical URLs, robots directives, the sitemap, reading and listening data, search, photos, downloads and redirects. Check the Worker logs for 404s, 5xx errors and repeated bundled appcast warnings.
- Use `cf` with the project account from the ignored `.env.local`. Before any routing change, save the current DNS records and redirect rules privately. Leave mail, domain verification, images and unrelated subdomains alone.

## Cloudflare redirects

The main rule redirects HTTP and www requests with a 301 and preserves paths and query strings. It matches

```text
(http.host eq "www.joshferrara.com") or (http.host eq "joshferrara.com" and not ssl)
```

Its dynamic target is `concat("https://joshferrara.com", http.request.uri.path)`.

A separate rule matches only `lists.joshferrara.com` over HTTP and HTTPS and redirects all paths to `https://joshferrara.com/lists/` with a 301, preserving query strings. See the [Lists audit](notion-lists-audit.md).

## Search

Check that production [robots.txt](https://joshferrara.com/robots.txt) advertises the [sitemap index](https://joshferrara.com/sitemap-index.xml). Confirm the sitemap in Search Console and inspect the homepage, an old article and its destination, and a product page after the crawl.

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

For a bad build, roll back the Worker version and verify the site. For a full return to GitHub Pages, first confirm that Pages still serves the original repository with the correct CNAME and that the nine proxied web records match the saved snapshot. Restore the old Lists redirect before removing the exact `joshferrara.com/*` Worker Route, since the original site has no `/lists/` page. A cached permanent redirect can outlive the rule. Leave the GitHub DNS records in place. Retain the HTTPS rule unless it is causing the problem.

Verify GitHub’s homepage, archived posts, www, Lists and app downloads after rollback. To switch back to v9, restore the exact route and verify production before changing Lists.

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
