# Cloud9 x JetBrains — Phase 2 progress (v0.2.0)

- **Date:** 2026-12-11 (KST). **Deadline:** 2027-01-13 (Wed) 04:00 KST — 33 days left.
- **Prize:** $25,000 total; Category 2 winner $6,000 + GDC trip + JetBrains/GRID prizes.
- **Project:** C9 Draft Room (Category 2, LoL Macro Scouting & Draft Management).
- **Status:** v0.4.0 complete (Loop 3: Fearless depth + per-game macro timeline). No accounts created, no submission made, no payment made.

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

## LOOP 2 (2026-12-11, v0.3.0 — product depth / UX)

Park instruction: every deliverable goes through ≥3 improvement loops;
each loop evaluates, tries a different idea/approach, and a changed idea
re-loops in that direction. Loop 1 = Phase 2 build + evaluation-loop
fixes above. This is Loop 2.

### Loop 1 evaluation — what improved, what stayed weakest

Loop 1 fixed the concrete defects (Pages `/app` fetch-404 trap, "zero
network calls" falsehood, "rule-engine agent" overstatement, +3pp → +2.6pp,
copy-button feedback, `errors` array, dead code, stale RESEARCH.md) and
prepared the Park-blocked items (GRID replacement procedure, Junie/Air
record template, repo push prep). What stayed weakest per the
independent evaluation (43/60, win likelihood 5/10):
- **Presentation 4/10, submission readiness 4/10** — no video, no public
  repo, no demo link. All still Park-blocked (see Park steps below).
- **Quality of the Idea 7/10 — "the essence is still tables + template"**:
  the briefing was a `<pre>` text blob; the app analysed one opponent at
  a time. This is the weakness Loop 2 attacks, since it is fixable
  without Park.
- **Technological Implementation 8/10** — capped by no real GRID data and
  shallow JetBrains evidence (`.idea` only). Both still Park-blocked.

### Loop 2 approach — different angle from Loop 1

Loop 1 was accuracy + deployment traps (Wilson CI, aggregation pipeline,
fetch fix). Loop 2 is **product depth / UX**: make the briefing a
document a coach can hand out, and make the app reason about a whole
tournament field instead of one series. Two features chosen:

1. **Multi-opponent series view (§7)** — `compareOpponents()`:
   per-opponent difficulty heuristic (avg top-3 comfort × 100, ranking
   only — Harbor City 64.9 > Northgate 60.4 > Meridian 56.4 on sample
   data), weakest role, macro lean, plus **shared bans** (champions in
   2+ opponents' top-3 ban lists; sample field has none — ban lists are
   disjoint — verified by test, and the feature is built for real GRID
   fields where overlap is the norm).
2. **Structured briefing + Print / Save as PDF (§5)** —
   `briefingSections()`: same numbers as `antiStrat()` rendered as a
   document (title, top-pick comfort bars, 5 numbered sections, footer)
   instead of a `<pre>` blob; print CSS shows only the briefing card
   (white bg / black text) so the browser's "Save as PDF" yields a
   one-page handout. Single-source rule: printed briefing and .md
   download are built from the same functions, so they cannot drift —
   pinned by test (section 1 cites Sejuani + 2.6pp in both).

Files: `app/app.js` (v0.3.0: `macroLean`, `opponentSummary`,
`compareOpponents`, `briefingSections`), `app/data.js`
("0.3.0-sample"), `app/index.html` (§5 structured div + `#printBrief`,
§7 series view), `app/styles.css` (`.briefing`, `.warn`, `@media print`),
`app/tests/test_logic.js`, `README.md`, `docs/METHODOLOGY.md`,
`docs/DEMO_SCRIPT.md` (one line: show the structured view / PDF),
`grid/aggregate.js` (header version only).

### Alternatives considered, not taken this loop

- **Fearless analysis depth** (per-game pick input UI, both-sides pool
  tracking, series win-rate heuristic display) — deferred to Loop 3; it
  is the next-biggest product-depth lever and deserves its own loop.
- **Per-game macro timeline chart** (first-objective timeline per game,
  not just rates) — deferred to Loop 3; needs per-game macro data the
  current aggregate CSVs do not carry, so it pairs with the Fearless
  work rather than standing alone.

### Verification (2026-12-11)

- `node app/tests/test_logic.js` → **87 assertions, all passing**
  (was 64; +23 new: series difficulty ranking 64.9/60.4/56.4, macro
  lean per opponent, shared-ban empty-on-sample + synthetic overlap,
  structured-briefing agreement with the .md briefing).
- `node --check` on `app.js`, `data.js`, `test_logic.js` → clean.
- HTTP smoke test (repo-root serve, 127.0.0.1:8124): `app/index.html`,
  `styles.css`, `app.js`, `data.js`, `app/grid-output/aggregates.csv`,
  `grid/output/aggregates.csv` all **HTTP 200**; ids `briefingHtml`,
  `printBrief`, `seriesView`, `sharedBans`, `briefingCard`,
  `seriesCard` all present in `index.html`.
- Version consistency: `0.3.0` in `app.js`, `data.js`, README,
  METHODOLOGY; no live "zero network calls" claim (only historical
  quotes in PHASE2/EVALUATION records of the fixed finding).
- Not verified: real-browser rendering/clicks/print dialog (no live
  browser in this environment — parent agent to verify in a real
  browser if needed); sample-data honesty kept everywhere (SAMPLE
  badge, `data.js` header, briefing footer note).

### Process note — Astra / Codex relay

Park instruction (2026-12-11): all dev/planning/docs/competition work
via Astra (GPT-6-Astra) xhigh; Codex CLI uses the fixed
`~/.codex/config.toml` as-is. Loop 2 logic (app.js/data.js/index.html/
tests) was written first; the remaining finish work (styles, docs,
verification, this section) was relayed to Codex CLI with that config
untouched (no `-m`/`-c` overrides). The Codex run stalled: ~17 minutes,
0% CPU, no output and no file edits, then killed — consistent with a
Codex CLI environment issue noted the same night on another task
("codex-code-mode-host" file-write failure). The remainder was finished
directly so Loop 2 would not block; config.toml was not changed. If
Codex CLI is retried for Loop 3, verify first that a trivial Codex run
can write a file in this environment.

### Park direct steps (unchanged — agent must NOT do)

1. Devpost account + Join Hackathon (JetBrains codes take ≤5 business days).
2. Activate JetBrains trial codes in WebStorm; do one real Junie/Air
   iteration; fill in the `AI_SHOWCASE.md` record template.
3. Clone GRID starter repo, map to `docs/GRID_REAL_DATA.md`, aggregate,
   verify import in the app (re-record demo numbers if they change).
4. Create GitHub repo `jisngprk/c9-draft-room` + provide push auth → push.
5. GitHub Pages deploy + verify the public URL + sample-aggregates button.
6. Record + upload demo video ≤3 min, public on YouTube
   (`docs/DEMO_SCRIPT.md` — now notes the structured briefing / PDF shot).
7. Devpost submission before 2027-01-13 04:00 KST.

### Next actions (agent) — Loop 3 direction

1. **Fearless depth:** per-game pick input UI (both teams' picks per
   game, not a single toggle list), both-sides pool tracking, series
   win-rate heuristic display. Re-loop: if the idea changes the
   simulator's model, rebuild the loop around the new model.
2. **Per-game macro timeline chart:** first-objective timeline per game
   (needs per-game macro data — extend the aggregate CSVs or a new
   per-game import, then chart it).
3. Swap sample data for real GRID aggregates once Park supplies them;
   re-run tests + re-verify briefing numbers (difficulty ranking and
   shared bans will change — update the demo script numbers).
4. Verify the demo video against `docs/DEMO_SCRIPT.md` once Park
   uploads it (runtime ≤2:55, public visibility).
5. Pre-submit checklist re-run: repo public, demo link live, video
   public, Methodology + JetBrains text match the repo.

## LOOP 3 (2026-12-11, v0.4.0 — Fearless depth + macro timeline)

Park instruction: every deliverable goes through ≥3 improvement loops;
each loop evaluates, tries a different idea/approach, and a changed idea
re-loops in that direction. Loop 2 = series view + structured printable
briefing (v0.3.0). This is Loop 3, built on Loop 2's handover items (1)
Fearless depth and (2) per-game macro timeline chart.

### Loop 2 evaluation — what improved, what stayed weakest

Loop 2 fixed the Loop 1 weakness a coach could feel in the product
("the essence is still tables + template", Quality of the Idea 7/10):
the briefing became a structured, printable document (same numbers as
the .md download, pinned by test) and the app started reasoning about
the whole field (difficulty Harbor 64.9 > Northgate 60.4 > Meridian
56.4, shared bans). What stayed weakest after Loop 2:
- **Presentation 4/10, submission readiness 4/10** — no video, no public
  repo, no demo link. All still Park-blocked (see Park steps below);
  Loop 3 cannot fix them.
- **Technological Implementation 8/10** — capped by no real GRID data
  and shallow JetBrains evidence (`.idea` only). Both still Park-blocked.
- **Product depth, next layer:** the Fearless simulator was still a
  single flat pick list per game (no side distinction, no sense of how
  the series was trending), and macro was rates only (71% first Herald)
  with no per-game story. That is what Loop 3 attacks.

### Loop 3 approach — different angle from Loop 2

Loop 2 was breadth (whole field) + document form (printable briefing).
Loop 3 is **depth inside one series**: what happened game by game, on
both sides of the draft, and what it means for the next game.

1. **Fearless depth (§4)** — `normalizeSeriesGames()` /
   `fearlessSeries()` / `seriesWinHeuristic()` in `app/app.js`:
   - A series game is now `{ours: [...], theirs: [...]}` — Our picks /
     Their picks toggle in the UI, different colours per side
     (teal ours, pink theirs), per-side counts in the pool line
     ("Used: 2 (ours 1 · theirs 1)"). Legacy flat `[[...]]` input still
     works everywhere (normalised; old tests unchanged).
   - **Series win heuristic:** 50% + 50 × (opponent top-3 comfort
     exhausted). Northgate sample: no picks 50%, Sejuani used 51.8%,
     Sejuani + Renekton 53.2%, top-5 comfort picks used 57.6%. Labelled
     "heuristic, not a model" in the UI, the .md briefing and the
     structured briefing (both built from the same function, so they
     cannot drift). Deliberate limit, stated in the UI and METHODOLOGY:
     it says nothing about our own picks' quality — there is no "our
     team" tendency table, so our side is tracked only as pool usage.
   - **Per-game breakdown table:** after each played game — pool left,
     thin roles, opponent's best remaining comfort pick, series win at
     that point.
2. **Per-game macro timeline (§8)** — `macroTimeline()` /
   `timelineSummary()` in `app/app.js`, CLI output in `grid/`:
   - One row per game (12 sample games, 3 series): first Herald /
     Dragon / Blood chips (who took each), winner, duration bar.
     Summary: wins Northgate 5 · Harbor 3 · Meridian 4, first Herald
     Northgate 6/12, first Dragon Harbor 6/12, avg 31.3 min, longest
     first-Herald streak Northgate ×3.
   - `node grid/aggregate.js` now also writes `grid/output/timeline.json`
     (synced to `app/grid-output/` by `scripts/sync-grid-output.js`);
     `app/data.js` embeds the sample timeline, verified by test to equal
     `macroTimeline(sample-matches.json)` exactly — no hand-typed numbers.

### Alternatives considered, not taken this loop

- **Minute-by-minute objective timeline** (objectives plotted on a
  clock axis) — rejected, not deferred: the data carries no objective
  timestamps, so it would require inventing times. The chart is a
  per-game sequence instead, and the UI + METHODOLOGY + grid README say
  so explicitly. If real GRID data ever supplies event timestamps, this
  becomes a real option.
- **"Our team" tendency table / our-side skill in the series win
  heuristic** — rejected: there is no our-team data source in the
  product (the app scouts opponents). Inventing our-side comfort numbers
  would be fake data. The heuristic therefore measures only opponent
  comfort exhaustion, and says so.
- **Per-game GRID import into the app** (timeline from real GRID matches
  inside the UI) — deferred, not built: the CLI already emits
  `timeline.json`, but the app's importers only take aggregates + macro
  CSVs. It is the natural Loop 4 / post-GRID item, and needs real GRID
  matches to be worth building (sample timeline already covers the demo).
- **Re-running Codex CLI for the finish work** — tried and abandoned
  (see Process note below).

### Verification (2026-12-11)

- `node app/tests/test_logic.js` → **135 assertions, all passing**
  (was 87; +48 new: side normalisation, ours/theirs counts, series win
  50 / 51.8 / 53.2 / 57.6 pinned, per-game breakdown rows, briefing
  agreement on 51.8% in both renderings, timeline 12 games + summary
  counts + streak ×3, embedded timeline == `macroTimeline()` output,
  `timeline.json` bundle sync).
- `node grid/aggregate.js --input grid/sample-matches.json` → 12
  processed / 0 skipped / 3 teams; aggregates/macro byte-identical to
  before (reproducibility re-confirmed); new `grid/output/timeline.json`
  (12 games) + `app/grid-output/timeline.json` synced.
- jsdom DOM smoke (this loop, `/tmp/c9-jsdom`, not committed): timeline
  renders 12 rows + correct summary line; Game 1 tab + Theirs Sejuani
  click → series win 51.8%, breakdown row appears, pool 29, briefing
  shows 51.8%; Ours Azir click → ours 1 · theirs 1, pool 28, win
  unchanged (Azir is not a top-3 comfort pick, so the heuristic
  correctly does not move); Reset → back to 50%.
- HTTP smoke test (repo-root serve, 127.0.0.1:8126): `app/index.html`,
  `styles.css`, `app.js`, `data.js`, `app/grid-output/aggregates.csv`,
  `macro.csv`, `timeline.json`, `grid/output/timeline.json` all
  **HTTP 200**; ids `timelineView`, `timelineSummary`, `seriesWin`,
  `seriesDetail`, `sideOurs`, `sideTheirs` all present in `index.html`.
- `node --check` on `app.js`, `data.js`, `grid/aggregate.js`,
  `scripts/sync-grid-output.js` → clean.
- Version consistency: `0.4.0` in `app.js`, `data.js`, README,
  METHODOLOGY, `grid/aggregate.js`; no live "zero network calls" claim.
- Sample-data honesty kept everywhere (SAMPLE badge, `data.js` header,
  timeline card note, briefing footer note).
- Not verified: real-browser rendering/clicks/print dialog (no live
  browser in this environment — parent agent to verify in a real
  browser if needed).

### Process note — Codex CLI (same failure as Loop 2)

Per the task instruction, Codex CLI was probed first with the fixed
`~/.codex/config.toml` untouched (Astra xhigh): a trivial
`codex exec` asked to write one line to `/tmp/c9-codex-probe.txt`.
It produced no output, wrote no file, and sat reading stdin until the
45s timeout killed it — the same stall class as Loop 2 (~17 min, 0% CPU,
no edits). **Loop 3 was therefore done directly, with no Codex relay.**
`config.toml` was not changed. If Codex CLI is retried later, it needs
an environment fix first (the failure is in the CLI/host, not the task);
do not re-probe it inside a build loop without a timeout.

### Park direct steps (unchanged — agent must NOT do)

1. Devpost account + Join Hackathon (JetBrains codes take ≤5 business days).
2. Activate JetBrains trial codes in WebStorm; do one real Junie/Air
   iteration; fill in the `AI_SHOWCASE.md` record template.
3. Clone GRID starter repo, map to `docs/GRID_REAL_DATA.md`, aggregate,
   verify import in the app (re-record demo numbers if they change).
4. Create GitHub repo `jisngprk/c9-draft-room` + provide push auth → push.
5. GitHub Pages deploy + verify the public URL + sample-aggregates button.
6. Record + upload demo video ≤3 min, public on YouTube
   (`docs/DEMO_SCRIPT.md` — now notes the Fearless both-sides shot at
   53.2% and the §8 timeline shot).
7. Devpost submission before 2027-01-13 04:00 KST.

### Next actions (agent) — Loop 4 direction (if Park says so)

1. Per-game GRID timeline import into the app (once real GRID matches
   exist): file picker for `timeline.json` / per-game CSV, §8 chart
   re-renders from imported games instead of the sample.
2. Swap sample data for real GRID aggregates once Park supplies them;
   re-run tests + re-verify briefing numbers (difficulty ranking,
   shared bans, series-win anchor values and timeline summary will all
   change — update the demo script numbers).
3. Verify the demo video against `docs/DEMO_SCRIPT.md` once Park
   uploads it (runtime ≤2:55, public visibility).
4. Pre-submit checklist re-run: repo public, demo link live, video
   public, Methodology + JetBrains text match the repo.
