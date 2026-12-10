# Cloud9 x JetBrains — Phase 2 progress (v0.2.0)

- **Date:** 2026-12-11 (KST). **Deadline:** 2027-01-13 (Wed) 04:00 KST — 33 days left.
- **Prize:** $25,000 total; Category 2 winner $6,000 + GDC trip + JetBrains/GRID prizes.
- **Project:** C9 Draft Room (Category 2, LoL Macro Scouting & Draft Management).
- **Status:** v0.2.0 complete. No accounts created, no submission made, no payment made.

## What changed in v0.2 (vs v0.1.0)

### 1. GRID aggregation — implemented
- `grid/aggregate.js` (Node CLI, zero deps): raw match records
  (JSON array or JSONL) → `aggregates.csv` + `macro.csv` + `opponents.json`.
- `app.js → aggregateMatches()` / `aggregateMatchesToCsv()`: per-team
  pick/ban/win counts plus **macro rates computed from the matches**
  (first Herald/Dragon/Blood, avg game length) — v0.1 used placeholder 50%.
  Malformed records are skipped with warnings, never fatal.
- Verified end to end on `grid/sample-matches.json` (12 synthetic games):
  3 teams × 8 games, 0 skipped. Northgate first Herald 75% / first Dragon
  38% / avg 30.5 min; Harbor City 25% / 75% / 31.6 min; Meridian 50% / 38% /
  31.6 min — consistent with the v0.1 sample tendencies.
- `grid/README.md`: input schema + how to map the real GRID starter repo
  (`cloud9esports/stl-hackathon-2026-grid-starter`) to it. Raw GRID files
  stay out of the repo (`.gitignore` already covers them).
- CSV import hardened: quoted fields, duplicate team+champion rows merged,
  invalid rows skipped with an error list (wins>picks, picks>games,
  negatives). New: macro CSV import + `mergeMacro()`.

### 2. Draft-analysis accuracy — improved
- **Wilson 95% CI** on every win rate (`wilsonLowerBound/UpperBound`).
  A 2–0 pick (lower bound ≈0.34) can no longer outrank a 12–5 pick (≈0.44).
- **Comfort v2:** pickRate×0.5 + Wilson-lower×0.35 + (1−banRate)×0.15.
  v1 kept on each row as `comfortV1` for auditability.
- Sample-confidence labels (solid ≥15 / medium ≥8 / low) + low-sample
  warnings on rows and in the briefing.
- **Draft gaps:** opponent's weakest role by average comfort
  (`draftGaps()`), surfaced in §3 and in the briefing's new section.
- **Ban recommendations:** already-frequently-banned picks flagged as
  low-value ("opponents expect this ban"); every ban reason now cites
  the Wilson CI.
- **Briefing v2** (`antiStrat`): cites Wilson CI + sample size, adds
  weak-role attack and Fearless save-list sections.

### 3. Product completeness — v0.2 UI
- **Fearless simulator is now per-game:** Game 1–5 tabs, picks stored per
  game, thin-role (≤2 left) warnings, and a **save/deny list** (opponent's
  best still-available picks per role for Games 3–5).
- **Macro timeline bars:** first Herald / Dragon / Blood as visual bars.
- Tendency table gains Win-rate 95% CI + Sample columns.
- §6 has two importers (aggregates + macro) plus "Load sample aggregates"
  (needs HTTP serving) and "Reset to sample data"; data-source badge shows
  SAMPLE vs GRID LOADED state.
- 60-second coach flow checklist in §1; footer shows version + test hint.
- Mobile CSS (small-screen table/bar tweaks).

### 4. Submission pack — written
- `README.md` rewritten for v0.2: run instructions, GRID pipeline,
  differentiation table vs the 2 known Cat 2 entries, judging-criteria
  mapping (5 criteria + bonus → evidence in repo).
- `docs/METHODOLOGY.md`: methods (comfort v2 formula, Wilson rationale,
  ban heuristic, Fearless state, GRID aggregation), data honesty, limits.
- `docs/DEMO_SCRIPT.md`: ≤3:00 script, 2:45 narration (~410 words),
  timestamped shots, recording checklist, cut priorities.
- `docs/SUBMISSION_GUIDE.md`: ordered steps — Devpost registration,
  JetBrains trial codes, GRID aggregation, GitHub + GitHub Pages deploy,
  YouTube upload, Devpost form fields, post-submit notes.
- `AI_SHOWCASE.md` updated with the v0.2 iteration — still a **draft**;
  submittable only after Park records one real Junie/Air iteration.

## Verification (2026-12-11)
- `node app/tests/test_logic.js` → **59 assertions, all passing**
  (v0.1's 12 unchanged + 47 new: Wilson ordering, confidence labels,
  draft gaps, Fearless plan, CSV robustness, macro merge, full
  aggregation pipeline incl. CSV round trip).
- HTTP smoke test: `app/index.html`, `app/app.js`,
  `grid/output/aggregates.csv` all HTTP 200; every `getElementById`
  target verified present in the HTML.
- No regressions: v0.1 assertions (Sejuani top comfort/ban, pool 30→25,
  Herald briefing, CSV parse/reject) still pass.

## Park direct steps (agent must NOT do)
1. Devpost account + Join Hackathon — start now, JetBrains codes take
   ≤5 business days by email.
2. Activate JetBrains trial codes (All Products Pack + AI Ultimate) in
   WebStorm; do one real Junie/Air iteration; record it in AI_SHOWCASE.md.
3. Clone GRID starter repo, map LoL games to `grid/README.md` schema,
   run `node grid/aggregate.js`, verify import in the app.
4. Public GitHub repo + push (incl. `.idea/`, MIT LICENSE); deploy demo
   (GitHub Pages) and confirm the public URL works.
5. Record + upload demo video ≤3 min, public on YouTube
   (script: `docs/DEMO_SCRIPT.md`).
6. Devpost submission before 2027-01-13 04:00 KST (guide:
   `docs/SUBMISSION_GUIDE.md`).

## Next actions (agent, when Park says so / after Park steps land)
1. Swap sample data for real GRID aggregates once Park supplies them;
   re-run tests + re-verify the briefing numbers.
2. Record/verify the demo video against `docs/DEMO_SCRIPT.md` once Park
   uploads it (check runtime ≤2:55, public visibility).
3. Pre-submit checklist re-run: repo public, demo link live, video
   public, Methodology + JetBrains text match the repo.
4. Optional polish if time allows: multi-opponent series view, export
   briefing as PDF, macro timeline chart per game.

## Files changed/added in Phase 2
- Modified: `app/app.js`, `app/data.js` (version 0.2.0-sample),
  `app/index.html`, `app/styles.css`, `app/tests/test_logic.js`,
  `README.md`, `AI_SHOWCASE.md`.
- Added: `grid/aggregate.js`, `grid/sample-matches.json`, `grid/README.md`,
  `grid/output/{aggregates.csv,macro.csv,opponents.json}` (synthetic demo
  outputs), `docs/{METHODOLOGY,DEMO_SCRIPT,SUBMISSION_GUIDE}.md`,
  `PHASE2.md` (this file).

## EVALUATION LOOP (2026-12-11, independent evaluation 01:45–01:56 KST)

Evaluation reports: `~/workspace/hackathons/EVALUATION-2026-12-11.md`
(Cloud9: 43/60, win likelihood 5/10) and `EVALUATION.md` in this folder
(local only — git-ignored, not part of the submission). Snapshot caveat:
the evaluation ran in parallel with Phase 2 work, so some items below
were checked against the current code first; nothing listed as "fixed"
was assumed fixed — each was verified by a test or a live HTTP check.

### Defect-by-defect status

| # | Evaluation finding | Status | Verification |
|---|---|---|---|
| 1 | All-synthetic data; real GRID integration = 0 | **Prepared, not done** (needs Park) | New `docs/GRID_REAL_DATA.md`: starter-repo→match-schema mapping table (fields flagged unverified until Park clones the starter repo), 6-step replacement procedure, verification checklist, honest-labelling rules. No real data invented. `grid/README.md` points to it. Sample labelling kept everywhere (UI badge, `app/data.js`, `grid/sample-matches.json`). |
| 2 | GitHub Pages trap: `/app`-only deploy → "Load sample aggregates" fetch 404 on `../grid/output/` | **Fixed + verified** | Sample aggregates now bundled at `app/grid-output/` (byte-identical copies, synced by `node scripts/sync-grid-output.js`); button tries `grid-output/*.csv` first, falls back to `../grid/output/*.csv`. `docs/SUBMISSION_GUIDE.md` §4 rewritten (repo-root deploy or `/app` deploy, both verified). Verified live: repo-root serve — all 6 paths HTTP 200, bundled==root content; `/app`-only serve — `index.html` + `grid-output/*.csv` HTTP 200. Test suite checks the two copies match (2 assertions). |
| 3 | "zero network calls" false in 3 places (README, app footer, demo script) | **Fixed** | Reworded in `README.md`, `app/index.html` footer, `docs/DEMO_SCRIPT.md`, `docs/METHODOLOGY.md`, `app/app.js` header: "No network calls except the on-demand 'Load sample aggregates' fetch (same-origin CSVs); file imports are parsed locally and never uploaded." The CLI (`grid/`) genuinely makes no network calls — that claim kept, scoped to the CLI. Grep for "zero network" now returns nothing. |
| 3b | "rule-engine agent" overstated (evaluation §5, finding 2) | **Fixed** | Renamed to "briefing generator" in `app/index.html` §5 heading, `README.md` (differentiation table + judging-criteria row), `AI_SHOWCASE.md`, `RESEARCH.md` §5. The code-level "rule engine" wording stays — it is accurate there. |
| 3c | Demo script "+3 points" — actual value +2.6pp | **Fixed + verified** | `docs/DEMO_SCRIPT.md` now says "about two and a half points (verified: +2.6pp)". Verified by direct computation: Sejuani `banImpactHeuristic` = 2.6. New test assertion pins it (`eq(..., 2.6)`). |
| 3d | `RESEARCH.md` stale at v0.1.0 / 12 assertions | **Fixed** | Header + §6 table updated to v0.2.0, 64 assertions, `docs/GRID_REAL_DATA.md` + `scripts/` listed. |
| 4 | JetBrains gate evidence = one `.idea` file only | **Prepared, not done** (needs Park) | `AI_SHOWCASE.md` now has a "How to record a real Junie/Air iteration" procedure + a blank iteration-record template (date/tool, verbatim prompt, what changed, before/after, kept vs reverted, why it mattered). Template is deliberately empty — nothing is claimed until Park actually runs one iteration in WebStorm after the trial codes arrive. |
| 5 | Submission readiness: no public repo, demo link, or video | **Repo prepared; link/video pending Park** | See "공개 repo 준비 상태" below. Demo script final-checked (numbers re-verified, §3c fix); video recording + YouTube upload remain Park steps. |
| 6 | Low: copy button has no feedback / no fallback | **Fixed** | `app/index.html`: copy now shows "Copied — paste it into your prep doc." on success, falls back to selecting the briefing text for manual copy when the Clipboard API is unavailable (e.g. `file://`), and points to Download (.md) on failure. |
| 7 | Low: `parseGridCsv` failure result has no `errors` array | **Fixed** | All failure returns in `parseGridCsv` / `parseGridMacroCsv` now include `errors: [...]`. New test assertion pins it. |
| 8 | Low: dead code in `banRecommendations` (`.slice(0,n+2)` + no-op `.filter` + `.slice(0,n)`) | **Fixed** | Simplified to a single `.slice(0, n)`. New test assertion pins exactly 3 recommendations. |

### Verification after the loop (2026-12-11)

- `node app/tests/test_logic.js` → **64 assertions, all passing**
  (was 59; +5 new: Sejuani ban impact = 2.6, failed-parse `errors`
  array, exact ban count, bundled-copy sync ×2).
- `node grid/aggregate.js --input grid/sample-matches.json` →
  12 processed / 0 skipped / 3 teams; outputs byte-identical to the
  committed `grid/output/` files (reproducibility re-confirmed).
- Deployment scenarios (see table row #2): repo-root serve all 200;
  `/app`-only serve bundled CSVs 200. One false start during testing:
  the first root-serve check ran from the wrong directory and returned
  404s — re-run with an explicit `--directory` gave the correct 200s.
  (Live-browser check of copy/download/reset clicks is still not
  possible from this VM — parent agent to verify in a real browser if
  needed.)

### 공개 repo 준비 상태 (2026-12-11, Park 지시 01:59 KST 반영)

- **Repo name (fixed): `c9-draft-room`** — kebab-case, matches the name
  already suggested in `docs/SUBMISSION_GUIDE.md` §4.
- **Account: `jisngprk`** (confirmed by Park 2026-12-11).
- **Remote set (no push yet):** `https://github.com/jisngprk/c9-draft-room`
  (`git remote -v` verified: fetch + push both point there).
- **Local git ready:** `git init -b main`, local identity set to
  Jisung Park <jisng.prk@gmail.com>, initial commit
  "C9 Draft Room v0.2.0 + evaluation-loop fixes (push prep; remote jisngprk/c9-draft-room)"
  with README, RESEARCH.md, PHASE2.md, AI_SHOWCASE.md, LICENSE (MIT),
  .gitignore, `app/`, `grid/`, `docs/`, `scripts/`, `.idea/misc.xml`.
- **Pre-push secret check — clean (2026-12-11):** grep for API-key /
  token / `ghp_` / `AKIA` / private-key / `.env` patterns across the
  repo returned nothing; no `.env`, `.pem`, `.key`, credentials, or
  secret files exist. `.gitignore` now also excludes `.env*`, `*.pem`,
  `*.key`, `id_rsa*`, `*credentials*`, `*secret*`, plus raw GRID data
  (`*.jsonl`, `*.parquet`, `lol/`, `val/`, `series.csv`) and the
  internal `EVALUATION.md` (local only — never pushed).
- **NOT done — Park steps before any push:**
  1. Create the repo `jisngprk/c9-draft-room` on GitHub (public).
  2. Provide push auth — one of: (a) a GitHub Personal Access Token
     (classic or fine-grained, `repo` scope) to use as the HTTPS
     password, or (b) `gh auth login` on Park's machine, or (c) an SSH
     key added to the GitHub account with the remote switched to
     `git@github.com:jisngprk/c9-draft-room.git`. Token/SSH handling
     is Park-only — no token has been requested, received, or stored.
  3. Then run: `git push -u origin main` (from this folder) and
     confirm the repo page shows the files + MIT LICENSE.
- **After push:** enable GitHub Pages (repo root or `/app` — both
  verified, see row #2), click "Load sample aggregates" on the public
  URL, and paste the demo URL into the Devpost form.

### Park 직접 단계 (unchanged — agent must NOT do)

1. Devpost account + Join Hackathon (JetBrains codes take ≤5 business days).
2. Activate JetBrains trial codes in WebStorm; do one real Junie/Air
   iteration; fill in the `AI_SHOWCASE.md` record template.
3. Clone GRID starter repo, map to `docs/GRID_REAL_DATA.md`, aggregate,
   verify import in the app (re-record demo numbers if they change).
4. Create GitHub repo `jisngprk/c9-draft-room` + provide push auth → push.
5. GitHub Pages deploy + verify the public URL + sample-aggregates button.
6. Record + upload demo video ≤3 min, public on YouTube
   (`docs/DEMO_SCRIPT.md` — numbers re-verified for sample data).
7. Devpost submission before 2027-01-13 04:00 KST.

### Next actions (agent)

1. Push (`git push -u origin main`) the moment Park confirms repo
   creation + auth — then verify the public repo page.
2. Swap sample data for real GRID aggregates once Park supplies them
   (`docs/GRID_REAL_DATA.md` §3–§5); re-run tests + re-verify briefing
   numbers; update the demo script numbers if they change.
3. Verify the demo video against `docs/DEMO_SCRIPT.md` once Park
   uploads it (runtime ≤2:55, public visibility).
4. Pre-submit checklist re-run: repo public, demo link live (button
   clicked on the public URL), video public, Methodology + JetBrains
   text match the repo.
