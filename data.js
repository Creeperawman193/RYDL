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
    name: "Example Level One",
    creator: "SomeCreator",
    difficulty: "Extreme Demon",
    levelId: 123456,                 // in-game ID, optional (use "" if none)
    verifier: "Alex",
    verificationVideo: "dQw4w9WgXcQ", // REPLACE with a real video
    records: [
      { player: "Sam", video: "dQw4w9WgXcQ", date: "2026-11-02" },
      { player: "Jo",  video: "dQw4w9WgXcQ", date: "2026-12-01" }
    ]
  },
  {
    name: "Example Level Two",
    creator: "AnotherCreator",
    difficulty: "Medium Demon",
    levelId: 654321,
    verifier: "Sam",
    verificationVideo: "dQw4w9WgXcQ",
    records: [
      { player: "Alex", video: "dQw4w9WgXcQ", date: "2026-10-15" }
    ]
  },
  {
    name: "Example Level Three",
    creator: "ThirdCreator",
    difficulty: "Easy (2★)",
    levelId: "",
    verifier: "Jo",
    verificationVideo: "dQw4w9WgXcQ",
    records: []
  }
];
