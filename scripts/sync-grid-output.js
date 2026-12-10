// Sync script — C9 Draft Room
// Copies grid/output/*.csv + timeline.json -> app/grid-output/ so a GitHub
// Pages deploy of /app alone still serves the sample aggregates. Run after
// every re-aggregation (see grid/README.md). No dependencies.
// Usage: node scripts/sync-grid-output.js
var fs = require("fs");
var path = require("path");
var root = path.join(__dirname, "..");
var src = path.join(root, "grid", "output");
var dst = path.join(root, "app", "grid-output");
fs.mkdirSync(dst, { recursive: true });
["aggregates.csv", "macro.csv", "timeline.json"].forEach(function (f) {
  var a = fs.readFileSync(path.join(src, f));
  fs.writeFileSync(path.join(dst, f), a);
  console.log("synced " + f + " (" + a.length + " bytes)");
});
console.log("Done. Verify with: node app/tests/test_logic.js");
