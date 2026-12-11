# Demo video script — C9 Draft Room (≤3:00, YouTube public)

Target: **2:45** of narration, leaving ~15s of headroom under the 3:00
limit. Pace ≈150 words/min → ~410 words of narration below. Record the
screen at 1080p, cursor visible, no background music under narration
(or very quiet). Speak the words in the "Say" lines; do the actions in
the "Show" lines. Every number on screen is synthetic sample data —
the video opens with that label on screen, so say it once at 0:00.

**GRID pending.** This is a rule-based briefing with Wilson small-sample honesty.

## 0:00–0:20 — Problem (20s)

**Show:** App open on §1. The SAMPLE DATA badge is visible. Cut to a
messy spreadsheet (any spreadsheet — even the aggregates CSV open in a
text editor) for 3 seconds, then back to the app.

**Say:** "Before a League series, a coach's prep lives in spreadsheets —
pick history in one tab, macro stats in another, Fearless tracking in
someone's head. And small samples lie: a champion that went two-and-oh
looks like a must-ban. C9 Draft Room turns that prep into one page.
Everything you'll see uses clearly-labelled sample data."

## 0:20–1:00 — Tendencies & bans (40s)

**Show:** Select opponent "Northgate". Scroll the tendency table; hover
the Wilson CI column. Click through to §3 ban recommendations.

**Say:** "Pick the opponent and you get their sample tendencies — pick
rate, win rate, and a 95% confidence interval using each champion’s pick count, so a
two-game fluke can't outrank a pick they've won twelve times. The top
three bans each cite their numbers: Sejuani, picked in seventy-one
percent of twenty-four sample games (17 picks / 24 games), with a heuristic impact of about two and a half points (verified: +2.6pp from `banImpactHeuristic`). And the
app tells you which roles they're weakest in — draft into the weak side,
don't mirror their strength."

## 1:00–1:40 — Fearless Draft (40s)

**Show:** §4. Click Game 1 tab, toggle "Their picks", mark Sejuani + Renekton; toggle "Our picks", mark Azir. Point at the series win heuristic moving to 53.2% (input n=24 sample games; no observed series-win denominator) and the per-game breakdown row (pool left, their best remaining pick). Switch to Game 2, mark 5 more. Point at the remaining-pool line and the thin-role warning; point at the save list.

**Say:** "Fearless is where series are lost. Mark Game 1's picks — theirs and ours separately — and the pool shrinks in front of you, with a warning before a role runs dry in Game 3. The series win heuristic moves only as their comfort pool is exhausted — Sejuani and Renekton gone puts us at about fifty-three percent (input: twenty-four sample games; a heuristic, not an observed series win rate) — and the save list shows their best picks that are still available, so you know what to deny or answer instead of discovering it too late."

## 1:40–2:20 — Briefing & GRID (40s)

**Show:** §5 briefing (structured view — headings + top-pick bars);
click Copy, then Download (.md), then Print / Save as PDF. Then §8 macro
timeline: scroll the 12-game chart, point at Northgate's first-Herald
streak and the 31.3-minute average. Then §6: click
"Load sample aggregates" and show the data-source badge change and the
tendency table updating. (Serve over HTTP for this shot:
`python3 -m http.server`.)

**Say:** "Everything collapses into a one-page anti-strat briefing —
ban order, objective plan, weak-role attack, Fearless save list — every
line citing its sample size. Copy it or download it for the prep
meeting. And it's not locked to sample data: this is the GRID pipeline.
Twelve match records aggregate into team stats, and the app imports
them locally. Nothing is uploaded, and raw GRID files never enter the
repo."

## 2:20–2:45 — JetBrains & close (25s)

**Show:** WebStorm with the project open (`.idea/` folder visible),
`app.js` open on the `antiStrat` function for 3 seconds. Back to the
app's §1, full page.

**Say:** "Built in WebStorm as a JetBrains IDE project — zero
dependencies. No network calls except the on-demand "Load sample aggregates" fetch (same-origin CSVs). Every recommendation is auditable in the code. C9 Draft Room: stop prepping in spreadsheets, and stop losing
Game 3 to a pool you already burned. Category 2, Cloud9 x JetBrains."

## Shot list (recording checklist)

- [ ] 0:00 label: SAMPLE DATA badge visible in frame 1
- [ ] Tendency table: CI column readable at 1080p (zoom to 125% if needed)
- [ ] Fearless: Game 1 + Game 2 picks marked, warning + save list visible; series win heuristic + per-game breakdown row visible (53.2% (input n=24 sample games; no observed series-win denominator) after Sejuani + Renekton)
- [ ] Macro timeline (§8): 12 game rows + summary line visible (avg 31.3 min, Herald streak ×3)
- [ ] Briefing download: the `.md` file lands in Downloads (show it)
- [ ] GRID load: badge changes to "SAMPLE GRID AGGREGATES", table updates
- [ ] WebStorm shot: project tree + `antiStrat` in the editor
- [ ] Total runtime ≤2:55 (check in editor before uploading)
- [ ] Upload as **Public** on YouTube; title: "C9 Draft Room — LoL Macro
      Scouting & Fearless Draft (Cloud9 x JetBrains Hackathon)"; description
      links the GitHub repo + demo link; paste the video URL into the
      Devpost submission.

## If a take goes wrong

- GRID load fails on `file://` — that is expected; record that shot
  served over HTTP only.
- If narration runs long, cut the 0:20 spreadsheet cutaway first, then
  trim the JetBrains close to 15s. Never cut the Fearless or briefing
  sections — they are the differentiation.
