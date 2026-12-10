# GRID aggregation pipeline — C9 Draft Room

Turns raw match records into the aggregate CSVs the browser app imports.
Zero dependencies (Node only). No network calls.

## What it does

```
raw match records (JSON / JSONL, one object per game)
        │  node grid/aggregate.js --input <file>
        ▼
grid/output/aggregates.csv   team,champion,picks,bans,wins,games
grid/output/macro.csv        team,games,firstHerald,firstDragon,firstBlood,avgGameMin
grid/output/opponents.json   same data as opponent objects (for debugging)
grid/output/timeline.json    per-game first-objective timeline (v0.4): label, teams, winner, firstHerald/Dragon/Blood, durationMin
        │  import in app/index.html §6 (file picker, local only)
        ▼
tendency table · ban recommendations · Fearless plan · anti-strat briefing
```

## Input schema (one object per game)

| Field | Type | Meaning |
|---|---|---|
| `seriesId` | string | Series identifier (e.g. `"S1"`) |
| `game` | number | Game number in the series (1–5) |
| `teamA`, `teamB` | string | Team names |
| `winner` | `"A"` / `"B"` / team name | Who won the game |
| `picksA`, `picksB` | string[] | Champions picked (usually 5 each) |
| `bansA`, `bansB` | string[] | Champions banned (bansA = bans made BY team A, counted as bans-against team B) |
| `firstHerald`, `firstDragon`, `firstBlood` | `"A"` / `"B"` / null | Which side took the objective first (null = unknown / not recorded) |
| `durationMin` | number | Game length in minutes (optional) |

Malformed records are skipped with a warning, never fatal — the CLI
reports `processed` vs `skipped` and lists every skipped record's reason.
Validation lives in `app/app.js → aggregateMatches()` and is covered by
`app/tests/test_logic.js` (bad winner, non-array, empty input).

## Run it

```bash
node grid/aggregate.js --input grid/sample-matches.json
# outputs to grid/output/aggregates.csv, macro.csv, opponents.json, timeline.json

node grid/aggregate.js --input <your-matches.jsonl> \
  --out-csv grid/output/aggregates.csv \
  --out-macro grid/output/macro.csv \
  --out-json grid/output/opponents.json \
  --out-timeline grid/output/timeline.json
```

The timeline is a per-game sequence (who took each first objective, in
game order) — the input carries no objective timestamps, so a
minute-by-minute timeline is not faked. The app embeds the sample
timeline in `app/data.js` (§8 chart); a per-game GRID import into the
app is not built yet, so real-GRID timelines currently live in
`grid/output/timeline.json` only.

## From the real GRID starter repo to this schema

Public starter repo (per Devpost): `cloud9esports/stl-hackathon-2026-grid-starter`.
Its exact file layout was not verified in this workspace (Park must clone
it after Devpost registration). The adaptation step is mechanical:

1. Clone the starter repo **outside** this repo (raw GRID files must never
   be committed — see root `.gitignore`: `*.jsonl`, `*.parquet`, `lol/`,
   `val/`, `series.csv` are all ignored).
2. For each LoL game, map the GRID record to one match object above:
   team names → `teamA`/`teamB`, pick lists → `picksA`/`picksB`,
   ban lists → `bansA`/`bansB`, winner → `winner`, first-objective
   events → `firstHerald`/`firstDragon`/`firstBlood`, duration → `durationMin`.
3. Run the CLI, then import the two CSVs in the app (§6 has two pickers:
   aggregates first, then macro). The app recomputes every tendency,
   ban, Fearless warning and briefing line from the imported data —
   nothing in the UI is hard-coded to the sample teams.

## Keeping the bundled copy in sync

The app also ships a copy of the sample aggregates at
`app/grid-output/` so a GitHub Pages deploy of `/app` alone still works.
After every re-aggregation, run:

```bash
node scripts/sync-grid-output.js   # copies grid/output/*.csv + timeline.json -> app/grid-output/
node app/tests/test_logic.js        # includes a check that the copies match
```

## Real GRID data — replacement procedure

Full step-by-step: `docs/GRID_REAL_DATA.md` (schema mapping from the
GRID starter repo, the swap procedure, and the verification checklist).
Short version: Park clones the starter repo, maps its LoL records to the
schema above, runs this CLI to a **separate** output folder, imports the
two CSVs in the app, and checks the tendency table / macro bars change.
Only then is the demo re-recorded. The synthetic files in `grid/output/`
and `app/grid-output/` stay labelled SAMPLE and are never presented as
real GRID data.

## Sample data

`grid/sample-matches.json` is **synthetic** (12 games, 3 fictional teams,
invented results, mirroring the `app/data.js` sample pools). It exists so
the pipeline can be demonstrated and tested end-to-end before real GRID
data is available. Its outputs live in `grid/output/` and are labelled
sample data. Replace them with real aggregates before submission; the
sample files must not be presented as real GRID data.
