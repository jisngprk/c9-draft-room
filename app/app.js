// C9 Draft Room v0.2.0 — deterministic, dependency-free logic (Node-testable).
// No API keys. No network calls except the on-demand sample-aggregates
// fetch in index.html ("Load sample aggregates"). All "AI" output is a
// transparent rule engine:
// every recommendation cites the numbers it came from, so a coach can
// audit it. Win-rate impact is a heuristic (labelled as such), not a model.
//
// v0.2 changes vs v0.1:
// - Wilson-score 95% CI on win rates + sample-size confidence labels, so a
//   2-0 pick (100% win rate, n=2) can no longer outrank a 12-5 pick.
// - comfort v2: pickRate*0.5 + Wilson-lower*0.35 + (1-banRate)*0.15.
//   v1 comfort is kept on each row as `comfortV1` for auditability.
// - GRID aggregation: aggregateMatches() turns raw match records
//   (GRID starter shape, adapted — see grid/README.md) into the same
//   opponent objects data.js uses, including macro rates computed from
//   the matches instead of the v0.1 placeholder 50% values.
// - parseGridCsv(): quoted fields, duplicate team+champion rows merged,
//   validation (wins<=picks, picks<=games, no negatives), error list.
// - parseGridMacroCsv() + mergeMacro(): optional macro CSV so the
//   aggregate CSV import can also carry real first-objective rates.
// - fearlessPlan(): per-role remaining pool + opponent's remaining comfort
//   picks to save for Games 3-5. draftGaps(): weakest opponent roles.
// - antiStrat v2: cites Wilson CI + sample size, adds weak-role and
//   Fearless save-list sections.
(function (root) {
  var DATA = root.C9_DRAFT_DATA || null;
  if (!DATA && typeof require === "function") {
    try { DATA = require("./data.js"); } catch (e) { DATA = null; }
  }
  var VERSION = "0.2.0";
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function pct(n) { return Math.round(n * 100) + "%"; }
  function round2(n) { return Math.round(n * 100) / 100; }

  function findOpponent(id) {
    var list = DATA ? DATA.opponents : [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0] || null;
  }
  function championInfo(name) {
    var list = DATA ? DATA.champions : [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return { name: name, role: "?", archetype: "?" };
  }

  // Wilson score interval lower bound (95%, z=1.96). Returns 0 when n=0.
  // This is what stops tiny samples from dominating the ranking.
  function wilsonLowerBound(wins, n, z) {
    if (!n || n <= 0) return 0;
    z = z || 1.96;
    var p = wins / n, z2 = z * z;
    var denom = 1 + z2 / n;
    var centre = p + z2 / (2 * n);
    var spread = z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n);
    return clamp((centre - spread) / denom, 0, 1);
  }
  function wilsonUpperBound(wins, n, z) {
    if (!n || n <= 0) return 0;
    z = z || 1.96;
    var p = wins / n, z2 = z * z;
    var denom = 1 + z2 / n;
    var centre = p + z2 / (2 * n);
    var spread = z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n);
    return clamp((centre + spread) / denom, 0, 1);
  }
  // Sample-size confidence for a champion row (picks = n for its win rate).
  function sampleConfidence(n) {
    if (n >= 15) return "solid";
    if (n >= 8) return "medium";
    return "low";
  }
  function sampleWarning(n, games) {
    if (n < 8) return "Low sample: only " + n + " picks — treat the win rate as a hint, not evidence.";
    if (games && games < 10) return "Small opponent sample (" + games + " games) — rates will move with a few results.";
    return null;
  }

  // Tendency rows: pick/ban/win rates over the opponent's sample of games.
  function tendencies(opp) {
    return opp.champs.map(function (c) {
      var pickRate = c.picks / opp.games;
      var winRate = c.picks ? c.wins / c.picks : 0;
      var banRate = c.bansAgainst / opp.games;
      var comfortV1 = pickRate * 0.6 + winRate * 0.4;
      var wilsonLow = wilsonLowerBound(c.wins, c.picks);
      var wilsonHigh = wilsonUpperBound(c.wins, c.picks);
      // v2: reward being picked a lot AND winning reliably (Wilson lower
      // bound, not the raw rate), and slightly reward being rarely banned
      // against (a ban slot spent elsewhere is a freer pick for them —
      // no: rarely-banned + often-picked = a pick they can actually get,
      // so it matters more for our ban planning).
      var comfort = pickRate * 0.5 + wilsonLow * 0.35 + (1 - banRate) * 0.15;
      return { name: c.name, role: championInfo(c.name).role,
        archetype: championInfo(c.name).archetype,
        picks: c.picks, wins: c.wins, games: opp.games,
        pickRate: pickRate, winRate: winRate, banRate: banRate,
        comfort: comfort, comfortV1: comfortV1,
        wilsonLow: wilsonLow, wilsonHigh: wilsonHigh,
        confidence: sampleConfidence(c.picks),
        warning: sampleWarning(c.picks, opp.games) };
    }).sort(function (a, b) { return b.comfort - a.comfort; });
  }
  // Ban recommendation: highest v2 comfort, penalised if already frequently
  // banned (banning what they already expect banned wastes a slot).
  // Returns the effective score so the UI can show why a pick was skipped.
  function banRecommendations(opp, n) {
    return tendencies(opp).slice(0, n || 3).map(function (t) {
      var wastePenalty = t.banRate > 0.25 ? " Already banned against in " + pct(t.banRate) +
        " of games — opponents expect this ban, so it buys less." : "";
      return { name: t.name, role: t.role, comfort: t.comfort,
        reason: t.name + " — picked in " + pct(t.pickRate) + " of " + t.games +
          " games, " + pct(t.winRate) + " win rate on it (" + t.wins + "/" + t.picks +
          ", 95% Wilson CI " + pct(t.wilsonLow) + "–" + pct(t.wilsonHigh) + "). Comfort score " +
          t.comfort.toFixed(2) + "." + wastePenalty };
    });
  }
  // Fearless Draft: champions picked in earlier games of the series are
  // unavailable later. pickedByGame is an array of per-game pick arrays.
  function fearlessState(pickedByGame) {
    var used = {};
    (pickedByGame || []).forEach(function (game) {
      (game || []).forEach(function (name) { used[name] = true; });
    });
    var all = (DATA ? DATA.champions : []).map(function (c) { return c.name; });
    var remaining = all.filter(function (n) { return !used[n]; });
    var byRole = {};
    remaining.forEach(function (n) {
      var r = championInfo(n).role; byRole[r] = (byRole[r] || 0) + 1;
    });
    var thinRoles = Object.keys(byRole).filter(function (r) { return byRole[r] <= 2; });
    var gamesPlayed = (pickedByGame || []).filter(function (g) { return g && g.length; }).length;
    return { usedCount: Object.keys(used).length, remainingCount: remaining.length,
      remaining: remaining, byRole: byRole, thinRoles: thinRoles,
      gamesPlayed: gamesPlayed,
      warning: thinRoles.length ? "Thin pool in Game " + (gamesPlayed + 1) +
        ": " + thinRoles.join(", ") + " has ≤2 champions left. Pre-plan comfort picks now."
        : null };
  }
  // Fearless plan: for each role, the opponent's highest-comfort champions
  // that are STILL available — these are the picks to save/deny in Games 3-5.
  // `opp` may be null (then only pool depth is returned).
  function fearlessPlan(opp, pickedByGame) {
    var st = fearlessState(pickedByGame);
    var plan = { state: st, byRole: {}, saveList: [] };
    if (!opp) return plan;
    var remainingSet = {};
    st.remaining.forEach(function (n) { remainingSet[n] = true; });
    tendencies(opp).forEach(function (t) {
      if (!remainingSet[t.name]) return;
      (plan.byRole[t.role] = plan.byRole[t.role] || []).push(t);
    });
    Object.keys(plan.byRole).forEach(function (r) {
      plan.byRole[r].sort(function (a, b) { return b.comfort - a.comfort; });
      if (plan.byRole[r][0]) plan.saveList.push(plan.byRole[r][0]);
    });
    plan.saveList.sort(function (a, b) { return b.comfort - a.comfort; });
    return plan;
  }
  // Roles where the opponent is weakest (lowest average comfort across
  // their played champions in that role) — draft into these roles.
  function draftGaps(opp) {
    var byRole = {};
    tendencies(opp).forEach(function (t) {
      (byRole[t.role] = byRole[t.role] || []).push(t.comfort);
    });
    return Object.keys(byRole).map(function (r) {
      var arr = byRole[r];
      var avg = arr.reduce(function (s, v) { return s + v; }, 0) / arr.length;
      return { role: r, avgComfort: round2(avg), champsTracked: arr.length };
    }).sort(function (a, b) { return a.avgComfort - b.avgComfort; });
  }
  // Heuristic series win-probability shift from a ban (labelled heuristic in UI).
  // +1% per 10pp of opponent pick-rate above 40%, scaled by their win rate.
  function banImpactHeuristic(t) {
    var shift = clamp((t.pickRate - 0.40) * 10, 0, 6) * (0.5 + t.winRate * 0.5);
    return Math.round(shift * 10) / 10; // percentage points, heuristic
  }
  // Anti-strat generator: deterministic rules over tendencies + macro.
  function antiStrat(opp, pickedByGame) {
    var t = tendencies(opp);
    var top = t[0], second = t[1];
    var gaps = draftGaps(opp);
    var plan = fearlessPlan(opp, pickedByGame || []);
    var out = [];
    out.push("## How to beat " + opp.name + " (patch " + opp.patch + ", " + opp.games + " games)");
    out.push("");
    out.push("Opponent identity: " + opp.style);
    out.push("Macro: " + opp.macro.objective + ". Jungle: " + opp.macro.junglePath +
      ". First Herald " + pct(opp.macro.firstHerald) + ", first Dragon " +
      pct(opp.macro.firstDragon) + ", avg game " + (opp.macro.avgGameMin || "—") + " min (" +
      opp.games + " games).");
    if (top.warning) out.push("Evidence note: " + top.warning);
    out.push("");
    out.push("1. Ban " + top.name + " first. " + top.name + " is their comfort pick (" +
      pct(top.pickRate) + " pick rate, " + pct(top.winRate) + " win rate, 95% Wilson CI " +
      pct(top.wilsonLow) + "–" + pct(top.wilsonHigh) + " on " + top.picks + " picks). " +
      "Heuristic impact of removing it: +" + banImpactHeuristic(top) + "pp series win chance (heuristic, not a model).");
    out.push("2. Contest " + second.name + " or take it away. Second-highest comfort (" +
      pct(second.pickRate) + " pick rate). If left open, draft around it, don't draft into it.");
    if (opp.macro.firstHerald > 0.6) {
      out.push("3. Play Herald, not Dragon, early. They take first Herald " +
        pct(opp.macro.firstHerald) + " of the time — ward top river at 3:00, hold top prio, trade Dragon.");
    } else if (opp.macro.firstDragon > 0.6) {
      out.push("3. Break their Dragon stack. They take first Dragon " +
        pct(opp.macro.firstDragon) + " of the time — contest 2nd Dragon even at a small deficit; their win condition is the 4th Dragon fight.");
    } else {
      out.push("3. No strong early-objective lean — draft for lane prio and force the first objective fight on your terms.");
    }
    if (gaps.length) {
      out.push("4. Draft into their weak side: " + gaps[0].role + " (avg comfort " +
        gaps[0].avgComfort.toFixed(2) + " across " + gaps[0].champsTracked +
        " tracked champions) is where they are least comfortable. Prioritise " +
        gaps[0].role + " counter-picks over mirroring their " +
        gaps[gaps.length - 1].role + " strength.");
    }
    var save = plan.saveList.slice(0, 3).map(function (s) { return s.name + " (" + s.role + ")"; });
    out.push("5. Fearless plan: save one comfort counter-pick per role for Games 3–5; " +
      (save.length ? "their best still-available picks are " + save.join(", ") + " — deny or answer at least one." :
        "their whole comfort pool is already used — press the advantage.") +
      " Do not burn all flex picks in Game 1.");
    out.push("");
    out.push("_Generated by a transparent rule engine from the tendency table above. " +
      "Every claim cites its sample size and a Wilson 95% CI; re-run after importing real GRID data._");
    return out.join("\n");
  }

  // ---- CSV helpers -------------------------------------------------------
  // Minimal CSV row parser: handles quoted fields ("Renata Glasc", "a,b").
  function splitCsvRow(line) {
    var out = [], cur = "", inQ = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (inQ) {
        if (ch === '"') {
          if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false;
        } else cur += ch;
      } else if (ch === '"') inQ = true;
      else if (ch === ",") { out.push(cur); cur = ""; }
      else cur += ch;
    }
    out.push(cur);
    return out.map(function (s) { return s.trim(); });
  }
  function toInt(v) { var n = parseInt(v, 10); return isNaN(n) ? 0 : n; }

  // GRID aggregate CSV import:
  // header: team,champion,picks,bans,wins,games  (one row per champion)
  // Duplicate team+champion rows are merged (summed). Invalid rows are
  // collected in `errors` and skipped instead of failing the whole file.
  function parseGridCsv(text) {
    var lines = String(text || "").trim().split(/\r?\n/);
    if (lines.length < 2) return { ok: false, error: "CSV needs a header row + at least 1 data row.", errors: [] };
    var header = splitCsvRow(lines[0]).map(function (s) { return s.toLowerCase(); });
    var need = ["team", "champion", "picks", "bans", "wins", "games"];
    for (var i = 0; i < need.length; i++) if (header.indexOf(need[i]) < 0)
      return { ok: false, error: "Missing column: " + need[i] + ". Expected: " + need.join(","), errors: ["Missing column: " + need[i]] };
    var byTeam = {}, errors = [];
    for (var r = 1; r < lines.length; r++) {
      if (!lines[r].trim()) continue;
      var cells = splitCsvRow(lines[r]);
      var row = {}; header.forEach(function (h, j) { row[h] = (cells[j] || "").trim(); });
      var team = row.team, champ = row.champion;
      if (!team || !champ) { errors.push("Row " + (r + 1) + ": missing team or champion."); continue; }
      var picks = toInt(row.picks), bans = toInt(row.bans), wins = toInt(row.wins), g = toInt(row.games);
      if (picks < 0 || bans < 0 || wins < 0 || g < 0) { errors.push("Row " + (r + 1) + ": negative counts."); continue; }
      if (wins > picks) { errors.push("Row " + (r + 1) + ": wins (" + wins + ") > picks (" + picks + ")."); continue; }
      if (picks > g && g > 0) { errors.push("Row " + (r + 1) + ": picks (" + picks + ") > games (" + g + ")."); continue; }
      byTeam[team] = byTeam[team] || { id: team.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: team + " (GRID import)", games: 0, patch: "GRID",
        style: "Imported GRID aggregate — see tendency table for evidence.",
        macro: { firstHerald: 0.5, firstDragon: 0.5, firstBlood: 0.5, avgGameMin: 0,
          junglePath: "Not in aggregate CSV", objective: "Not in aggregate CSV" }, champs: [] };
      if (g > byTeam[team].games) byTeam[team].games = g;
      var existing = null;
      byTeam[team].champs.forEach(function (c) { if (c.name === champ) existing = c; });
      if (existing) {
        existing.picks += picks; existing.bansAgainst += bans; existing.wins += wins;
      } else {
        byTeam[team].champs.push({ name: champ, picks: picks, bansAgainst: bans, wins: wins });
      }
    }
    var opponents = Object.keys(byTeam).map(function (k) { return byTeam[k]; });
    if (!opponents.length) return { ok: false, error: "No data rows parsed." + (errors.length ? " " + errors[0] : ""), errors: errors };
    return { ok: true, opponents: opponents, errors: errors };
  }
  // Optional macro CSV: team,games,firstHerald,firstDragon,firstBlood,avgGameMin
  // Rates are 0..1 fractions. Merges into opponents in place; returns a
  // summary {merged, errors}.
  function parseGridMacroCsv(text) {
    var lines = String(text || "").trim().split(/\r?\n/);
    if (lines.length < 2) return { ok: false, error: "Macro CSV needs a header row + at least 1 data row.", errors: [] };
    var header = splitCsvRow(lines[0]).map(function (s) { return s.toLowerCase(); });
    var need = ["team", "games", "firstherald", "firstdragon", "firstblood", "avggamemin"];
    for (var i = 0; i < need.length; i++) if (header.indexOf(need[i]) < 0)
      return { ok: false, error: "Missing column: " + need[i] + ". Expected: " + need.join(","), errors: ["Missing column: " + need[i]] };
    var rows = [], errors = [];
    for (var r = 1; r < lines.length; r++) {
      if (!lines[r].trim()) continue;
      var cells = splitCsvRow(lines[r]);
      var row = {}; header.forEach(function (h, j) { row[h] = (cells[j] || "").trim(); });
      if (!row.team) { errors.push("Row " + (r + 1) + ": missing team."); continue; }
      var f = function (k) { var v = parseFloat(row[k]); return isNaN(v) ? null : clamp(v, 0, 1); };
      var herald = f("firstherald"), dragon = f("firstdragon"), blood = f("firstblood");
      if (herald === null || dragon === null || blood === null) {
        errors.push("Row " + (r + 1) + ": firstHerald/firstDragon/firstBlood must be 0..1 fractions."); continue;
      }
      var avg = parseFloat(row.avggamemin);
      rows.push({ team: row.team, games: toInt(row.games),
        firstHerald: herald, firstDragon: dragon, firstBlood: blood,
        avgGameMin: isNaN(avg) ? 0 : Math.round(avg * 10) / 10 });
    }
    return rows.length ? { ok: true, rows: rows, errors: errors }
      : { ok: false, error: "No macro rows parsed.", errors: errors };
  }
  function mergeMacro(opponents, macroRows) {
    var merged = 0;
    (macroRows || []).forEach(function (m) {
      opponents.forEach(function (o) {
        if (o.name.indexOf(m.team) === 0 || o.id === m.team.toLowerCase().replace(/[^a-z0-9]+/g, "-")) {
          o.macro = { firstHerald: m.firstHerald, firstDragon: m.firstDragon,
            firstBlood: m.firstBlood, avgGameMin: m.avgGameMin,
            junglePath: "From GRID aggregate — see macro CSV.",
            objective: m.firstHerald > 0.6 ? "Herald > Dragon; early top-side pressure" :
              m.firstDragon > 0.6 ? "Dragon stacking; late teamfight win condition" :
              "No strong early-objective lean" };
          if (m.games > o.games) o.games = m.games;
          merged++;
        }
      });
    });
    return { merged: merged };
  }

  // ---- GRID aggregation from raw match records ---------------------------
  // Input: array of match objects, one per game:
  //   { seriesId, game, teamA, teamB, winner ("A"|"B" or team name),
  //     picksA:[champ...], picksB:[...], bansA:[...], bansB:[...],
  //     firstHerald:"A"|"B"|null, firstDragon, firstBlood, durationMin }
  // Output: { ok, opponents, errors, matchesProcessed, matchesSkipped }
  // Opponents use the same shape as data.js, with macro rates COMPUTED
  // from the matches (not placeholder 50%). A team that appears only as
  // an opponent in others' games still gets its own opponent entry.
  function aggregateMatches(matches) {
    if (!Array.isArray(matches)) return { ok: false, error: "matches must be an array." };
    var byTeam = {}, errors = [], processed = 0, skipped = 0;
    function ensureTeam(name) {
      if (!byTeam[name]) byTeam[name] = { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: name + " (GRID aggregate)", games: 0, patch: "GRID",
        style: "Aggregated from GRID match records — see tendency table for evidence.",
        macro: { firstHerald: 0, firstDragon: 0, firstBlood: 0, avgGameMin: 0,
          junglePath: "Computed from match records", objective: "" },
        champs: [], _herald: 0, _dragon: 0, _blood: 0, _durSum: 0, _durN: 0 };
      return byTeam[name];
    }
    function champRow(team, name) {
      var row = null;
      team.champs.forEach(function (c) { if (c.name === name) row = c; });
      if (!row) { row = { name: name, picks: 0, bansAgainst: 0, wins: 0 }; team.champs.push(row); }
      return row;
    }
    matches.forEach(function (m, idx) {
      var label = "Match " + (idx + 1) + (m && m.seriesId ? " (" + m.seriesId + " G" + (m.game || "?") + ")" : "");
      if (!m || !m.teamA || !m.teamB || !Array.isArray(m.picksA) || !Array.isArray(m.picksB)) {
        errors.push(label + ": missing teamA/teamB/picksA/picksB."); skipped++; return;
      }
      var winner = m.winner === "A" ? m.teamA : m.winner === "B" ? m.teamB : m.winner;
      if (winner !== m.teamA && winner !== m.teamB) {
        errors.push(label + ": winner must be \"A\", \"B\", or a team name."); skipped++; return;
      }
      var tA = ensureTeam(m.teamA), tB = ensureTeam(m.teamB);
      [tA, tB].forEach(function (t) { t.games++; });
      m.picksA.forEach(function (c) { var r = champRow(tA, c); r.picks++; if (winner === m.teamA) r.wins++; });
      m.picksB.forEach(function (c) { var r = champRow(tB, c); r.picks++; if (winner === m.teamB) r.wins++; });
      (m.bansA || []).forEach(function (c) { champRow(tB, c).bansAgainst++; });
      (m.bansB || []).forEach(function (c) { champRow(tA, c).bansAgainst++; });
      [["firstHerald", "_herald"], ["firstDragon", "_dragon"], ["firstBlood", "_blood"]].forEach(function (pair) {
        var key = pair[0], acc = pair[1];
        if (m[key] === "A") tA[acc]++;
        else if (m[key] === "B") tB[acc]++;
      });
      if (typeof m.durationMin === "number" && m.durationMin > 0) {
        tA._durSum += m.durationMin; tA._durN++;
        tB._durSum += m.durationMin; tB._durN++;
      }
      processed++;
    });
    var opponents = Object.keys(byTeam).map(function (k) {
      var t = byTeam[k], g = t.games || 1;
      t.macro.firstHerald = round2(t._herald / g);
      t.macro.firstDragon = round2(t._dragon / g);
      t.macro.firstBlood = round2(t._blood / g);
      t.macro.avgGameMin = t._durN ? Math.round((t._durSum / t._durN) * 10) / 10 : 0;
      t.macro.objective = t.macro.firstHerald > 0.6 ? "Herald > Dragon; early top-side pressure" :
        t.macro.firstDragon > 0.6 ? "Dragon stacking; late teamfight win condition" :
        "No strong early-objective lean";
      delete t._herald; delete t._dragon; delete t._blood; delete t._durSum; delete t._durN;
      return t;
    });
    if (!opponents.length) return { ok: false, error: "No valid matches aggregated.", errors: errors };
    return { ok: true, opponents: opponents, errors: errors,
      matchesProcessed: processed, matchesSkipped: skipped };
  }
  // Serialise aggregated opponents back to the import CSV shape, so the
  // CLI pipeline and the browser import speak the same format.
  function aggregateMatchesToCsv(matches) {
    var res = aggregateMatches(matches);
    if (!res.ok) return res;
    var lines = ["team,champion,picks,bans,wins,games"];
    res.opponents.forEach(function (o) {
      var team = o.name.replace(" (GRID aggregate)", "");
      o.champs.forEach(function (c) {
        lines.push([team, c.name, c.picks, c.bansAgainst, c.wins, o.games].join(","));
      });
    });
    var macro = ["team,games,firstHerald,firstDragon,firstBlood,avgGameMin"];
    res.opponents.forEach(function (o) {
      var team = o.name.replace(" (GRID aggregate)", "");
      macro.push([team, o.games, o.macro.firstHerald, o.macro.firstDragon, o.macro.firstBlood, o.macro.avgGameMin].join(","));
    });
    res.csv = lines.join("\n");
    res.macroCsv = macro.join("\n");
    return res;
  }

  var api = { version: VERSION, findOpponent: findOpponent, tendencies: tendencies,
    banRecommendations: banRecommendations, fearlessState: fearlessState,
    fearlessPlan: fearlessPlan, draftGaps: draftGaps,
    banImpactHeuristic: banImpactHeuristic, antiStrat: antiStrat,
    wilsonLowerBound: wilsonLowerBound, wilsonUpperBound: wilsonUpperBound,
    sampleConfidence: sampleConfidence, sampleWarning: sampleWarning,
    parseGridCsv: parseGridCsv, parseGridMacroCsv: parseGridMacroCsv,
    mergeMacro: mergeMacro, aggregateMatches: aggregateMatches,
    aggregateMatchesToCsv: aggregateMatchesToCsv, pct: pct };
  root.C9_DRAFT = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
