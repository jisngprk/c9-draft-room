// GRID aggregation CLI — C9 Draft Room v0.4.0
// Turns raw match records (GRID starter shape, adapted — see grid/README.md)
// into the aggregate CSVs the browser app imports, plus a per-game macro
// timeline JSON (macroTimeline() shape) for the app's §8 chart.
//
// Usage:
//   node grid/aggregate.js --input grid/sample-matches.json
//   node grid/aggregate.js --input <matches.json|matches.jsonl> \
//       --out-csv grid/output/aggregates.csv \
//       --out-macro grid/output/macro.csv \
//       --out-json grid/output/opponents.json \
//       --out-timeline grid/output/timeline.json
//
// Input: a JSON array, or JSONL (one match object per line).
// Output: team,champion,picks,bans,wins,games CSV + macro CSV + opponents JSON + timeline JSON.
// No dependencies. Raw GRID files must never be committed (see .gitignore).
var fs = require("fs");
var path = require("path");
global.C9_DRAFT_DATA = require("../app/data.js");
var A = require("../app/app.js");

function arg(name, fallback) {
  var i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
function usage() {
  console.error("Usage: node grid/aggregate.js --input <matches.json|jsonl> [--out-csv <f>] [--out-macro <f>] [--out-json <f>]");
  process.exit(2);
}
var input = arg("--input", null);
if (!input) usage();
var outCsv = arg("--out-csv", path.join(__dirname, "output", "aggregates.csv"));
var outMacro = arg("--out-macro", path.join(__dirname, "output", "macro.csv"));
var outJson = arg("--out-json", path.join(__dirname, "output", "opponents.json"));
var outTimeline = arg("--out-timeline", path.join(__dirname, "output", "timeline.json"));

var raw = fs.readFileSync(input, "utf8").trim();
var matches;
if (raw.startsWith("[")) {
  matches = JSON.parse(raw);
} else {
  matches = raw.split(/\r?\n/).filter(function (l) { return l.trim(); }).map(function (l) { return JSON.parse(l); });
}
if (!Array.isArray(matches)) { console.error("Input must be a JSON array or JSONL of match objects."); process.exit(1); }

var res = A.aggregateMatchesToCsv(matches);
if (!res.ok) { console.error("Aggregation failed: " + res.error); process.exit(1); }
var tl = A.macroTimeline(matches);
if (!tl.ok) { console.error("Timeline failed: " + tl.error); process.exit(1); }
[outCsv, outMacro, outJson, outTimeline].forEach(function (f) { fs.mkdirSync(path.dirname(f), { recursive: true }); });
fs.writeFileSync(outCsv, res.csv + "\n");
fs.writeFileSync(outMacro, res.macroCsv + "\n");
fs.writeFileSync(outJson, JSON.stringify(res.opponents, null, 2) + "\n");
fs.writeFileSync(outTimeline, JSON.stringify(tl.games, null, 2) + "\n");

console.log("GRID aggregation complete (C9 Draft Room v" + A.version + ")");
console.log("  input:    " + input + " (" + matches.length + " match records)");
console.log("  processed: " + res.matchesProcessed + "  skipped: " + res.matchesSkipped);
console.log("  teams:    " + res.opponents.length);
res.opponents.forEach(function (o) {
  console.log("    - " + o.name.replace(" (GRID aggregate)", "") + ": " + o.games + " games, " +
    o.champs.length + " champions, firstHerald " + Math.round(o.macro.firstHerald * 100) +
    "%, firstDragon " + Math.round(o.macro.firstDragon * 100) + "%, avg " + o.macro.avgGameMin + " min");
});
if (res.errors.length) {
  console.log("  warnings (" + res.errors.length + "):");
  res.errors.forEach(function (e) { console.log("    ! " + e); });
}
console.log("  wrote: " + outCsv);
console.log("  wrote: " + outMacro);
console.log("  wrote: " + outJson);
console.log("  wrote: " + outTimeline + " (" + tl.games.length + " games)");
console.log("Next: import " + outCsv + " (and " + outMacro + ") via the app's GRID import, or open app/index.html and use the file picker.");
