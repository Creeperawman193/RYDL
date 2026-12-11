/* ============================================================
   DATA FILE - this is the only file you edit to update the list.
   ============================================================

   HOW TO ADD A LEVEL:
   Copy one { ... } block, paste it where you want it in the list.
   POSITION IN THE LIST = RANK. First one is #1, second is #2, etc.
   To re-rank a level, just move its block up or down.

   HOW TO ADD A COMPLETION:
   Add a line to that level's "records" list:
     { player: "Name", video: "youtube link or id", date: "YYYY-MM-DD" },

   DIFFICULTY:
   Every level has a  difficulty: "..."  that must match a name in DIFFICULTIES
   below EXACTLY (copy/paste it). Leave it out and the level just shows no badge.

   RULES SO IT DOESN'T BREAK:
- Keep the commas between items and between fields.
- Keep the quotes around text.
- Spell player names EXACTLY the same everywhere (case matters),
     otherwise the leaderboard counts them as two different people.
- "video" can be a full YouTube link OR just the 11-character ID.
- Don't delete the [ ] or the final ];
*/

const SITE = {
  title: "RYDL",
  maxPoints: 100,   // points for the #1 level
  decay: 0.93       // each rank down is worth this much of the one above (lower = steeper drop)
};

// Hardest to easiest. Add/rename/recolor freely, but then use the same exact
// name in each level's  difficulty  field. "color" is any CSS color.
const DIFFICULTIES = [
  { name: "Extreme Demon",  color: "#e03a5a" },
  { name: "Insane Demon",   color: "#d0538c" },
  { name: "Hard Demon",     color: "#a65fc4" },
  { name: "Medium Demon",   color: "#7a6bd0" },
  { name: "Easy Demon",     color: "#5a82d6" },
  { name: "Insane (8-9★)",  color: "#e07a3a" },
  { name: "Harder (6-7★)",  color: "#d9a23a" },
  { name: "Hard (4-5★)",    color: "#c9b83a" },
  { name: "Normal (3★)",    color: "#5fb36b" },
  { name: "Easy (2★)",      color: "#4fb0a5" }
];

const LEVELS = [
  {
    name: "ACU",
    creator: "Negiefu",
    difficulty: "Extreme Demon",
    levelId: 61079355,                 // in-game ID, optional (use "" if none)
    verifier: "Camtrack626",
    verificationVideo: "qTE6hE1a_vU", // REPLACE with a real video
    records: [
    ]
  },
  {
    name: "Nine Circles",
    creator: "Zobros",
    difficulty: "Hard Demon",
    levelId: 4284013,                 // in-game ID, optional (use "" if none)
    verifier: "Camtrack626",
    verificationVideo: "H_j17nxkO0s", // REPLACE with a real video
    records: [
      { player: "Creeperawman193", video: "H_j17nxkO0s", date: "2026-10-18" }
    ]
  },
  {
    name: "Jawbreaker",
    creator: "Zenthic Alpha",
    difficulty: "Hard Demon",
    levelId: 6939821,                 // in-game ID, optional (use "" if none)
    verifier: "Creeperawman193",
    verificationVideo: "MfsWjZyPSx0", // REPLACE with a real video
    records: [
      { player: "Camtrack626", video: "MfsWjZyPSx0", date: "2023-10-30" }
    ]
  },
  {
    name: "Ultra Violence",
    creator: "Xendergame",
    difficulty: "Medium Demon",
    levelId: 60887211,                 // in-game ID, optional (use "" if none)
    verifier: "Camtrack626",
    verificationVideo: "_AU6L2G5Syo", // REPLACE with a real video
    records: [
    ]
  },
  {
    name: "Death Moon",
    creator: "Caustic (Funnygame)",
    difficulty: "Easy Demon",
    levelId: 8660411,                 // in-game ID, optional (use "" if none)
    verifier: "Creeperawman193",
    verificationVideo: "QuekWPrX8PI", // REPLACE with a real video
    records: [
    ]
  },
  {
    name: "Problematic",
    creator: "Dhafin",
    difficulty: "Easy Demon",
    levelId: 7116121,                 // in-game ID, optional (use "" if none)
    verifier: "Camtrack626",
    verificationVideo: "Mud4YyMEyb4", // REPLACE with a real video
    records: [
      { player: "Creeperawman193", video: "Mud4YyMEyb4", date: "2026-4-16" }
    ]
  },


];