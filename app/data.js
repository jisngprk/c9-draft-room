// C9 Draft Room — Category 2 (LoL Macro Scouting & Draft Management)
// SAMPLE DATA ONLY. Every number below is synthetic, invented for the demo
// sandbox, and labelled as such in the UI. It is NOT real GRID data and NOT
// real team statistics. Real GRID data can be loaded locally via the
// "Import GRID CSV" control (file never leaves the browser, never committed).
// GRID starter repo (public, per Devpost): cloud9esports/stl-hackathon-2026-grid-starter
(function (root) {
  var CHAMPIONS = [
    // name, role, archetype
    ["Azir", "MID", "Control mage"], ["Ahri", "MID", "Mobile mage"],
    ["Orianna", "MID", "Control mage"], ["Sylas", "MID", "Skirmisher"],
    ["Taliyah", "MID", "Roaming mage"], ["Corki", "MID", "ADC-mid"],
    ["Sejuani", "JNG", "Tank engage"], ["Vi", "JNG", "Dive engage"],
    ["Xin Zhao", "JNG", "Early skirmish"], ["Maokai", "JNG", "Tank engage"],
    ["Wukong", "JNG", "Teamfight"], ["Kindred", "JNG", "Scaling carry"],
    ["Renekton", "TOP", "Lane bully"], ["K'Sante", "TOP", "Tank flex"],
    ["Jayce", "TOP", "Poke"], ["Gnar", "TOP", "Teamfight"],
    ["Rumble", "TOP", "Teamfight mage"], ["Ambessa", "TOP", "Dive"],
    ["Kalista", "ADC", "Lane dominant"], ["Varus", "ADC", "Poke / utility"],
    ["Kai'Sa", "ADC", "Dive carry"], ["Caitlyn", "ADC", "Lane / siege"],
    ["Ashe", "ADC", "Utility"], ["Zeri", "ADC", "Scaling carry"],
    ["Nautilus", "SUP", "Engage"], ["Rakan", "SUP", "Engage / roam"],
    ["Renata Glasc", "SUP", "Disengage"], ["Leona", "SUP", "Engage"],
    ["Neeko", "SUP", "Pick / engage"], ["Karma", "SUP", "Poke / shield"]
  ].map(function (c) { return { name: c[0], role: c[1], archetype: c[2] }; });

  // pickRate/banRate/winRate are per-opponent, per-champion, over `games` games.
  // Opponents are FICTIONAL sample teams — do not read these as real results.
  var OPPONENTS = [
    {
      id: "northgate", name: "Northgate (sample)", games: 24, patch: "26.1",
      style: "Early-game dive: plays through top/jungle, forces Herald, snowballs.",
      macro: { firstHerald: 0.71, firstDragon: 0.38, firstBlood: 0.58, avgGameMin: 29.4,
               junglePath: "Top-side start (78%), 3-camp into top gank by 3:15",
               objective: "Herald > Dragon; dives top at 6–8 min when Renekton/Vi are up" },
      champs: [
        { name: "Sejuani", picks: 17, bansAgainst: 3, wins: 12 },
        { name: "Renekton", picks: 15, bansAgainst: 5, wins: 11 },
        { name: "Kalista", picks: 14, bansAgainst: 6, wins: 10 },
        { name: "Vi", picks: 11, bansAgainst: 2, wins: 8 },
        { name: "Nautilus", picks: 13, bansAgainst: 1, wins: 8 },
        { name: "Azir", picks: 12, bansAgainst: 4, wins: 7 },
        { name: "Jayce", picks: 8, bansAgainst: 7, wins: 6 },
        { name: "Rakan", picks: 9, bansAgainst: 2, wins: 5 },
        { name: "Xin Zhao", picks: 7, bansAgainst: 1, wins: 5 },
        { name: "Caitlyn", picks: 6, bansAgainst: 3, wins: 3 }
      ]
    },
    {
      id: "harbor", name: "Harbor City (sample)", games: 21, patch: "26.1",
      style: "Scaling teamfight: concedes early Herald, stacks Dragons, wins 5v5 at 25+ min.",
      macro: { firstHerald: 0.29, firstDragon: 0.76, firstBlood: 0.33, avgGameMin: 33.8,
               junglePath: "Bot-side start (81%), full clear into Dragon setup at 5:00",
               objective: "Dragon stacking; 4th Dragon fight is their win condition" },
      champs: [
        { name: "Orianna", picks: 16, bansAgainst: 6, wins: 12 },
        { name: "Maokai", picks: 14, bansAgainst: 2, wins: 10 },
        { name: "Kai'Sa", picks: 15, bansAgainst: 3, wins: 11 },
        { name: "K'Sante", picks: 13, bansAgainst: 4, wins: 9 },
        { name: "Renata Glasc", picks: 12, bansAgainst: 2, wins: 9 },
        { name: "Zeri", picks: 9, bansAgainst: 5, wins: 6 },
        { name: "Wukong", picks: 8, bansAgainst: 1, wins: 5 },
        { name: "Ashe", picks: 8, bansAgainst: 2, wins: 5 },
        { name: "Gnar", picks: 7, bansAgainst: 3, wins: 4 },
        { name: "Taliyah", picks: 6, bansAgainst: 1, wins: 3 }
      ]
    },
    {
      id: "meridian", name: "Meridian (sample)", games: 18, patch: "26.1",
      style: "Fearless-draft specialists: deep champion pool, Game 3+ comfort picks decide series.",
      macro: { firstHerald: 0.50, firstDragon: 0.50, firstBlood: 0.44, avgGameMin: 31.2,
               junglePath: "Variable start (50/50); adapts to draft, invades on Kindred",
               objective: "Punishes Fearless exhaustion — their Game 3/5 pool is 30% deeper" },
      champs: [
        { name: "Sylas", picks: 12, bansAgainst: 8, wins: 9 },
        { name: "Kindred", picks: 10, bansAgainst: 6, wins: 8 },
        { name: "Rumble", picks: 9, bansAgainst: 4, wins: 7 },
        { name: "Varus", picks: 11, bansAgainst: 2, wins: 7 },
        { name: "Neeko", picks: 8, bansAgainst: 3, wins: 6 },
        { name: "Ambessa", picks: 7, bansAgainst: 5, wins: 5 },
        { name: "Ahri", picks: 8, bansAgainst: 2, wins: 5 },
        { name: "Leona", picks: 9, bansAgainst: 1, wins: 5 },
        { name: "Corki", picks: 6, bansAgainst: 2, wins: 4 },
        { name: "Karma", picks: 5, bansAgainst: 1, wins: 3 }
      ]
    }
  ];


  // Per-game first-objective timeline, derived (not hand-written) from
  // grid/sample-matches.json (12 synthetic games, 3 series) by
  // macroTimeline(). SAMPLE ONLY — same synthetic data as the rest of this
  // file. The CLI now writes the equivalent file as
  // grid/output/timeline.json for real GRID matches (see grid/README.md);
  // the app embeds the sample here so the chart also works from file://.
  var SAMPLE_TIMELINE = [
    {"seriesId": "S1", "game": 1, "label": "S1 G1", "teamA": "Northgate", "teamB": "Harbor City", "winner": "Northgate", "firstHerald": "Northgate", "firstDragon": "Harbor City", "firstBlood": "Northgate", "durationMin": 29},
    {"seriesId": "S1", "game": 2, "label": "S1 G2", "teamA": "Northgate", "teamB": "Harbor City", "winner": "Harbor City", "firstHerald": "Northgate", "firstDragon": "Harbor City", "firstBlood": "Harbor City", "durationMin": 34},
    {"seriesId": "S1", "game": 3, "label": "S1 G3", "teamA": "Northgate", "teamB": "Harbor City", "winner": "Northgate", "firstHerald": "Northgate", "firstDragon": "Northgate", "firstBlood": "Northgate", "durationMin": 28},
    {"seriesId": "S1", "game": 4, "label": "S1 G4", "teamA": "Northgate", "teamB": "Harbor City", "winner": "Northgate", "firstHerald": "Harbor City", "firstDragon": "Harbor City", "firstBlood": "Northgate", "durationMin": 31},
    {"seriesId": "S2", "game": 1, "label": "S2 G1", "teamA": "Northgate", "teamB": "Meridian", "winner": "Northgate", "firstHerald": "Northgate", "firstDragon": "Meridian", "firstBlood": "Northgate", "durationMin": 30},
    {"seriesId": "S2", "game": 2, "label": "S2 G2", "teamA": "Northgate", "teamB": "Meridian", "winner": "Meridian", "firstHerald": "Northgate", "firstDragon": "Meridian", "firstBlood": "Meridian", "durationMin": 33},
    {"seriesId": "S2", "game": 3, "label": "S2 G3", "teamA": "Northgate", "teamB": "Meridian", "winner": "Meridian", "firstHerald": "Meridian", "firstDragon": "Northgate", "firstBlood": "Meridian", "durationMin": 32},
    {"seriesId": "S2", "game": 4, "label": "S2 G4", "teamA": "Northgate", "teamB": "Meridian", "winner": "Northgate", "firstHerald": "Northgate", "firstDragon": "Northgate", "firstBlood": "Northgate", "durationMin": 27},
    {"seriesId": "S3", "game": 1, "label": "S3 G1", "teamA": "Harbor City", "teamB": "Meridian", "winner": "Meridian", "firstHerald": "Meridian", "firstDragon": "Harbor City", "firstBlood": "Meridian", "durationMin": 32},
    {"seriesId": "S3", "game": 2, "label": "S3 G2", "teamA": "Harbor City", "teamB": "Meridian", "winner": "Harbor City", "firstHerald": "Meridian", "firstDragon": "Harbor City", "firstBlood": "Harbor City", "durationMin": 35},
    {"seriesId": "S3", "game": 3, "label": "S3 G3", "teamA": "Harbor City", "teamB": "Meridian", "winner": "Harbor City", "firstHerald": "Harbor City", "firstDragon": "Harbor City", "firstBlood": "Harbor City", "durationMin": 30},
    {"seriesId": "S3", "game": 4, "label": "S3 G4", "teamA": "Harbor City", "teamB": "Meridian", "winner": "Meridian", "firstHerald": "Meridian", "firstDragon": "Meridian", "firstBlood": "Meridian", "durationMin": 34}
  ];
  root.C9_DRAFT_DATA = { champions: CHAMPIONS, opponents: OPPONENTS, timeline: SAMPLE_TIMELINE, version: "0.4.0-sample" };
  if (typeof module !== "undefined") module.exports = root.C9_DRAFT_DATA;
})(typeof window !== "undefined" ? window : globalThis);
