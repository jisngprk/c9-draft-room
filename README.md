# C9 Draft Room — Cloud9 x JetBrains: Sky's The Limit 2026 (Category 2)

LoL macro scouting & Fearless Draft management for Cloud9 coaches.
**Version 0.2.0** — GRID aggregation pipeline, Wilson-confidence accuracy,
per-game Fearless simulator, macro timeline.

Vanilla JS, zero dependencies. No network calls except the on-demand "Load sample aggregates" button, which fetches two same-origin CSVs; file imports are parsed locally and never uploaded.

## Run it

```bash
# Option A — open directly (all features except "Load sample aggregates" work)
open app/index.html

# Option B — serve over HTTP (enables the in-app sample-aggregates demo)
python3 -m http.server 8000
# then open http://localhost:8000/app/
```

No build step, no install, no API keys.

## What it does

1. **Opponent tendencies** — pick/ban/win rates with sample size (n games),
   sorted by a transparent comfort score (v2). Every win rate carries a
   **Wilson 95% confidence interval**, so a 2–0 pick (100% raw, wide CI)
   can no longer outrank a high-volume pick. Low-sample rows are flagged.
2. **Ban recommendations** — top-3 bans, each citing pick rate, win rate,
   Wilson CI and comfort score, plus a labelled heuristic ban-impact
   estimate (not a model). Bans the opponent already expects are flagged
   as low-value.
3. **Draft gaps** — the opponent's weakest role by average comfort, so the
   coach drafts *into* the weak side instead of mirroring their strength.
4. **Fearless Draft simulator** — per-game tabs (Games 1–5). Mark picks per
   game; the pool shrinks across the series, thin roles (≤2 left) are
   flagged, and the **save list** shows the opponent's best still-available
   picks to deny or answer in Games 3–5.
5. **Anti-strat briefing** — a deterministic rule engine turns tendencies +
   macro into a 1-page "how to beat X" plan: ban order, objective plan,
   weak-role attack, Fearless save list — every claim citing its sample
   size and CI. Copy or download as Markdown.
6. **Macro timeline** — first Herald / first Dragon / first Blood rates as
   bars, with average game length. Rates are *computed from match records*
   when GRID data is aggregated (v0.1 used placeholder 50% values).
7. **GRID import (local only)** — drop an aggregates CSV
   (`team,champion,picks,bans,wins,games`) and an optional macro CSV
   (`team,games,firstHerald,firstDragon,firstBlood,avgGameMin`). Parsed in
   the browser, never uploaded. See `grid/README.md` for the aggregation
   pipeline (`node grid/aggregate.js`).

## Deploy (GitHub Pages — the fetch trap, fixed)

The "Load sample aggregates" button fetches CSVs. A `/app`-only Pages
deploy used to 404 on `../grid/output/`; the sample aggregates are now
also bundled at `app/grid-output/` (synced from `grid/output/` by
`node scripts/sync-grid-output.js`, verified by the test suite), and the
button tries the bundled copy first, then the repo-root path. Either a
repo-root deploy or an `/app` deploy works — verify the button on the
public URL before submitting (see `docs/SUBMISSION_GUIDE.md` §4).

## GRID pipeline

```bash
node grid/aggregate.js --input grid/sample-matches.json
# → grid/output/aggregates.csv, macro.csv, opponents.json
# 12 synthetic games → 3 teams, 8 games each, macro rates computed
```

With real GRID data (after Devpost registration — Park step): clone the
public starter repo `cloud9esports/stl-hackathon-2026-grid-starter`,
map each game to the match schema in `grid/README.md`, run the CLI, and
import the two CSVs in the app. Raw GRID files must never be committed
(see `.gitignore`).

## Data honesty

All built-in data is **synthetic sample data** (fictional opponents,
invented numbers), labelled SAMPLE in the UI, in `app/data.js`, and in
`grid/sample-matches.json`. It is NOT real GRID data and NOT real team
statistics. The sample aggregates in `grid/output/` come from 12
synthetic games and exist only to prove the pipeline end to end.

## Why this beats a tendency table (differentiation)

Two Category 2 entries were already public at research time
(`fearless-scout`, `draftledger`) — both present tendency/GRID tables
(their GRID match counts are claims in their own READMEs, not verified
here). A third table is not a product. C9 Draft Room's edge:

| Edge | Where it lives |
|---|---|
| **Anti-strat briefing generator** — numbers → one-page plan with macro, weak-role and Fearless sections, every claim cited | `app.js → antiStrat`, app §5 |
| **Accuracy with small samples** — Wilson CI + comfort v2; 2–0 picks can't dominate | `app.js → wilsonLowerBound`, `tendencies` |
| **Fearless as a series, not a toggle** — per-game picks, thin-role warnings, save/deny list | app §4, `fearlessPlan` |
| **GRID drop-in** — raw matches → aggregates → import, one CLI, round-trip tested | `grid/aggregate.js` |
| **Coach flow in 60 seconds** — the UI teaches its own workflow | app §1 |

## How it maps to the judging criteria

Official criteria (rules §6) are five equally-weighted items plus a
pass/fail gate. This repo's evidence for each:

| Criterion | Evidence in this repo |
|---|---|
| **Technological Implementation** | GRID aggregation CLI + Wilson-CI engine + Fearless series state, all dependency-free and test-covered (59 assertions). JetBrains IDE project layout (`.idea/` committed). |
| **Design** | Single-page coach flow: opponent → tendencies → bans → Fearless → briefing → import. Macro bars, CI column, per-game tabs, 60-second checklist. Mobile CSS included. |
| **Potential Impact** | Solves the exact Category 2 pain in the brief: spreadsheet chaos before a series, Fearless Game 3/5 pool exhaustion. Briefing is copy/download-ready for a real prep meeting. |
| **Quality of the Idea** | Briefing generator + Fearless save list + small-sample honesty, vs. the tendency tables already public in this category. |
| **Presentation** | Demo video script in `docs/DEMO_SCRIPT.md` (≤3 min, end-to-end flow). Methodology in `docs/METHODOLOGY.md`. |
| **Bonus: AI-Powered Workflow Story** | `AI_SHOWCASE.md` — draft only. It becomes submittable after Park activates the JetBrains trial codes and records one real Junie/Air iteration. Do not submit it as-is. |

## JetBrains tooling

- Project layout is a JetBrains IDE project: `.idea/` is committed as
  tooling evidence, per the rules' encouragement.
- Intended tools: WebStorm (this web app), JetBrains Air / Junie for the
  agent-assisted build loop — **to be confirmed/documented by Park after
  registration**, when the free trial codes arrive (see `AI_SHOWCASE.md`).
  Do not claim Junie/Air usage until it actually happens.

## Tests

```bash
node app/tests/test_logic.js
# All C9 Draft Room logic tests passed (59 assertions).  [v0.2.0]
```

Covers: v0.1 behaviour (no regressions), Wilson CI ordering, sample
confidence, draft gaps, Fearless plan, CSV robustness (quoted fields,
duplicate merge, invalid-row skipping), macro CSV merge, and the full
`aggregateMatches` pipeline including a CSV round trip.

## Submission checklist (Park must do — see RESEARCH.md §7, docs/SUBMISSION_GUIDE.md)

- [ ] Devpost account + Join Hackathon on cloud9.devpost.com
- [ ] Claim JetBrains trial codes (arrive by email ≤5 business days)
- [ ] Clone GRID starter repo, aggregate LoL data (`grid/aggregate.js`), verify import
- [ ] Public GitHub repo + MIT LICENSE + demo link (GitHub Pages)
- [ ] Demo video ≤3 min, public on YouTube (script: `docs/DEMO_SCRIPT.md`)
- [ ] Methodology write-up + JetBrains tooling explanation (`docs/METHODOLOGY.md`)
- [ ] Bonus: `AI_SHOWCASE.md` link (Best AI-Powered Workflow Story, $1,000) — only after a real Junie/Air iteration
- [ ] Submit on Devpost before **2027-01-13 04:00 KST** (Category 2)

## Files

- `app/` — the product (`index.html`, `styles.css`, `data.js`, `app.js`, `tests/`)
- `grid/` — aggregation CLI + sample matches + `output/` (sample aggregates)
- `docs/` — `METHODOLOGY.md`, `DEMO_SCRIPT.md`, `SUBMISSION_GUIDE.md`
- `RESEARCH.md` — rules, prizes, eligibility, competitors, Park steps
- `PHASE2.md` — what changed in v0.2.0
- `AI_SHOWCASE.md` — bonus-prize draft (not submittable yet)
- `LICENSE` (MIT), `.gitignore` (raw GRID data excluded)
