# AI-Powered Workflow Story (draft — Bonus Prize)

> DRAFT. This file becomes the Bonus Prize submission only after the
> JetBrains steps below have actually happened. Do not submit it as-is
> with claims that are not yet true.

## The workflow (as built, 2026-12-11)
- **Agent-built MVP:** the first working version (tendency engine, Fearless
  simulator, anti-strat rule engine, GRID CSV import, 12 Node tests) was
  built by an AI coding agent in a single session from the official Devpost
  rules + submission specifics, with every fact checked against the source
  pages before it entered the repo. The agent's job was the mechanical
  build; the human decisions were category choice (Category 2, see
  RESEARCH.md §5) and the differentiation call (briefing generator, not
  another tendency table).
- **v0.2 agent iteration (same day):** GRID aggregation pipeline
  (`grid/aggregate.js`, raw matches → aggregates + macro CSVs), Wilson
  95% CI + comfort v2 (small-sample accuracy), per-game Fearless
  simulator with save/deny list, macro timeline bars, and the submission
  pack (`docs/METHODOLOGY.md`, `docs/DEMO_SCRIPT.md`,
  `docs/SUBMISSION_GUIDE.md`). Tests grew 12 → 59 assertions, all
  passing; the pipeline was verified end to end on 12 synthetic games.
- **Transparent rules instead of a black-box model:** the "AI" in the
  product is a deterministic rule engine (`app.js` → `antiStrat`,
  `banImpactHeuristic`). Every recommendation cites its sample size and
  the formula is in the code, so a coach can audit it — deliberately
  chosen over an LLM call that would invent stats.
- **Test-first loop:** logic lives in dependency-free Node-testable
  modules (`data.js` / `app.js`); `node tests/test_logic.js` guards the
  tendency sort, Fearless pool shrinkage, and CSV parsing.

## JetBrains tools — TO BE COMPLETED AFTER REGISTRATION
- [ ] Open the project in **WebStorm** (`.idea/` already committed).
- [ ] Activate the free All Products Pack + AI Ultimate trial codes
      (emailed ≤5 business days after Devpost registration).
- [ ] Use **JetBrains Air / Junie** for at least one real iteration
      (e.g. the GRID-data integration step) and record here what it did:
      what prompt, what changed, what was reviewed/kept vs reverted.
- [ ] Update this file with concrete before/after evidence, then link it
      from the Devpost submission as the Bonus Prize entry.

## How to record a real Junie/Air iteration (procedure for Park)

Do the iteration in WebStorm, then fill in the record below — one block
per iteration. Do not fill it in advance, do not copy example text as
if it happened, and do not claim Junie/Air usage until the iteration
actually ran. Suggested first iteration: the GRID-data integration
(`docs/GRID_REAL_DATA.md` §3) or a UI polish pass on the briefing
section. Keep the evidence small and checkable: a prompt, the files
changed, and one before/after pair.

### Iteration record (template — fill in after it happens)

- **Date / tool:** _e.g. 2026-12-__ — Junie in WebStorm 2025.x / JetBrains Air_
- **Goal:** _one line — what you asked it to do_
- **Prompt (verbatim or near-verbatim):** _paste the prompt_
- **What changed:** _files changed + what the change does (e.g.
  `app/index.html` — copy button now shows a success message)_
- **Before / after:** _one concrete pair, e.g. before: clicking Copy gave
  no feedback; after: "Copied — paste it into your prep doc." appears;
  test: `node app/tests/test_logic.js` still passes_
- **Reviewed / kept vs reverted:** _what you kept, what you asked it to
  redo or reverted, and why (one line each is enough)_
- **Why it mattered:** _one line — what a human alone would have missed
  or what it saved_

### Iteration record 1 (not yet done)

_Not yet recorded — fill in the template above after the first real
Junie/Air iteration._
