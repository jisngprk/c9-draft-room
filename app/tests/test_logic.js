// Node tests for C9 Draft Room logic (no browser needed).
// Run: node tests/test_logic.js   (from app/ : node app/tests/test_logic.js)
var assert = require("assert");
var DATA = require("../data.js");
global.C9_DRAFT_DATA = DATA;
var A = require("../app.js");
var count = 0;
function check(cond, msg) { assert.ok(cond, msg); count++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg + " (got " + a + ")"); count++; }

// ---------- v0.1 behaviour (must not regress) ----------
var opp = A.findOpponent("northgate");
check(opp, "findOpponent northgate");
var t = A.tendencies(opp);
eq(t.length, 10, "10 tendency rows");
check(t[0].comfort >= t[1].comfort, "tendencies sorted by comfort desc");
eq(t[0].name, "Sejuani", "top comfort is Sejuani (17/24 picks, 12/17 wins)");
var bans = A.banRecommendations(opp, 3);
eq(bans.length, 3, "3 ban recommendations");
eq(bans[0].name, "Sejuani", "first ban is Sejuani");
check(bans[0].reason.indexOf("71%") >= 0, "ban reason cites pick rate");
var fs0 = A.fearlessState([[]]);
eq(fs0.remainingCount, 30, "30 champions in pool at series start");
var fs1 = A.fearlessState([["Sejuani", "Renekton", "Kalista", "Nautilus", "Azir"]]);
eq(fs1.remainingCount, 25, "pool shrinks by 5 after Game 1");
eq(fs1.byRole.JNG, 5, "one jungler used -> 5 JNG left");
var impact = A.banImpactHeuristic(t[0]);
check(impact > 0 && impact <= 6, "ban impact heuristic in (0,6]pp, got " + impact);
var brief = A.antiStrat(opp);
check(brief.indexOf("Sejuani") >= 0, "briefing names top pick");
check(brief.indexOf("Herald") >= 0, "briefing covers Herald macro (71% first Herald)");
var csv = "team,champion,picks,bans,wins,games\nTesters,Sejuani,10,2,7,12\nTesters,Azir,8,1,5,12\n";
var parsed = A.parseGridCsv(csv);
check(parsed.ok && parsed.opponents.length === 1, "GRID CSV parses 1 team");
eq(parsed.opponents[0].champs.length, 2, "GRID CSV parses 2 champion rows");
var bad = A.parseGridCsv("team,champion\nX,Y\n");
check(!bad.ok, "bad CSV rejected");
check(Array.isArray(bad.errors), "failed CSV parse still returns an errors array (EVALUATION loop fix)");
eq(A.banImpactHeuristic(t[0]), 2.6, "Sejuani ban impact is +2.6pp (demo script said +3 — corrected)");
eq(bans.length, 3, "banRecommendations returns exactly n after dead-code cleanup");

// ---------- v0.2: Wilson CI + sample confidence ----------
// 2-0 (100% raw win rate) must NOT outrank a high-volume pick: its Wilson
// lower bound (~0.34) is far below a 12/17 pick's lower bound (~0.44).
check(A.wilsonLowerBound(2, 2) < A.wilsonLowerBound(12, 17),
  "Wilson lower bound penalises tiny samples: 2/2=" + A.wilsonLowerBound(2, 2).toFixed(2) +
  " < 12/17=" + A.wilsonLowerBound(12, 17).toFixed(2));
check(A.wilsonLowerBound(0, 0) === 0, "Wilson lower bound is 0 for n=0");
check(A.wilsonLowerBound(12, 17) < 12 / 17 && A.wilsonUpperBound(12, 17) > 12 / 17,
  "Wilson CI brackets the raw win rate");
eq(A.sampleConfidence(20), "solid", "n=20 is solid");
eq(A.sampleConfidence(10), "medium", "n=10 is medium");
eq(A.sampleConfidence(3), "low", "n=3 is low");
check(t[0].wilsonLow !== undefined && t[0].wilsonHigh > t[0].wilsonLow, "tendency rows carry Wilson CI");
check(t[0].confidence === "solid", "Sejuani 17 picks is solid confidence, got " + t[0].confidence);
check(bans[0].reason.indexOf("Wilson CI") >= 0, "ban reason cites Wilson CI");
// v1 comfort kept for auditability.
check(typeof t[0].comfortV1 === "number", "v1 comfort kept on row");

// ---------- v0.2: draft gaps + Fearless plan ----------
var gaps = A.draftGaps(opp);
check(gaps.length === 5, "draft gaps cover 5 roles, got " + gaps.length);
check(gaps[0].avgComfort <= gaps[gaps.length - 1].avgComfort, "gaps sorted weakest-first");
var plan = A.fearlessPlan(opp, [["Sejuani", "Renekton"]]);
check(plan.saveList.length > 0, "Fearless plan has a save list");
check(plan.saveList.every(function (s) { return s.name !== "Sejuani" && s.name !== "Renekton"; }),
  "save list excludes already-used picks");
var brief2 = A.antiStrat(opp, [["Sejuani"]]);
check(brief2.indexOf("Wilson CI") >= 0, "v2 briefing cites Wilson CI");
check(brief2.indexOf("weak side") >= 0, "v2 briefing has weak-role section");
check(brief2.indexOf("Fearless plan") >= 0, "v2 briefing has Fearless save-list section");

// ---------- v0.2: GRID CSV robustness ----------
var dupCsv = "team,champion,picks,bans,wins,games\nTesters,Sejuani,10,2,7,12\nTesters,Sejuani,2,1,1,12\n";
var dup = A.parseGridCsv(dupCsv);
check(dup.ok && dup.opponents[0].champs.length === 1, "duplicate team+champion rows merge");
eq(dup.opponents[0].champs[0].picks, 12, "merged picks sum to 12");
var quoted = 'team,champion,picks,bans,wins,games\nTesters,"Renata Glasc",5,1,3,12\n';
var q = A.parseGridCsv(quoted);
check(q.ok && q.opponents[0].champs[0].name === "Renata Glasc", "quoted champion names parse");
var invalid = A.parseGridCsv("team,champion,picks,bans,wins,games\nTesters,Azir,5,1,9,12\nTesters,Vi,3,1,2,12\n");
check(invalid.ok && invalid.opponents[0].champs.length === 1, "wins>picks row skipped, valid row kept");
check(invalid.errors && invalid.errors.length === 1, "invalid row reported in errors, got " + JSON.stringify(invalid.errors));

// ---------- v0.2: macro CSV ----------
var macroCsv = "team,games,firstHerald,firstDragon,firstBlood,avgGameMin\nTesters,12,0.75,0.25,0.5,29.5\n";
var m = A.parseGridMacroCsv(macroCsv);
check(m.ok && m.rows.length === 1, "macro CSV parses");
var merged = A.mergeMacro(parsed.opponents, m.rows);
eq(merged.merged, 1, "macro merges into matching opponent");
check(parsed.opponents[0].macro.firstHerald === 0.75, "merged firstHerald is 0.75");
var badMacro = A.parseGridMacroCsv("team,games\nTesters,12\n");
check(!badMacro.ok, "macro CSV with missing columns rejected");

// ---------- v0.2: aggregateMatches (GRID pipeline) ----------
var matches = [
  { seriesId: "S1", game: 1, teamA: "Northgate", teamB: "Harbor City", winner: "A",
    picksA: ["Sejuani", "Renekton", "Azir"], picksB: ["Maokai", "Orianna", "Kai'Sa"],
    bansA: ["Orianna"], bansB: ["Kalista"],
    firstHerald: "A", firstDragon: "B", firstBlood: "A", durationMin: 29 },
  { seriesId: "S1", game: 2, teamA: "Northgate", teamB: "Harbor City", winner: "B",
    picksA: ["Vi", "Jayce", "Ahri"], picksB: ["Maokai", "Orianna", "Kai'Sa"],
    bansA: ["Zeri"], bansB: ["Sejuani"],
    firstHerald: "A", firstDragon: "B", firstBlood: "B", durationMin: 33 },
  { seriesId: "S2", game: 1, teamA: "Northgate", teamB: "Harbor City", winner: "A",
    picksA: ["Sejuani", "Renekton", "Azir"], picksB: ["Wukong", "Taliyah", "Zeri"],
    bansA: [], bansB: [],
    firstHerald: "B", firstDragon: "A", firstBlood: "A", durationMin: 31 },
  { seriesId: "BAD", game: 1, teamA: "Northgate", teamB: "Harbor City", winner: "C",
    picksA: ["Vi"], picksB: ["Maokai"] }
];
var agg = A.aggregateMatches(matches);
check(agg.ok, "aggregateMatches succeeds");
eq(agg.matchesProcessed, 3, "3 valid matches processed");
eq(agg.matchesSkipped, 1, "1 invalid match skipped (bad winner)");
eq(agg.opponents.length, 2, "2 teams aggregated");
var ng = agg.opponents.filter(function (o) { return o.name.indexOf("Northgate") === 0; })[0];
eq(ng.games, 3, "Northgate played 3 games");
var sej = ng.champs.filter(function (c) { return c.name === "Sejuani"; })[0];
eq(sej.picks, 2, "Sejuani picked twice");
eq(sej.wins, 2, "Sejuani won twice");
eq(sej.bansAgainst, 1, "Sejuani banned against once (Game 2)");
check(Math.abs(ng.macro.firstHerald - 0.67) < 0.01, "firstHerald computed 2/3, got " + ng.macro.firstHerald);
check(Math.abs(ng.macro.avgGameMin - 31) < 0.01, "avg game computed 31.0 min, got " + ng.macro.avgGameMin);
// Aggregated opponents must feed the same analysis functions.
var aggT = A.tendencies(ng);
check(aggT[0].name === "Sejuani" || aggT[0].name === "Renekton", "aggregated tendencies rank a real pick first, got " + aggT[0].name);
check(A.antiStrat(ng).indexOf("Northgate") >= 0, "briefing works on aggregated opponent");
var aggCsv = A.aggregateMatchesToCsv(matches);
check(aggCsv.ok && aggCsv.csv.indexOf("team,champion,picks,bans,wins,games") === 0, "aggregate-to-CSV header correct");
check(aggCsv.macroCsv.indexOf("team,games,firstHerald") === 0, "aggregate macro CSV header correct");
var roundTrip = A.parseGridCsv(aggCsv.csv);
check(roundTrip.ok && roundTrip.opponents.length === 2, "aggregated CSV re-imports cleanly (round trip)");
var badAgg = A.aggregateMatches("not an array");
check(!badAgg.ok, "aggregateMatches rejects non-array input");
var emptyAgg = A.aggregateMatches([]);
check(!emptyAgg.ok, "aggregateMatches rejects empty input");

// Bundled sample aggregates (app/grid-output/) must match grid/output/
// byte-for-byte, or a /app-only Pages deploy shows different data.
var fs = require("fs"), path = require("path");
[["aggregates.csv"], ["macro.csv"]].forEach(function (f) {
  var a = fs.readFileSync(path.join(__dirname, "..", "grid-output", f[0]), "utf8");
  var b = fs.readFileSync(path.join(__dirname, "..", "..", "grid", "output", f[0]), "utf8");
  check(a === b, "app/grid-output/" + f[0] + " matches grid/output/" + f[0]);
});

console.log("All C9 Draft Room logic tests passed (" + count + " assertions).");
