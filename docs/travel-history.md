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

The private store holds `history.json` (approved check-in IDs, held IDs and reviewed places) and `manual.json` (independent stops and their evidence). Back up both before editing. If either file is missing, recover the private backup on Josh's machine. The public file cannot recreate the decisions. Investigate any unexpected difference before starting an update.

The December 2026 baseline contains 1,335 Swarm places from 2,689 visits plus 16 reconstructed or post-confirmed stops. Josh reviewed the eight location discrepancies and both Overture matches. Keep these choices across refreshes, even when a newer dataset moves, renames or removes a venue. The old scripts under `~/Downloads/Travel History Review/` were one-off experiments tied to a single export.

## A fresh Swarm export

1. Extract the **full** archive outside the checkout. Point the command at the folder containing the numbered JSON files. No enriched CSV or API key is required.

   ```sh
   export_dir="/absolute/path/to/extracted-export"
   python3 "$tool" review "$export_dir"
   ```

   The importer reads all numbered parts, including part 10 and later. It deduplicates by check-in ID, uses the local year, and skips shouts, inferred records and entries without a venue. It stops on missing or changed approvals or a restricted visit at an approved venue. Verify the export is complete. Reconcile removals or privacy changes in the private history before continuing. Never silently restore deleted visits. Check for export schema changes when counts look unusual.

2. Review `pending.json` in the private store. Each new visit, even a repeat, needs a decision. Set `decision` to `include` or `hold`. Held IDs stay out of future imports. Leave sensitive, recent, inferred, unconfirmed and residential stops out. Check repeated visits for patterns that could identify home, family or work. Everyday stops, schools and medical facilities are in scope when reviewed. Omit personal reasons, names of people and precise times. Do not bulk approve by category.

3. Reuse existing locations. For new venue IDs, obtain the free [Foursquare OS Places](https://docs.foursquare.com/data-products/docs/access-fsq-os-places) Places Parquet files outside the repo. Use a single dated release and only its places files. Keep personal records and search IDs local. The optional match step uses PyArrow. Use a private environment with PyArrow installed, such as the one from the initial review.

   ```sh
   py="$HOME/Downloads/Travel History Review/open/.venv/bin/python"
   "$py" "$tool" match "/path/to/places/parquet" 2025-02-06
   ```

   Replace the example date with the actual release. `matches.json` contains suggestions only. Copy verified entries into `pending.json` under `places`, keyed by venue ID. Check historical names, city and pin position. For missing IDs try an older release or [Overture Places](https://docs.overturemaps.org/guides/places/). Check record-level licensing. Require confirmation for name and proximity matches. Hold ambiguous stops. Keep `name`, `area`, `lng`, `lat`, `source` (including release and provider), `method` and `reference` (source record ID). Never substitute phone GPS or cached paid Places API results. Archive any prior `matches.json` before matching again.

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
    "lng": -90.12, "lat": 30.45, "years": [2003], "count": 1,
    "precision": "City", "source": "Personal recollection and dated trip notes",
    "approved": false
  }
}
```

Record independent evidence and coordinate provenance privately. Use a city or park center if that's all Josh remembers, and label the public area accordingly. Compare against existing visits before including a stop. Nearby locations or similar times alone cannot prove a duplicate. Keep distinct visits and combine verified repeats at the same venue. Update the existing manual entry's years and count for a repeat. Do not count the same stop from two apps. Keep the research-only Gowalla archive separate. The original three Gowalla pins came from independent personal posts.

After review, set `approved` to `true` and run `python3 "$tool" build`. This path needs no export and creates no new Swarm history. Finish a pending Swarm update before running a manual-only build, since both write the same candidate file.

## Check and install the candidate

- Inspect additions, removals, moved pins and counts locally. Only six fields may ship, in order — display name, area, longitude and latitude rounded to three decimals, year or year range, visit count. Rounding does not anonymize a venue. Keep all private files, backups, credentials, evidence and identifiers outside the checkout, build, chat and external tools.
- Check the printed compressed size against the previous feed (initially about 24 KB). Investigate large increases. Keep [attribution](../src/pages/colophon.astro) and [licenses](../public/data/travel-licenses/) current when adding sources. No live places service is needed.
- After review, copy only the candidate and test the site. Use the PyArrow environment for the optional matching test.

  ```sh
  cp "$store/candidate.json" public/data/travel-visits.json
  python3 -B scripts/test_travel_import.py
  npm run build && node scripts/test-travel-visits.js
  cmp public/data/travel-visits.json dist/client/data/travel-visits.json
  ```

  Check a new stop, a repeat and a manual pin in the travel list and on a relevant guide. Check a phone-width view. The legacy private preview on port 4387 overrides the feed with `~/Downloads/Travel History Review/visits.json`. If still using it, refresh that copy from the approved candidate too.

- For a successful Swarm update, archive the old history, pending decisions and any matches privately. Promote `history.next.json` to `history.json`. For a manual-only update skip promotion. Repeat the opening build and comparison. Back up the updated private store securely. Deploy only when requested.
