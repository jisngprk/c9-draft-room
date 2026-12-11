# Devpost submission guide — C9 Draft Room (Category 2)

Deadline: **2027-01-13 (Wed) 04:00 KST** (2027-01-12 11:00 PT).
Do everything below before then. Nothing in this guide is done by the
agent — every step needs Park's account or Park's machine.

## 0. Order of operations (do it in this order)

| # | Step | Why this order |
|---|---|---|
| 1 | Devpost account + Join Hackathon | JetBrains codes take up to 5 business days to arrive by email — start the clock now |
| 2 | JetBrains trial codes → activate in WebStorm | Needed for the bonus-prize story (one real Junie/Air iteration) |
| 3 | GRID starter repo → aggregate → verify import | Real data replaces sample data; verify before recording the demo |
| 4 | GitHub repo + demo deploy | Demo link is required for submission |
| 5 | Record + upload demo video (≤3 min, public) | Script is ready: `docs/DEMO_SCRIPT.md` |
| 6 | Fill Devpost submission + submit | Draft can be saved early; submit button is Park-only |

## 1. Devpost registration

1. Go to https://cloud9.devpost.com/ → **Join Hackathon** (top right).
2. Create / log in to a free Devpost account.
3. Registration is open 2026-11-17 11:00 PT → 2027-01-12 11:00 PT.
4. After registering, the JetBrains codes arrive by email: **1× All
   Products Pack code + 1× AI Ultimate code** (while stocks last, up to
   5 business days). AI Ultimate activation requires an All Products
   Pack licence / trial / EAP — student licences do not work.
5. Optional but recommended: join the Cloud9 Discord via the link on
   the Devpost page (office hours / help channels). Invite validity was
   not verified — if the link is dead, skip it.

## 2. JetBrains trial codes

1. Activate the All Products Pack code in your JetBrains account, then
   AI Ultimate.
2. Open this project in **WebStorm** (`.idea/` is already in the repo).
3. Do **at least one real iteration with Junie or JetBrains Air** — e.g.
   the GRID-data integration step, or a UI polish pass. Record in
   `AI_SHOWCASE.md`: the prompt, what changed, what you reviewed/kept
   vs reverted. That file is the Bonus Prize entry (Best AI-Powered
   Workflow Story, $1,000) — it must describe something that actually
   happened, with before/after evidence.
4. Do not claim Junie/Air usage in the submission until step 3 is done.

## 3. GRID data (real data replaces sample data)

1. Clone the public starter repo **outside** this repo:
   `cloud9esports/stl-hackathon-2026-grid-starter`
   (raw GRID files must never be committed — `.gitignore` already
   excludes `*.jsonl`, `*.parquet`, `lol/`, `val/`, `series.csv`).
2. Map each LoL game to the match schema in `grid/README.md`
   (teams, picks, bans, winner, first-objective takers, duration).
3. Run `node grid/aggregate.js --input <your-matches.jsonl>` and check
   the printed per-team summary (games, first-Herald/Dragon rates).
4. Import the two output CSVs in the app (§6: aggregates, then macro)
   and confirm the tendency table and macro bars change.
5. The sample files in `grid/output/` and `app/data.js` stay in the repo
   as the labelled fallback — do not present them as real GRID data.

## 4. GitHub repo + demo deploy

1. Create a **public** GitHub repo named **`c9-draft-room`** on Park's
   account (`jisngprk`): https://github.com/jisngprk/c9-draft-room
   (repo name fixed 2026-12-11; local remote already points there —
   see `PHASE2.md` EVALUATION LOOP, "공개 repo 준비 상태").
2. Push this folder's contents (`git push -u origin main` — needs the
   repo created in step 1 + Park's auth; do not push before that):
   `app/`, `grid/`, `docs/`, `scripts/`, `README.md`,
   `RESEARCH.md`, `PHASE2.md`, `AI_SHOWCASE.md`, `LICENSE` (MIT),
   `.gitignore`, `.idea/`. Confirm `.idea/` is included (JetBrains
   tooling evidence, per the rules' encouragement).
3. Deploy the demo — GitHub Pages (simplest, free):
   - Repo → Settings → Pages → deploy from branch. Two artifact layouts to verify locally; live Pages verification is pending (no live URL exists):
     (a) deploy the **repo root** — the button first fetches
     `grid-output/*.csv` relative to `app/`, with `../grid/output/*.csv` as fallback; or (b) deploy folder
     **`/app`** — the button fetches the bundled copy at
     `app/grid-output/*.csv`, which `scripts/sync-grid-output.js`
     keeps byte-identical to `grid/output/` (run it after every
     re-aggregation; the test suite checks the two copies match).
     Do NOT deploy a hand-copied `app/` folder without `grid-output/`.
   - Verify the public URL loads and click "Load sample aggregates":
     the data-source badge must change to "SAMPLE GRID AGGREGATES" and
     the tendency table must update. If it 404s, the deploy is missing
     `app/grid-output/` (option b) or `grid/output/` (option a).
4. Put the demo URL + repo URL aside for the submission form.

## 5. Demo video (≤3 min, YouTube public)

1. Follow `docs/DEMO_SCRIPT.md` (2:45 narration, shot list included).
2. Record at 1080p; serve the app over HTTP for the GRID-load shot
   (`python3 -m http.server` in the repo root).
3. Upload as **Public** on YouTube. Title:
   "C9 Draft Room — LoL Macro Scouting & Fearless Draft (Cloud9 x JetBrains Hackathon)".
   Description: one-line pitch + repo link + demo link.
4. Check total runtime ≤2:55 before uploading.

## 6. Devpost submission

On https://cloud9.devpost.com/ → **Enter a Submission** (draft can be
saved any time before the deadline; nothing is final until Submit):

| Field | What to enter |
|---|---|
| Category | **Category 2 — Macro Scouting & Draft Management System (LoL)** |
| Project link / demo | GitHub Pages demo URL from step 4 |
| Code repository | Public GitHub repo URL (MIT LICENSE included) |
| Demo video | YouTube public URL (≤3 min) from step 5 |
| Description | 2–3 paragraphs: problem (spreadsheet prep + Fearless pool burn), what the app does (tendencies with Wilson CI → bans → Fearless save list → one-page briefing), GRID pipeline. Adapt from `README.md` + `docs/METHODOLOGY.md`. |
| JetBrains tools used | WebStorm (+ Junie/Air only if step 2.3 actually happened — name the iteration) |
| Methodology Write-up | Paste `docs/METHODOLOGY.md` (keep repo copy in sync) |
| Bonus (optional) | Link `AI_SHOWCASE.md` in the repo as the AI-Powered Workflow Story entry — only after step 2.3 |

Rules reminders: submission must be newly built or substantially updated
during the hackathon period; all materials in English (or with English
translation); third-party data rights respected (GRID licence — raw files
never committed); one project can win at most one category prize + the
bonus.

## 7. After submitting

- No changes after the deadline (2027-01-13 04:00 KST) except
  infringement/privacy fixes the organisers allow.
- Judging: 2027-01-28 08:00 – 2027-02-04 08:00 KST. Winners announced
  ~2027-02-09 05:00 KST.
- If you win: Devpost sends Required Forms — return within 10 business
  days. Non-US resident: W-8BEN may be required. GDC prize (if Category
  2 winner): 1 ticket + flight + hotel (max 5 nights, organiser's
  choice); visa is the winner's responsibility; declining GDC keeps the
  cash prize.
