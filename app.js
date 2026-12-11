/* ============================================================
   APP LOGIC - you shouldn't need to edit this to add levels.
   If you restyle with another tool, tell it:
   "Only change style.css and index.html markup outside <main id='app'>.
    Do NOT rename ids/classes used in app.js, and do NOT edit data.js format."
   ============================================================ */

const app = document.getElementById("app");
document.getElementById("site-title").textContent = SITE.title;
document.title = SITE.title + " - Railyard Demonlist";

/* ---------- helpers ---------- */

// Escape text before putting it in HTML (stops broken/unsafe data from breaking the page)
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

// Accepts a full YouTube link (watch, youtu.be, shorts, embed) or a bare 11-char ID
function ytId(input) {
  const s = String(input || "").trim();
  const m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(s) ? s : "";
}

function embed(input) {
  const id = ytId(input);
  if (!id) return "<p class='meta'>No valid video.</p>";
  return `<div class="video"><iframe src="https://www.youtube.com/embed/${id}" allowfullscreen></iframe></div>`;
}

function thumb(input) {
  const id = ytId(input);
  return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : "";
}

// Points for a given rank (1 = hardest). Tweak SITE.maxPoints / SITE.decay in data.js
function points(rank) {
  return SITE.maxPoints * Math.pow(SITE.decay, rank - 1);
}
const fmt = n => (Math.round(n * 100) / 100).toFixed(2);

// Colored difficulty pill. Name must match DIFFICULTIES in data.js; unknown/missing -> nothing shown
function diffBadge(name) {
  const t = DIFFICULTIES.find(x => x.name === name);
  return t ? `<span class="badge" style="--c:${esc(t.color)}">${esc(t.name)}</span>` : "";
}

/* ---------- leaderboard math ---------- */

// Returns { PlayerName: { points, completions: [{level, rank, video, date, verified}] } }
function buildPlayers() {
  const players = {};
  const add = (name, entry) => {
    if (!name) return;
    players[name] ??= { points: 0, completions: [] };
    players[name].points += entry.pts;
    players[name].completions.push(entry);
  };
  LEVELS.forEach((lvl, i) => {
    const rank = i + 1, pts = points(rank);
    // Verifier counts as a completion (like Pointercrate)
    add(lvl.verifier, { level: lvl.name, rank, pts, video: lvl.verificationVideo, date: "", verified: true });
    (lvl.records || []).forEach(r =>
      add(r.player, { level: lvl.name, rank, pts, video: r.video, date: r.date, verified: false })
    );
  });
  return players;
}

/* ---------- pages ---------- */

let listFilter = "";   // remembers the difficulty filter while you browse

function renderList() {
  const rows = LEVELS
    .map((lvl, i) => ({ lvl, rank: i + 1 }))
    .filter(x => !listFilter || x.lvl.difficulty === listFilter)
    .map(({ lvl, rank }, n) => `
    <a class="row" href="#/level/${rank}" style="--i:${Math.min(n, 12)}">
      <div class="rank">#${rank}</div>
      <img class="thumb" src="${thumb(lvl.verificationVideo)}" alt="">
      <div class="info">
        <h3>${esc(lvl.name)} ${diffBadge(lvl.difficulty)}</h3>
        <div class="meta">by ${esc(lvl.creator)} · verified by ${esc(lvl.verifier)}</div>
        <div class="pts">${fmt(points(rank))} pts · ${(lvl.records || []).length + 1} completions</div>
      </div>
    </a>`).join("");

  app.innerHTML = `
    <div class="filter">
      <label>Difficulty
        <select id="diff-filter">
          <option value="">All</option>
          ${DIFFICULTIES.map(t => `<option value="${esc(t.name)}" ${t.name === listFilter ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
        </select>
      </label>
    </div>
    ${rows || "<p class='meta'>No levels here yet.</p>"}`;
  document.getElementById("diff-filter").addEventListener("change", e => {
    listFilter = e.target.value;
    renderList();
  });
}

function renderLevel(rank) {
  const lvl = LEVELS[rank - 1];
  if (!lvl) return renderNotFound();
  const recs = [...(lvl.records || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  app.innerHTML = `
    <a class="back" href="#/">← Back to list</a>
    <h2>#${rank} ${esc(lvl.name)} ${diffBadge(lvl.difficulty)}</h2>
    <div class="meta">
      by ${esc(lvl.creator)} · verified by
      <a href="#/player/${encodeURIComponent(lvl.verifier)}">${esc(lvl.verifier)}</a>
      ${lvl.levelId ? " · ID: " + esc(lvl.levelId) : ""}
      · ${fmt(points(rank))} pts
    </div>
    ${embed(lvl.verificationVideo)}
    <h3>Records</h3>
    <table class="records">
      <tr><th>Player</th><th>Date</th><th>Video</th></tr>
      ${recs.map(r => `
        <tr>
          <td><a href="#/player/${encodeURIComponent(r.player)}">${esc(r.player)}</a></td>
          <td>${esc(r.date)}</td>
          <td>${ytId(r.video) ? `<a href="https://youtu.be/${ytId(r.video)}" target="_blank" rel="noopener">Watch</a>` : "-"}</td>
        </tr>`).join("") || "<tr><td colspan='3'>No records yet besides the verification.</td></tr>"}
    </table>`;
}

function renderLeaderboard() {
  const players = buildPlayers();
  const sorted = Object.entries(players).sort((a, b) => b[1].points - a[1].points);
  app.innerHTML = `
    <h2>Leaderboard</h2>
    <table class="board">
      <tr><th>#</th><th>Player</th><th>Points</th><th>Completions</th></tr>
      ${sorted.map(([name, p], i) => `
        <tr class="${i < 3 ? "top" + (i + 1) : ""}">
          <td>${i + 1}</td>
          <td><a href="#/player/${encodeURIComponent(name)}">${esc(name)}</a></td>
          <td>${fmt(p.points)}</td>
          <td>${p.completions.length}</td>
        </tr>`).join("")}
    </table>`;
}

function renderPlayer(name) {
  const p = buildPlayers()[name];
  if (!p) return renderNotFound();
  const done = [...p.completions].sort((a, b) => a.rank - b.rank);
  app.innerHTML = `
    <a class="back" href="#/leaderboard">← Back to leaderboard</a>
    <h2>${esc(name)}</h2>
    <div class="meta">${fmt(p.points)} points · ${done.length} completions</div>
    <table class="records">
      <tr><th>Rank</th><th>Level</th><th>Points</th><th>Video</th></tr>
      ${done.map(c => `
        <tr>
          <td>#${c.rank}</td>
          <td><a href="#/level/${c.rank}">${esc(c.level)}</a>${c.verified ? " (verifier)" : ""}</td>
          <td>${fmt(c.pts)}</td>
          <td>${ytId(c.video) ? `<a href="https://youtu.be/${ytId(c.video)}" target="_blank" rel="noopener">Watch</a>` : "-"}</td>
        </tr>`).join("")}
    </table>`;
}


/* ---------- submit page: builds a snippet players copy and send to the list owner ----------
   Two modes: "existing" (completion of a level already listed) and "new" (level not on the list yet). */
function renderSubmit() {
  app.innerHTML = `
    <h2>Submit</h2>
    <p class="meta">Fill this in, copy the box at the bottom, and send it to the list owner.</p>
    <form id="submit-form" class="submit">
      <label>What are you submitting?
        <select id="sub-type">
          <option value="existing">A completion of a level on the list</option>
          <option value="new">A new level that isn't on the list yet</option>
        </select>
      </label>

      <label>Your name (same spelling as the leaderboard)
        <input id="sub-player">
      </label>

      <!-- shown only for mode "existing" -->
      <div id="grp-existing" class="submit">
        <label>Level
          <select id="sub-level">
            ${LEVELS.map((l, i) => `<option value="${i}">#${i + 1} ${esc(l.name)}</option>`).join("")}
          </select>
        </label>
        <label>Date completed
          <input id="sub-date" type="date">
        </label>
      </div>

      <!-- shown only for mode "new" -->
      <div id="grp-new" class="submit" hidden>
        <label>Level name
          <input id="sub-name">
        </label>
        <label>Level creator
          <input id="sub-creator">
        </label>
        <label>Difficulty
          <select id="sub-diff">
            ${DIFFICULTIES.map(t => `<option>${esc(t.name)}</option>`).join("")}
          </select>
        </label>
        <label>In-game level ID (optional)
          <input id="sub-levelid">
        </label>
      </div>

      <label id="lbl-video">YouTube link of your completion
        <input id="sub-video" placeholder="https://youtu.be/...">
      </label>
    </form>
    <p id="sub-warn" class="warn"></p>
    <h3>Copy this and send it</h3>
    <textarea id="sub-out" readonly rows="10"></textarea>
    <button id="sub-copy" type="button">Copy</button>`;

  const $ = id => document.getElementById(id);

  // default the date to today (local time)
  const d = new Date();
  $("sub-date").value =
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  function update() {
    const isNew = $("sub-type").value === "new";
    $("grp-existing").hidden = isNew;
    $("grp-new").hidden = !isNew;

    const player = $("sub-player").value.trim();
    const video = $("sub-video").value.trim();
    const id = ytId(video);
    $("sub-warn").textContent = video && !id ? "That doesn't look like a valid YouTube link." : "";

    // JSON.stringify adds quotes and escapes anything weird in names
    if (isNew) {
      $("lbl-video").firstChild.textContent = "YouTube link of the verification / your run";
      $("sub-out").value =
`NEW LEVEL SUBMISSION
Add this block to LEVELS in data.js, in the spot where it should rank:
{
  name: ${JSON.stringify($("sub-name").value.trim())},
  creator: ${JSON.stringify($("sub-creator").value.trim())},
  difficulty: ${JSON.stringify($("sub-diff").value)},
  levelId: ${JSON.stringify($("sub-levelid").value.trim())},
  verifier: ${JSON.stringify(player)},
  verificationVideo: ${JSON.stringify(id || video)},
  records: []
},`;
    } else {
      $("lbl-video").firstChild.textContent = "YouTube link of your completion";
      const idx = Number($("sub-level").value);
      $("sub-out").value =
`COMPLETION SUBMISSION
Level: #${idx + 1} ${LEVELS[idx].name}
Add this line to that level's "records" in data.js:
{ player: ${JSON.stringify(player)}, video: ${JSON.stringify(id || video)}, date: ${JSON.stringify($("sub-date").value)} },`;
    }
  }

  $("submit-form").addEventListener("input", update);
  $("submit-form").addEventListener("submit", e => e.preventDefault());   // never reload the page
  $("sub-copy").addEventListener("click", async () => {
    update();
    try { await navigator.clipboard.writeText($("sub-out").value); }
    catch { $("sub-out").select(); document.execCommand("copy"); }   // fallback for older browsers
    $("sub-copy").textContent = "Copied!";
    setTimeout(() => ($("sub-copy").textContent = "Copy"), 1500);
  });
  update();
}

function renderNotFound() {
  app.innerHTML = "<p>Page not found. <a href='#/'>Back to list</a></p>";
}

/* ---------- router: picks a page based on the part after # in the URL ---------- */
function renderRoute() {
  const [, page, arg] = location.hash.split("/");   // "#/level/3" -> page="level", arg="3"
  if (!page) return renderList();
  if (page === "level") return renderLevel(Number(arg));
  if (page === "leaderboard") return renderLeaderboard();
  if (page === "submit") return renderSubmit();
  if (page === "player") return renderPlayer(decodeURIComponent(arg || ""));
  renderNotFound();
}
function route() {
  // replay the fade-in animation on every page change
  app.classList.remove("page"); void app.offsetWidth; app.classList.add("page");
  renderRoute();
  // highlight the current nav link (level pages count as "List", player pages as "Leaderboard")
  const page = location.hash.split("/")[1] || "";
  const key = { level: "", player: "leaderboard" }[page] ?? page;
  document.querySelectorAll("nav a").forEach(l =>
    l.classList.toggle("active", l.getAttribute("href").split("/")[1] === key));
}
window.addEventListener("hashchange", route);
route();
