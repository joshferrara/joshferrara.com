# Updating the travel map

Run commands from the repository root. Use Python 3.11+ and the project's Node version. The site reads one static file, `public/data/travel-visits.json`. A visit is a record of being somewhere, not a recommendation. Yellow guide pins are managed separately in `src/content/travel/`. Keep unlisted guides out of the public guide index.

## Start here

```sh
umask 077
store="$HOME/Library/Application Support/joshferrara.com/travel"
tool=scripts/travel_visits.py
python3 "$tool" build
cmp "$store/candidate.json" public/data/travel-visits.json
```

The private store holds `history.json` (approved Swarm IDs and reviewed places), `manual.json` (other stops, repeats and their evidence) and `gowalla-ledger.json` (private reconciliation decisions). Back up all three before editing. Recover missing files from the private backup on Josh's machine. The public file cannot recreate the decisions. Investigate any unexpected difference before starting an update.

The December 2026 baseline contains 7,019 Swarm visits, 17 earlier manual visits and 955 additional Gowalla visits. Together they produce 7,991 visits across 2,776 map entries. Nearby entries can share a point. Josh reviewed the eight Swarm location discrepancies and both Overture matches. Keep these choices across refreshes, even when a newer dataset moves, renames or removes a venue. The old scripts under `~/Downloads/Travel History Review/` were one-off experiments tied to a single export.

## A fresh Swarm export

1. Extract the **full** archive outside the checkout. Point the command at the folder containing the numbered JSON files. No enriched CSV or API key is required.

   ```sh
   export_dir="/absolute/path/to/extracted-export"
   python3 "$tool" review "$export_dir"
   ```

   The importer reads all numbered parts, including part 10 and later. It deduplicates by check-in ID, uses the local month from the export’s UTC timestamp and time zone offset, and skips shouts, inferred records and entries without a venue. It stops on missing or changed approvals or a previously approved check-in that is now restricted. Verify the export is complete. Reconcile removals or privacy changes in the private history before continuing. Never silently restore deleted visits. Check for export schema changes when counts look unusual.

2. Review `pending.json` in the private store. Each new visit, even a repeat, needs a decision. Set `decision` to `include` or `hold`. Held IDs stay out of future imports. Review sharing per check-in, even at a venue that has other private visits. The `closeFriends` setting is eligible for the same review as `public` or unspecified visibility. Hold new private check-ins and unknown sharing modes by default. Never approve every visit to a venue as a unit.

   The historical export was reviewed in full, including the remaining 516 visits. Its approvals apply to those individual check-ins only. Hold new residences, residential amenities and private workplaces for individual review. Exclude inferred and unconfirmed activity. Include reviewed hotels, resorts, public and resort pools, bars and other public destinations. Avoid revealing ongoing travel in real time. Check repeated visits for patterns that could identify home, family or work. Everyday stops, schools and medical facilities are in scope when reviewed. Omit personal reasons, names of people and precise times. Do not bulk approve by category.

   For the December 2026 export, the numbered list of explicitly private check-ins is in `~/Downloads/Travel History Review/Private Swarm check-ins.md`. The row-to-ID mapping stays alongside the private review in `expanded/private-row-ids.json`. Never put either file in the repo. A change to these decisions requires explicit direction on the individual records. Record an explicit private exception only in the local history’s `private_approvals` object. Each check-in ID maps to its reviewed `[venue_id, "YYYY-MM"]` pair. This permits a matching private record to pass import validation. Keep every other ID on hold unless separately approved. Never derive an exception from the venue alone.

3. Reuse existing locations. For new venue IDs, obtain the free [Foursquare OS Places](https://docs.foursquare.com/data-products/docs/access-fsq-os-places) Places Parquet files outside the repo. Use a single dated release and only its places files. Keep personal records and search IDs local. The optional match step uses PyArrow. Use a private environment with PyArrow installed, such as the one from the initial review.

   ```sh
   py="$HOME/Downloads/Travel History Review/open/.venv/bin/python"
   "$py" "$tool" match "/path/to/places/parquet" 2025-02-06
   ```

   Replace the example date with the actual release. `matches.json` contains suggestions only. Copy verified entries into `pending.json` under `places`, keyed by venue ID. Check historical names, city and pin position. For missing IDs try an older release or [Overture Places](https://docs.overturemaps.org/guides/places/). Check record-level licensing. Require confirmation for name and proximity matches. Hold ambiguous stops. Keep `name`, `area`, `lng`, `lat`, `source` (including release and provider), `method` and `reference` (source record ID). Never substitute phone GPS or cached paid Places API results. Archive any prior `matches.json` before matching again.

   When the reviewed place has no reliable venue point, keep a separate, clearly labeled area marker. This export uses 13 block group points and one city point from [2025 Census TIGER/Line](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html). Use the published internal point for the area, retain the source and geography ID privately, and append “Approximate area” to the area label. Omit household names and unit numbers. Never publish raw device coordinates or send the private export to a geocoding service.

4. Build privately. The importer checks decisions against the same export and writes `history.next.json` and `candidate.json`. Existing history is unchanged.

   ```sh
   python3 "$tool" build --export "$export_dir"
   ```

## Remembered trips and other sources

Add a unique, stable key inside the private `manual.json` object. For example, this fictional record stays out until approved.

```json
{
  "example-2003-stop": {
    "name": "Example Museum", "area": "Example City",
    "lng": -90.12, "lat": 30.45, "dates": ["2003-05"], "count": 1,
    "precision": "City", "source": "Personal recollection and dated trip notes",
    "approved": false
  }
}
```

Use local calendar months in `dates`. Include the first and last months when a stay crosses a month boundary, even for a single visit. Keep the actual visit count separate. Use a four-digit year string only when the month is unknown. Never guess a month. The site shows a single month for repeats in the same month and the first and last months otherwise. Days and timestamps stay private.

Record independent evidence and coordinate provenance privately. Use a city or park center if that's all Josh remembers, and label the public area accordingly. Compare against existing visits before including a stop. Nearby locations or similar times alone cannot prove a duplicate. Keep distinct visits and combine verified repeats at the same venue. Update the existing manual entry's dates and count for a repeat.

For a visit to an existing Swarm place, replace the four location fields in the example with `"swarm_venue": "reviewed-venue-id"`. Use the private key in `history.json` and supply only the additional count and local dates. The build reuses the existing pin without changing Swarm approvals. If a future Swarm import matches a manual pin, reconcile the individual visits first, then convert any remaining manual visits to this format.

### Gowalla reconciliation

Use the local check-in month from the private reconciliation report for Gowalla visits. Check the venue’s historical time zone when converting a UTC timestamp, especially around month boundaries. The ledger maps each recovered UTC time and place ID to a decision, a target and an optional post reference. It stays outside the repo. All 56 newly matched posts are evidence for visits in the 1,000 recovered rows. Three other posts already had manual pins. The ledger also identifies 34 likely cross-app duplicates and eight same-place retries within a minute. Recheck those decisions against any new evidence. The separate August 2011 activity was already represented in Swarm.

For additional history, compare against the ledger, original posts and full Swarm export locally. Check venue identity as well as time, especially at campuses, airports and malls. Update the ledger and private summaries together. Keep [Liu et al.’s archive](https://stephenliu0423.github.io/datasets.html) confined to private historical research. Never copy archive records, IDs or coordinates into the site. Use independent map points and summarize Josh’s own visits by place. The December pass used existing pins, Foursquare OS Places (2025-01-10) and area markers. Label inferred new venues “Likely match” and broad locations “Approximate area”. Several categories can share a Census point. Never scatter them randomly.

After review, set `approved` to `true` and run `python3 "$tool" build`. This path needs no export and creates no new Swarm history. Finish a pending Swarm update before running a manual-only build, since both write the same candidate file.

## Check and install the candidate

- Inspect additions, removals, moved pins and counts locally. Only six fields may ship, in order — display name, area, longitude and latitude at the reviewed source precision, month and year or first and last months, visit count. Keep the open venue coordinates without rounding. Omit a location that should remain private. Keep deliberately approximate manual stops at their documented precision. Keep all private files, backups, credentials, evidence and identifiers outside the checkout, build, chat and external tools.
- Check the printed compressed size against the previous feed (about 88 KB with month labels). Investigate large increases. Keep [attribution](../src/pages/colophon.astro) and [licenses](../public/data/travel-licenses/) current when adding sources. No live places service is needed.
- After review, copy only the candidate and test the site. Use the PyArrow environment for the optional matching test.

  ```sh
  cp "$store/candidate.json" public/data/travel-visits.json
  python3 -B scripts/test_travel_import.py
  npm run build && node scripts/test-travel-visits.js
  cmp public/data/travel-visits.json dist/client/data/travel-visits.json
  ```

  Check a new stop, a repeat and a manual pin in the travel list and on a relevant guide. Check a phone-width view. The legacy private preview on port 4387 overrides the feed with `~/Downloads/Travel History Review/visits.json`. If still using it, refresh that copy from the approved candidate too.

- For a successful Swarm update, archive the old history, pending decisions and any matches privately. Promote `history.next.json` to `history.json`. For a manual-only update skip promotion. Repeat the opening build and comparison. Back up the updated private store securely. Deploy only when requested.
