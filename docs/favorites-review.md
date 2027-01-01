# Favorites review

December 31, 2026 · [Favorites preview](https://v9.joshferrara.workers.dev/favorites/) · Reviewed commit `d375245`

Start with the two Mac links below. The rest of the link repairs can happen independently of deciding which recommendations to keep. The dates on the eight published lists run from March 2022 to December 2024. Only change a list’s date after reviewing its picks.

## Before launch

| Page | Finding | Proposed change |
| --- | --- | --- |
| [Mac Apps](../src/content/favorites/mac-apps.md) | The Divvy and Shush URLs on this page served Jojobet gambling content on two checks, both with HTTP 200. | Updated [Divvy](https://apps.apple.com/us/app/divvy-window-manager/id413857545?mt=12) to its Mac App Store listing. Removed Shush and its link. |
| Mac Apps | CloudApp’s old domain failed to resolve. Caffeine returned 500 repeatedly and 200 once. | Removed CloudApp during the review. Leave Caffeine unlinked until [its site](https://intelliscapesolutions.com/apps/caffeine/) is reliable. |
| [Tech Things](../src/content/favorites/tech-things.md) | The StandDesk store returns 404, including over HTTPS. | Resolved January 1, 2027. Removed the link along with the Accessories section. |
| [Podcasts](../src/content/favorites/podcasts.md) | The old Stuff You Should Know link returned 404. Three other links went to unavailable or unrelated pages. | Fixed January 1, 2027. Link [Stuff You Should Know](https://www.iheart.com/podcast/1119-stuff-you-should-know-26940277/) to iHeart. The other three shows are no longer on the list. |

The [2023 recap](../src/content/recaps/2023.mdx) and a historical tweet link to a different Divvy path. That path still showed Divvy when checked. Use the App Store link in the recap as a precaution and preserve the tweet text. The older annual Markdown copies in Favorites do not generate public pages.

## App availability

- [x] **iPhone** — Removed [Tweetbot](https://tapbots.com/tweetbot/), [Pocket](https://blog.mozilla.org/en/mozilla/building-whats-next/), [Printer Pro](https://readdle.com/blog/goodbye-printer), [Transmit for iOS](https://help.panic.com/transmit-ios/tios-future/) and [EpocCam](https://help.elgato.com/hc/en-us/articles/360051779791-EpocCam-System-Requirements) from the current download list. Some remain available to past purchasers. Kept [Transmit for Mac](https://panic.com/transmit/) separate.
- [x] **iPhone** — Replaced [Dark Sky](https://support.apple.com/en-asia/102594) with CARROT Weather. Removed [Music Memos](https://support.apple.com/en-ie/guide/musicmemos/apd607d86ee6/web) from recommendations for new users.
- [x] **Mac** — Removed Tweetbot and its Twitter link.
- [x] **Apollo** — Kept the personal pick. The [original app shut down](https://apolloapp.io/), and the [2024 recap](../src/content/recaps/2024.mdx) explains the sideloaded setup. The iPhone list now links to that explanation.

## Decisions for each list

### 1. [Mac Apps](https://v9.joshferrara.workers.dev/favorites/mac-apps/)

- [x] **My Favorite Apps** — Kept 11 original picks, replaced Deliveries with Parcel and added T3 Code, Rex, Hex, Tailscale and Plexamp for 17 top recommendations.
- [x] **General Purpose Apps, 1 of 4** — Kept Backblaze, Bartender, Caffeine, Calcbot, Choosy, CleanMyMac X and Day One. Removed CloudApp.
- [x] **General Purpose Apps, 2 of 4** — Kept Divvy, Ecamm Live, Figma, HandBrake, iA Writer, iStat Menus and Little Snitch. Removed mmhmm.
- [x] **General Purpose Apps, 3 of 4** — Kept Loopback, Reeder and Screens. Added MuteDeck. Removed Micro Snitch, OrgChart, Pastebot, Shush and StopTheMadness.
- [x] **General Purpose Apps, 4 of 4** — Kept Superhuman, Tot, Transmission, Ulysses and VIA. Removed Tweetbot, Vidl and World Clock Pro.
- [x] **Development Apps** — Kept Paw / Postman, Sublime Text and Transmit. Added Helm and Devin, and linked Rex and T3 Code to their top recommendations. Removed ImageOptim and Tower.
- [x] **Hardware Required** — Kept Sonos and Stream Deck. Added UniFi, Elgato Prompter and Elgato Stream Deck Pedal. Linked the pedal to MuteDeck.
- [x] **Honorable Mentions** — Kept Slack, added Linear and Google Meet, and removed Adobe Creative Suite, Spotify and Zoom. Plexamp is the primary music app on both lists.
- [ ] Update [Paw to RapidAPI for Mac](https://paw.cloud/api/v2/updates/4.0.0/webview) if it’s still a recommendation.
- [ ] Drop the $7 monthly figure. [Backblaze](https://www.backblaze.com/cloud-backup/personal) lists $9 at review time. Remove the Google-only claim for [Superhuman Mail](https://help.superhuman.com/hc/en-us/articles/44999410406029-Troubleshooting-Login-Issues). The service supports Microsoft 365 too.
- [ ] The [2021 Gmail guide](../src/content/guides/automated-shipment-tracking.md) uses Deliveries and Junecloud. Removed its link from the Mac recommendation. Confirm Josh’s current setup before adapting the guide for Parcel.

### 2. [iPhone Apps](https://v9.joshferrara.workers.dev/favorites/iphone-apps/)

Updated January 1, 2027. The [iPhone list](../src/content/favorites/iphone-apps.md) has 39 apps across 38 recommendations in six categories. The [2026](../src/content/recaps/2026.mdx) and [2025](../src/content/recaps/2025.mdx) recaps provide context for the descriptions.

- [x] **Everyday** — Drafts, CARROT Weather, Flighty, Letterboxd, Pocket Casts, 1Password, Notion and Swarm.
- [x] **Productivity** — Hex, Screens 5, Grok Bot, Slack, Superhuman, Linear and ChatGPT.
- [x] **Photography** — Hipshot, Halide, Lightroom, Apple Camera, Apple Photos and Flickr. Hipshot is identified as Josh’s own app.
- [x] **Home & life** — Home Assistant, Paprika/Mela, Plexamp, UniFi, Sonos, Plex and Goodreads. Paprika and Mela share one recipe app recommendation.
- [x] **Development** — Helm for App Store Connect, T3 Code, Rex and Devin.
- [x] **Fun** — Apollo, Keepsweeper, NYT Games, Pokémon GO, Monument Valley 3 and Universal Paperclips.

### 3. iPad Apps

- [x] Retire the list. Josh no longer uses an iPad. Redirect `/favorites/ipad-apps/` permanently to `/favorites/` and leave the iPhone picks as approved.

### 4. [Podcasts](https://v9.joshferrara.workers.dev/podcasts/)

Reviewed January 1, 2027. The [podcast list](../src/content/favorites/podcasts.md) follows the order of [the 2026 recap](../src/content/recaps/2026.mdx) and Josh’s older picks.

- [x] **Current Favorites** — TBPN, Acquired, The Layover, Dwarkesh Podcast, Cheeky Pint, How I AI, Designed in California, Accidental Tech Podcast and Mo News.
- [x] **Older Favorites** — Upgrade, The Talk Show, Stuff You Should Know, Armchair Expert, How I Built This, Conan O’Brien Needs a Friend, The End of the World with Josh Clark, The Daily Stoic, Decoder and Search Engine.
- [x] Update the [page description](../src/pages/podcasts.astro) to describe the shows. Include a few episode links in context and keep the invitation to send recommendations.

### 5. [Tech Things](https://v9.joshferrara.workers.dev/favorites/tech-things/)

- [x] **Main Gear** — 16-inch MacBook Pro, MacBook Neo, M4 Mac mini, iPhone 16 Pro Max and Raspberry Pi 5. Removed the iPad Pro.
- [x] **Supporting Gear** — Custom mechanical keyboards, RAMA WORKS U80-A, Apple Magic Trackpad, Elgato Stream Deck, Elgato Stream Deck Pedal, Elgato Prompter, Sony RX100 V (webcam), AirPods Pro 3 and UniFi Travel Router.
- [x] **Accessories** — Removed the section. Completed the Tech Things review on January 1, 2027.

### 6. [Cameras](https://v9.joshferrara.workers.dev/favorites/cameras/)

- [x] **Interchangeable Lens System** — Canon EOS R5, 50mm ƒ/1.8, 24–70mm ƒ/2.8 and 70–200mm ƒ/2.8.
- [x] **Everyday Camera** — Hide this section for now, including the Fujifilm X100V and Killspencer strap. Revisit once there’s a new everyday camera.
- [x] **Film Camera** — Leica M6 TTL .85 and Voigtländer 35mm ƒ/2.5.

Completed the Cameras review on January 1, 2027. The Sony RX100 V stays in Supporting Gear as Josh’s webcam.

### 7. [TV Shows](https://v9.joshferrara.workers.dev/favorites/tv-shows/)

- [x] **Sci-Fi & Fantasy** — Added Severance, Andor, Pluribus and Star City. Removed Star Trek and WandaVision.
- [x] **Comedy** — Kept all 13 existing picks and added The Studio, Shrinking and Widow’s Bay.
- [x] **Drama** — Kept all seven existing picks and added The Bear and The White Lotus.
- [x] **Crime & Thrillers** — Kept House of Cards, Mr. Robot, 24, CSI: Miami, Sherlock and Gotham. No additions.
- [x] **Historical Dramas & Miniseries** — Kept Band of Brothers, John Adams, Chernobyl, The Queen’s Gambit and The Crown. Removed both asterisks. All 48 shows reviewed January 1, 2027.
- [ ] Consider Jet Lag. The [2026 notes](https://v9.joshferrara.workers.dev/recaps/2026/#television) already connect Pluribus to Lost.

### 8. [Live Music](https://v9.joshferrara.workers.dev/favorites/live-music/)

- [x] **Top Concerts** — Replaced the old top ten with Josh’s 16 shows in chronological order, from Better Than Ezra in 2005 to Paramore and Taylor Swift in 2024. Each entry includes the venue or event and year.
- [x] **The Wishlist** — Kept the original nine entries and added Kacey Musgraves, Ella Langley, Dua Lipa, Gracie Abrams, Childish Gambino and Bilmuri. Justin Timberlake, Taylor Swift and Garth Brooks remain marked as seen.

## Scope and checks

Compared the eight published lists with the annual recaps. Counted one top-level bullet or numbered row per entry, including grouped apps. The five placeholders remain separate. The [index](../src/pages/favorites/index.astro) repeats “Favorites” as its only category heading. Drop that second heading or group by topic when editing.

Checked 78 external HTTP destinations with GET requests and followed redirects. The first pass returned 68 successful responses, including some unrelated pages. Serial, The Daily and This Cultural Moment returned 403. Leave those three pending manual confirmation. A blocked request alone does not establish a broken link. Replace old HTTP addresses with tested HTTPS destinations as part of the same pass.
