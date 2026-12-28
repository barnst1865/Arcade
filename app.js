"use strict";
/* The Arcade: draws whatever is in games.js. */

const $ = (id) => document.getElementById(id);
const PHONE = { yes: "Phone or computer", partly: "Best on a computer", no: "Computer only" };
let current = 0; // the game at the front of the stage
let open = null; // the game on the card, if a card is open
let shot = 0; // which of its pictures is showing

// ---------- build the stage and the list ----------
GAMES.forEach((game, i) => {
  const flip = document.createElement("button");
  flip.className = "flip";
  const img = new Image();
  img.src = game.shots[0].src;
  img.alt = "";
  img.draggable = false;
  flip.append(img);
  flip.addEventListener("click", () => (i === current ? showCard(i) : goTo(i)));
  $("stage").append(flip);

  const li = document.createElement("li");
  const row = document.createElement("button");
  row.className = "row";
  const name = document.createElement("b");
  name.textContent = game.name;
  const line = document.createElement("small");
  line.textContent = game.tagline;
  const where = document.createElement("small");
  where.textContent = PHONE[game.phone];
  row.append(name, line, where);
  row.addEventListener("click", () => { goTo(i); showCard(i); });
  li.append(row);
  $("list").append(li);
});
const flips = [...document.querySelectorAll(".flip")];
const rows = [...document.querySelectorAll(".row")];

// ---------- flipping through the games ----------
function goTo(i) {
  const n = GAMES.length;
  current = ((i % n) + n) % n;
  flips.forEach((flip, k) => {
    // how many places left (-) or right (+) of the front, going the short way round
    let d = (((k - current) % n) + n) % n;
    if (d > n / 2) d -= n;
    const far = Math.abs(d), side = Math.sign(d);
    flip.style.setProperty("--x", far ? side * (50 + far * 16) + "%" : "0%");
    flip.style.setProperty("--z", -far * 190 + "px");
    flip.style.setProperty("--r", -side * 52 + "deg");
    flip.style.setProperty("--dim", far ? 0.3 + far * 0.12 : 0);
    flip.style.zIndex = 50 - far;
    // hide what is too far away, and the one straight behind when it could be on either side
    flip.classList.toggle("away", far > 2 || (far > 1 && far === n / 2));
    flip.tabIndex = far ? -1 : 0;
    flip.setAttribute("aria-hidden", far ? "true" : "false");
    flip.setAttribute("aria-label", "Open " + GAMES[k].name);
  });
  rows.forEach((row, k) => row.setAttribute("aria-current", k === current ? "true" : "false"));
  // keep the picked row in view inside the list, without moving the page
  const list = $("list").parentElement, li = rows[current].parentElement;
  if (li.offsetTop - list.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop - list.offsetTop;
  else if (li.offsetTop - list.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop - list.offsetTop + li.offsetHeight - list.clientHeight;
  $("lcdName").textContent = GAMES[current].name;
  $("lcdLine").textContent = GAMES[current].tagline;
}
$("prev").addEventListener("click", () => goTo(current - 1));
$("next").addEventListener("click", () => goTo(current + 1));
$("lcd").addEventListener("click", () => showCard(current));

// ---------- the card ----------
function showCard(i) {
  open = GAMES[i];
  $("cardName").textContent = open.name;
  $("desc").textContent = open.description;
  $("phoneNote").textContent = open.phoneNote;
  $("card").dataset.phone = open.phone;
  $("play").href = open.url;
  $("play").innerHTML = "<span>Play</span>";
  $("play").setAttribute("aria-label", "Play " + open.name);
  showShot(0);
  showStatus(open);
  if (!$("card").open) $("card").showModal();
  $("play").focus({ focusVisible: false });
  $("card").scrollTop = 0;
  if (location.hash !== "#" + open.id) history.replaceState(null, "", "#" + open.id);
}
function showShot(i) {
  const n = open.shots.length;
  shot = ((i % n) + n) % n;
  $("shot").src = open.shots[shot].src;
  $("shot").alt = open.shots[shot].alt;
  $("shotCount").textContent = shot + 1 + "/" + n;
  $("shotPrev").hidden = $("shotNext").hidden = $("shotCount").hidden = n < 2;
}
$("shotPrev").addEventListener("click", () => showShot(shot - 1));
$("shotNext").addEventListener("click", () => showShot(shot + 1));
$("close").addEventListener("click", () => $("card").close());
$("card").addEventListener("click", (e) => { if (e.target === $("card")) $("card").close(); }); // a click outside the window
$("card").addEventListener("close", () => { open = null; history.replaceState(null, "", location.pathname + location.search); });

// ---------- is the game online yet? ----------
// Asks each game's site once. Only a clear "nothing here" hides the Play button:
// if the check fails for any other reason, Play stays.
async function check(game) {
  try {
    const res = await fetch(game.url, { method: "HEAD", cache: "no-store" });
    game.offline = res.status === 404;
  } catch (e) {
    // A live github.io site always lets other pages check on it. GitHub's "there isn't
    // a site here" page doesn't, so being refused while GitHub itself answers means
    // the game isn't switched on.
    game.offline = new URL(game.url).hostname.endsWith(".github.io") &&
      await fetch(game.url, { method: "HEAD", mode: "no-cors", cache: "no-store" }).then(() => true, () => false);
  }
  if (open === game) showStatus(game);
}
function showStatus(game) {
  $("play").hidden = game.offline === true;
  $("soon").hidden = game.offline !== true;
}

// ---------- keyboard and swipes ----------
addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const step = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
  if (!step) return;
  e.preventDefault();
  if (open) showShot(shot + step);
  else {
    const onStage = document.activeElement?.classList.contains("flip");
    goTo(current + step);
    if (onStage) flips[current].focus();
  }
});
function swipe(el, go) {
  let x = null, moved = false;
  el.addEventListener("pointerdown", (e) => { x = e.clientX; moved = false; });
  addEventListener("pointerup", (e) => {
    if (x === null) return;
    const dx = e.clientX - x;
    x = null;
    if (Math.abs(dx) > 40) { moved = true; go(dx < 0 ? 1 : -1); }
  });
  addEventListener("pointercancel", () => (x = null));
  // a swipe is not a click
  el.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
}
swipe($("stage"), (d) => goTo(current + d));
swipe($("viewer"), (d) => showShot(shot + d));

// ---------- start ----------
function fromLink() { // arcade.example/#deadweight opens that card
  const i = GAMES.findIndex((g) => "#" + g.id === location.hash);
  if (i >= 0) { goTo(i); showCard(i); }
}
goTo(0);
fromLink();
addEventListener("hashchange", fromLink);
GAMES.forEach(check);
