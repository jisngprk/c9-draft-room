# Real GRID data — schema mapping & replacement procedure

> Status: **NOT DONE — Park step.** No real GRID data exists in this repo.
> Everything currently in the app is synthetic sample data, labelled SAMPLE
> in the UI, in `app/data.js`, and in `grid/sample-matches.json`. This
> document is the preparation so that, when Park supplies real data, the
> swap is mechanical and verifiable — it does **not** claim any real data
> is already connected. Do not invent GRID data to fill the gaps below.

## 1. Source (Park step)

1. Devpost registration first — the JetBrains trial codes and the GRID
   starter access both follow registration (see `docs/SUBMISSION_GUIDE.md` §1).
2. Clone the public starter repo **outside** this repo:
   `cloud9esports/stl-hackathon-2026-grid-starter`
   (raw GRID files must never be committed — see root `.gitignore`).
3. **Verify the starter repo's actual layout yourself when you clone it.**
   Its exact file layout, field names, and licence were *not* verified in
   this workspace (see `RESEARCH.md` §9). The mapping table below is the
   target schema this project's CLI already accepts; the left column is
   what to look for in the starter repo, and any field you cannot find is
   recorded as "not found" rather than guessed.

## 2. Schema mapping — GRID starter record → this project's match object

Target schema (accepted by `grid/aggregate.js` / `app.js → aggregateMatches`):

| Target field | Type | Meaning | Where to find it in the GRID starter repo |
|---|---|---|---|
| `seriesId` | string | Series identifier (e.g. `"S1"`) | Series file / series id column — record the actual field name when found |
| `game` | number | Game number in the series (1–5) | Game index within the series |
| `teamA`, `teamB` | string | Team names | Team name fields for the two sides |
| `winner` | `"A"` / `"B"` / team name | Who won the game | Winner / winning-team field |
| `picksA`, `picksB` | string[] | Champions picked (usually 5 each) | Pick lists per side — champion **names** (not IDs); keep the starter repo's ID→name lookup beside the mapping if IDs are all it gives |
| `bansA`, `bansB` | string[] | Champions banned (`bansA` = bans made BY team A, counted as bans-against team B) | Ban lists per side — note the direction carefully; a swapped direction silently inverts the ban rates |
| `firstHerald` | `"A"` / `"B"` / null | Which side took first Herald | First-Herald event / objective timeline; `null` if the starter data does not record it |
| `firstDragon` | `"A"` / `"B"` / null | Which side took first Dragon | First-Dragon event; `null` if not recorded |
| `firstBlood` | `"A"` / `"B"` / null | Which side took first blood | First-blood event; `null` if not recorded |
| `durationMin` | number (optional) | Game length in minutes | Duration field (convert seconds → minutes if needed) |

**Fields this project does not use (do not force them in):** per-player
stats, gold/XP timelines, ward/vision data, item builds, VOD timestamps.
If the starter repo only offers those, they are out of scope for this
app — record that instead of shoehorning them into the schema.

**If a field is missing in the starter repo:** leave it `null` / empty
and note it in the mapping record (below). The CLI tolerates missing
first-objective fields (`null`) and missing `durationMin`; it does **not**
tolerate missing teams, pick lists, or a winner — those matches are
skipped with a warning, never silently invented.

## 3. Replacement procedure (Park + agent, in order)

1. **Map (Park):** fill in the "Where to find it" column above with the
   starter repo's actual field/file names. Save the filled mapping as
   `grid/REAL_DATA_MAPPING.md` (create it then — do not create it now
   with guessed field names).
2. **Convert (Park or agent, once the mapping exists):** write one match
   object per LoL game (JSON array or JSONL) to a file **outside** this
   repo, e.g. `~/grid-real/matches.jsonl`. Never put raw GRID files in
   this repo (`.gitignore` blocks `*.jsonl`, `*.parquet`, `lol/`, `val/`,
   `series.csv`).
3. **Aggregate (agent):**
   ```bash
   node grid/aggregate.js --input ~/grid-real/matches.jsonl \
     --out-csv /tmp/c9-real-aggregates.csv \
     --out-macro /tmp/c9-real-macro.csv \
     --out-json /tmp/c9-real-opponents.json
   ```
   Read the printed summary: `processed` vs `skipped`, teams, games per
   team, first-Herald/Dragon rates. Every skipped record's reason is
   printed — fix the mapping for systematic skips, do not delete the
   warnings.
4. **Verify in the app (agent):** serve the repo root, import the two
   CSVs via app §6 (aggregates first, then macro), and confirm:
   - [ ] the data-source badge changes from SAMPLE to GRID AGGREGATES LOADED
   - [ ] the tendency table shows the real team names and different numbers
   - [ ] macro bars move (first Herald/Dragon no longer the sample values)
   - [ ] the briefing (§5) cites the real team and real sample sizes
   - [ ] `node app/tests/test_logic.js` still passes (sample-data tests
         are unaffected — real data is imported at runtime, not baked in)
5. **Decide what ships (Park):** real aggregates may replace the sample
   files in `grid/output/` + `app/grid-output/` (via
   `node scripts/sync-grid-output.js`) **only** if the GRID licence
   allows publishing derived aggregates. If in doubt, keep the sample
   files as the shipped demo and load real data live in the video via
   the file picker instead. Record the decision in `PHASE2.md`.
6. **Re-record the demo (Park):** only after step 4 passes. The current
   `docs/DEMO_SCRIPT.md` numbers (Sejuani 71%, +2.6pp) are sample-data
   numbers — re-check every spoken number against the real data before
   recording, and update the script if they change.

## 4. Honest labelling — what stays SAMPLE

- Built-in data (`app/data.js`, `grid/sample-matches.json`,
  `grid/output/`, `app/grid-output/`) is synthetic and stays labelled
  SAMPLE in the UI badge, the file headers, and every document until
  step 5 above explicitly replaces it with licensed real aggregates.
- The app's "GRID AGGREGATES LOADED" badge appears only after a real
  CSV import in that session; it is never hard-coded.
- Do not present the 12 synthetic games as GRID data in the Devpost
  description, the video narration, or the Methodology write-up.
