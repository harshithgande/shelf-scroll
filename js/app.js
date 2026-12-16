"use strict";
/* ---------- Content lookups ---------- */
const EP = Object.fromEntries(EPISODES.map(e => [e.id, e]));
const DEB = Object.fromEntries(DEBATES.map(d => [d.id, d]));
const screens = e => e.panels.length + 1;                         // the cover counts as a screen
const minutes = e => Math.max(1, Math.round(JSON.stringify(e.panels).split(/\s+/).length / 160));

/* ---------- Saved state ---------- */
const KEY = "shelf-scroll-v2";
const DAY = 864e5;
const GAPS = [0, 1, 3, 7, 16, 35];            // days until a question comes back, by level
const FIRST_RECALL = 3;                        // cards between finishing an episode and being asked about it
const GOAL = 3;                                // episodes a day
const RHYTHM = ["ep", "ep", "recall", "ep", "debate", "recall", "ep", "left", "recall"];

const blank = () => ({ step: 0, feed: null, eps: {}, recall: {}, tasks: {}, debates: {}, saved: [], days: {}, rate: 1, mix: false, vol: 1.5 });
let state = blank();
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { /* start fresh */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep going */ } };

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => (state.days[dayKey()] ??= { eps: [], recalled: 0, tasks: 0, goal: false });
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const isDone = id => !!state.eps[id]?.done;

/* ---------- Choosing the next card ---------- */
const $ = id => document.getElementById(id);
const feedEl = $("feed");
let turn = 0;
let askedAbout = new Set();                    // challenges already followed up on this visit

const inFeed = (e, f = state.feed || "all") => f === "all" || e.book === f || e.topic === f;
const pick = list => list[Math.floor(Math.random() * list.length)];
const placed = () => [...feedEl.children].map(el => el.dataset);
const recent = n => new Set(placed().slice(-n).map(d => d.ep || d.id));

function mixed(list) {                         // avoid the same book twice in a row when there's a choice
  const last = feedEl.lastElementChild?.dataset.book;
  const other = list.filter(e => e.book !== last);
  return pick(other.length ? other : list);
}
function isDue(key) {
  const r = state.recall[key];
  return r && (r.level === 0 ? state.step - r.step >= FIRST_RECALL : r.due <= Date.now());
}

const choose = {
  ep(pool) {
    const queued = new Set(placed().map(d => d.id));
    const fresh = {};                          // the first unseen episode of each book, so they run in order
    for (const e of pool) if (!state.eps[e.id] && !queued.has(e.id)) fresh[e.book] ??= e;
    let list = Object.values(fresh);
    if (!list.length) {                        // then the covers that got swiped past
      const skip = recent(8);
      list = pool.filter(e => !isDone(e.id) && !state.eps[e.id]?.at && !skip.has(e.id));
    }
    return list.length && { as: "ep", id: mixed(list).id };
  },
  left(pool) {                                 // episodes opened but not finished
    const skip = recent(5);
    const list = pool.filter(e => state.eps[e.id]?.at > 0 && !isDone(e.id) && !skip.has(e.id));
    return list.length && { as: "left", id: pick(list).id };
  },
  recall(pool) {
    const skip = recent(3);
    const list = pool.flatMap(e => [`${e.id}:0`, `${e.id}:1`]).filter(k => isDue(k) && !skip.has(k) && !skip.has(k.split(":")[0]))
      .sort((a, b) => state.recall[b].level - state.recall[a].level || state.recall[a].step - state.recall[b].step);
    return list.length && { as: "recall", id: list[0] };
  },
  debate() {
    const queued = new Set(placed().map(d => d.id)), f = state.feed || "all";
    const list = DEBATES.filter(d => !state.debates[d.id] && !queued.has(d.id) && (f === "all" || d.topic === f || d.a[0] === f || d.b[0] === f));
    return list.length && { as: "debate", id: pick(list).id };
  },
  again(pool) {                                // everything's finished: bring back whatever was read longest ago
    const skip = recent(Math.min(6, pool.length - 1));
    const list = pool.filter(e => !skip.has(e.id)).sort((a, b) => (state.eps[a.id]?.done || 0) - (state.eps[b.id]?.done || 0));
    const e = pick(list.slice(0, 3));
    return turn % 2 ? { as: "recall", id: `${e.id}:${turn % 4 > 1 ? 0 : 1}` } : { as: "ep", id: e.id };
  },
};

function nextCard() {
  if (turn >= 1) {                             // ask about challenges taken on an earlier day
    const open = Object.entries(state.tasks).find(([id, t]) => EP[id] && t.status === "taken" && t.day !== dayKey() && !askedAbout.has(id));
    if (open) { askedAbout.add(open[0]); return { as: "checkin", id: open[0] }; }
  }
  const t = state.days[dayKey()];
  if (t && t.eps.length >= GOAL && !t.goal) { t.goal = true; save(); return { as: "goal", id: "goal" }; }
  const pool = EPISODES.filter(e => inFeed(e));
  for (const kind of [RHYTHM[turn % RHYTHM.length], "ep", "left", "recall", "debate", "again"]) {
    const got = choose[kind](pool);
    if (got) return got;
  }
}

function followUp(id) {                        // what the cliffhanger at the end of an episode points to
  const e = EP[id], mates = EPISODES.filter(x => x.book === e.book), i = mates.indexOf(e);
  const inBook = [...mates.slice(i + 1), ...mates.slice(0, i)].find(x => !isDone(x.id));
  return inBook || EPISODES.find(x => x.topic === e.topic && !isDone(x.id) && x.id !== id) || EPISODES.find(x => !isDone(x.id) && x.id !== id);
}

/* ---------- Drawing cards ---------- */
const ICON = {
  save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.6L6 21z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l8 8-8 8"/></svg>',
};
const order = n => [...Array(n).keys()].map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

const SCREEN = {
  cover: e => `${drawPic(e.id)}<div class="text"><h2>${esc(e.title)}</h2><p class="hook">${esc(e.hook)}</p>
      <button class="big fill open" data-act="next">Open the story</button><span class="len">${screens(e) - 1} taps, about ${minutes(e)} min</span></div>`,
  say: (e, p) => `${drawVisual(p.v)}<p class="say">${rich(p.t)}</p>`,
  ask: (e, p, el) => {
    const got = el.picks;
    return `<div class="text mid"><p class="kind">Take a guess</p><h2 class="q">${esc(p.q)}</h2>
      <div class="opts">${(el.order ??= order(p.opts.length)).map(i => `<button data-act="guess" data-i="${i}" ${got == null ? "" : "disabled"}
        class="${got == null ? "" : i === p.best ? "right" : i === got ? "wrong" : ""}">${esc(p.opts[i])}</button>`).join("")}</div>
      <p class="note" ${got == null ? "hidden" : ""}>${got === p.best ? "<b>Got it.</b> " : "<b>Not quite.</b> "}${esc(p.why)}</p></div>`;
  },
  how: (e, p) => `<div class="text mid"><p class="kind">How to do it</p><h2 class="q">${esc(p.h)}</h2>
      <ol class="steps">${p.steps.map((s, i) => `<li style="--i:${i}">${rich(s)}</li>`).join("")}</ol></div>`,
  real: (e, p) => `<div class="text mid"><p class="kind">Is it true?</p><p class="say">${rich(p.t)}</p></div>`,
  dare: (e, p) => {
    const t = state.tasks[e.id], n = followUp(e.id);
    return `<div class="text mid"><p class="kind">Try it in real life</p><h2 class="q">${esc(p.h)}</h2><p class="say">${esc(p.t)}</p>
      ${t ? `<p class="note">${t.status === "done" ? "You did this one." : "It's on your list. I'll ask how it went tomorrow."}</p>`
        : `<button class="big" data-act="take">I'll do it</button>`}</div>
      ${n ? `<button class="teaser" data-act="more" data-go="${n.id}" style="--bg:${BOOKS[n.book].bg};--ink:${BOOKS[n.book].ink};--pop:${BOOKS[n.book].pop}">
        ${drawPic(n.id)}<span><small>${n.book === e.book ? "Next in this book" : "Up next"}</small><b>${esc(n.title)}</b></span>${ICON.next}</button>` : ""}`;
  },
};

function drawEpisode(el) {                     // redraws whichever screen the episode is on
  const e = EP[el.dataset.id], at = el.at, p = at ? e.panels[at - 1] : { kind: "cover" };
  el.querySelector(".stage").innerHTML = (el.resumed ? '<p class="resumed">You left off here</p>' : "")
    + `<div class="screen ${p.kind}">${SCREEN[p.kind](e, p, el)}</div>`;
  el.querySelectorAll(".segs i").forEach((s, i) => s.classList.toggle("on", i <= at));
  const next = el.querySelector(".go");
  next.hidden = !at;                           // the cover has its own button
  next.disabled = p.kind === "ask" && el.picks == null;
  next.setAttribute("aria-label", at === e.panels.length ? "Next card" : "Next screen");
  el.resumed = false;
}

const foot = (title, sub, extra = "") => `<footer><p><b>${esc(title)}</b><span>${esc(sub)}</span></p>${extra}</footer>`;

const DRAW = {
  ep(el, id) {
    const e = EP[id];
    el.at = el.dataset.as === "left" ? state.eps[id].at : 0;
    el.resumed = el.at > 0;
    el.innerHTML = `<div class="col"><div class="segs" aria-hidden="true">${"<i></i>".repeat(screens(e))}</div>
      <div class="stage" aria-live="polite"></div>
      ${foot(BOOKS[e.book].title, e.where, `<button class="icon save" data-act="save" aria-pressed="${state.saved.includes(id)}" aria-label="Save this episode">${ICON.save}</button>
        <button class="icon go" data-act="next">${ICON.next}</button>`)}</div>`;
    drawEpisode(el);
  },
  recall(el, key) {
    const [id, n] = key.split(":"), e = EP[id], [q, a] = e.recalls[n];
    el.innerHTML = `<div class="col"><div class="text mid"><p class="kind">Do you remember?</p><h2 class="q">${esc(q)}</h2>
      <button class="big" data-act="reveal">Show the answer</button>
      <div class="answer" hidden><p>${esc(a)}</p>
        <div class="pair"><button class="big" data-act="forgot">Forgot it</button><button class="big fill" data-act="knew">Knew it</button></div>
        <p class="note" hidden></p><button class="plain" data-act="more" data-go="${id}">Reread the story</button></div></div>
      ${foot(BOOKS[e.book].title, e.title)}</div>`;
  },
  debate(el, id) {
    const d = DEB[id], side = k => { const [book, pos, why] = d[k], b = BOOKS[book];
      return `<button class="side" data-act="side" data-k="${k}" style="--bg:${b.bg};--ink:${b.ink}"><small>${esc(b.author)}</small><b>${esc(pos)}</b><span hidden>${rich(why)}</span></button>`; };
    el.innerHTML = `<div class="col"><p class="kind">Your books disagree. Pick a side</p><h2 class="q">${esc(d.q)}</h2>
      <div class="sides">${side("a")}${side("b")}</div><p class="say land" hidden>${rich(d.land)}</p></div>`;
  },
  checkin(el, id) {
    const e = EP[id], p = e.panels.at(-1);
    el.innerHTML = `<div class="col"><div class="text mid"><p class="kind">You said you'd do this</p><h2 class="q">${esc(p.h)}</h2><p class="say">${esc(p.t)}</p>
      <div class="pair"><button class="big" data-act="notyet">Not yet</button><button class="big fill" data-act="did">I did it</button></div>
      <button class="plain" data-act="drop">Drop this one</button><p class="note" hidden></p></div>${foot(BOOKS[e.book].title, e.title)}</div>`;
  },
  goal(el) {
    const s = streak();
    el.innerHTML = `<div class="col"><div class="text mid"><h2>That's your ${GOAL} for today.</h2>
      <p class="say">${s > 1 ? `${s} days in a row. ` : ""}Without scrolling back, which of these could you tell a friend tonight?</p>
      <ul class="told">${today().eps.map(id => `<li>${esc(EP[id].title)}</li>`).join("")}</ul>
      <p class="say">This is a good place to stop. The feed will still be here if you don't.</p></div></div>`;
  },
};
DRAW.left = DRAW.ep;

const THEME = {
  recall: b => [b.ink, b.bg], checkin: b => [b.ink, b.bg],
  debate: () => ["#17171a", "#f6f6f7"], goal: () => ["#f6f6f7", "#17171a"],
};

function makeCard({ as, id }) {
  const el = document.createElement("article"), ep = EP[id.split(":")[0]], b = BOOKS[ep?.book];
  const [bg, ink] = THEME[as] ? THEME[as](b) : [b.bg, b.ink];
  el.className = `card ${as === "left" ? "ep" : as}`;
  Object.assign(el.dataset, { id, as, book: ep?.book || "", ep: ep?.id || id });
  el.style.cssText = `--bg:${bg};--ink:${ink};--pop:${b?.pop || ink};--on:${b?.on || bg}`;
  el.theme = [bg, ink];
  DRAW[as](el, id);
  watcher.observe(el);
  return el;
}
function addCard() { feedEl.append(makeCard(nextCard())); turn++; }

function putNext(after, id) {                  // place one episode directly after this card and go there
  for (let el = after.nextElementSibling; el;) { const n = el.nextElementSibling; if (el.dataset.id === id) el.remove(); el = n; }
  const el = makeCard({ as: "ep", id });
  after.after(el);
  return el;
}

/* ---------- Seeing cards ---------- */
const counted = new WeakSet();
let active = null;
const watcher = new IntersectionObserver(list => { for (const x of list) if (x.isIntersecting) showCard(x.target); }, { root: feedEl, threshold: 0.6 });

function showCard(el) {
  if (!el.isConnected) return;
  const fresh = active !== el, [bg, ink] = el.theme, book = BOOKS[el.dataset.book];
  active = el;
  const page = document.documentElement.style;   // colours for the top bar and the read-aloud marks
  page.setProperty("--page", bg); page.setProperty("--mark", book?.pop || "#ffd84d"); page.setProperty("--on-mark", book?.on || "#17171a");
  $("bar").style.color = ink;
  document.body.style.background = bg;
  document.querySelector('meta[name="theme-color"]').content = bg;
  if (!$("picker").open && !counted.has(el)) countCard(el);
  const left = feedEl.children.length - [...feedEl.children].indexOf(el);
  for (let i = left; i < 3; i++) addCard();
  if (fresh) Listen.read();
}
function countCard(el) {
  counted.add(el);
  state.step++;
  if (el.dataset.as === "ep") state.eps[el.dataset.id] ??= { at: 0 };
  save();
}
function showToday() {
  const n = state.days[dayKey()]?.eps.length || 0;
  $("todayCount").innerHTML = n <= GOAL
    ? `<span class="pips">${[...Array(GOAL).keys()].map(i => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span><span class="sr">${n} of ${GOAL} episodes today. Open your progress.</span>`
    : `${n} today`;
}

/* ---------- Moving through an episode ---------- */
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const glide = el => el?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" });

function turnTo(el, dir) {
  const e = EP[el.dataset.id], at = el.at;
  if (dir > 0 && at && e.panels[at - 1].kind === "ask" && el.picks == null) return nudge(el);
  if (dir > 0 && at === e.panels.length) return glide(el.nextElementSibling);
  if (dir < 0 && at === 0) return;
  el.at = at + dir;
  const s = (state.eps[e.id] ??= { at: 0 });
  if (el.at > s.at) s.at = el.at;
  if (el.at === e.panels.length && !s.done) finish(e.id, s);
  save();
  drawEpisode(el);
  Listen.read();
}
function nudge(el) {
  const o = el.querySelector(".opts");
  o.classList.remove("nudge"); void o.offsetWidth; o.classList.add("nudge");
}
function finish(id, s) {
  s.done = Date.now();
  const t = today();
  if (!t.eps.includes(id)) t.eps.push(id);
  state.recall[`${id}:0`] ??= { level: 0, step: state.step, due: 0 };
  state.recall[`${id}:1`] ??= { level: 0, step: state.step + 5, due: 0 };
  showToday();
}

/* ---------- Buttons ---------- */
function settle(el, text) {
  const note = el.querySelector(".note");
  note.textContent = text; note.hidden = false;
  $("live").textContent = text;
  save();
}
const lock = el => el.querySelectorAll(".pair button, .plain[data-act=drop]").forEach(b => (b.disabled = true));
const inDays = n => (n === 1 ? "tomorrow" : `in ${n} days`);

const ACT = {
  next: el => turnTo(el, 1),
  guess(el, id, btn) { el.picks = +btn.dataset.i; drawEpisode(el); el.querySelector(".screen").classList.add("still"); Listen.read(); },
  save(el, id) {
    const on = !state.saved.includes(id);
    state.saved = on ? [...state.saved, id] : state.saved.filter(x => x !== id);
    feedEl.querySelectorAll(`[data-id="${id}"] .save`).forEach(b => { b.setAttribute("aria-pressed", on); b.classList.toggle("pop", on); });
    $("live").textContent = on ? "Saved. The steps are in your playbook." : "Removed from your playbook";
    save();
  },
  take(el, id) { state.tasks[id] = { status: "taken", day: dayKey() }; save(); drawEpisode(el); el.querySelector(".screen").classList.add("still"); },
  more(el, id, btn) { glide(putNext(el, btn.dataset.go)); },
  reveal(el, key, btn) {
    btn.hidden = true;
    const box = el.querySelector(".answer");
    box.hidden = false;
    box.querySelector("[data-act=knew]").focus({ preventScroll: true });
    $("live").textContent = box.querySelector("p").textContent;
    Listen.read();
  },
  knew(el, key, btn) {
    const r = (state.recall[key] ??= { level: 0, step: state.step, due: 0 });
    if (r.level === 0 || r.due <= Date.now()) {
      r.level = Math.min(r.level + 1, GAPS.length - 1);
      r.due = Date.now() + GAPS[r.level] * DAY - DAY / 4;   // a little early, so "tomorrow" works in the morning
    }
    today().recalled++;
    lock(el); btn.classList.add("picked");
    settle(el, `Nice. I'll ask again ${inDays(Math.max(1, Math.round((r.due - Date.now()) / DAY)))}.`);
  },
  forgot(el, key, btn) {
    state.recall[key] = { level: 0, step: state.step, due: 0 };
    lock(el); btn.classList.add("picked");
    settle(el, "No problem. It'll come back in a few cards.");
  },
  side(el, id, btn) {
    if (state.debates[id] && el.classList.contains("open")) return;
    state.debates[id] = btn.dataset.k;
    el.classList.add("open");
    btn.classList.add("picked");
    el.querySelector(".kind").textContent = "Here's the case for each";
    el.querySelectorAll(".side span, .land").forEach(x => (x.hidden = false));
    save();
    Listen.read();
  },
  did(el, id, btn) {
    state.tasks[id] = { status: "done", day: dayKey() };
    today().tasks++;
    lock(el); btn.classList.add("picked");
    settle(el, "That's worth more than anything you read today.");
  },
  notyet(el, id, btn) {
    state.tasks[id].day = dayKey();
    lock(el); btn.classList.add("picked");
    settle(el, "Still on your list. I'll ask again tomorrow.");
  },
  drop(el, id) { delete state.tasks[id]; lock(el); settle(el, "Dropped."); },
};

/* ---------- Touch, mouse, keys ---------- */
let from = null, swiped = false;
feedEl.addEventListener("pointerdown", e => { from = { x: e.clientX, y: e.clientY }; swiped = false; });
feedEl.addEventListener("pointerup", e => {
  const el = e.target.closest(".card.ep");
  if (!el || !from) return;
  const dx = e.clientX - from.x, dy = e.clientY - from.y;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; turnTo(el, dx < 0 ? 1 : -1); }
});
feedEl.addEventListener("click", e => {
  if (swiped) { swiped = false; return; }
  const btn = e.target.closest("button"), el = e.target.closest(".card");
  if (!el) return;
  if (btn) { if (btn.dataset.act && !btn.disabled) ACT[btn.dataset.act](el, el.dataset.id, btn); return; }
  if (!e.target.closest(".stage")) return;     // tap the right side to go on, the left edge to go back
  const box = el.querySelector(".stage").getBoundingClientRect();
  turnTo(el, (e.clientX - box.left) / box.width < 0.28 ? -1 : 1);
});
addEventListener("keydown", e => {
  if (document.querySelector("dialog[open]") || e.metaKey || e.ctrlKey || e.altKey || !active) return;
  const down = { ArrowDown: 1, PageDown: 1, j: 1, ArrowUp: -1, PageUp: -1, k: -1 }[e.key];
  const side = { ArrowRight: 1, l: 1, ArrowLeft: -1, h: -1 }[e.key] ?? (e.key === " " && !e.target.closest("button") ? 1 : 0);
  if (down) { e.preventDefault(); glide(down > 0 ? active.nextElementSibling : active.previousElementSibling); }
  else if (side) { e.preventDefault(); active.matches(".ep") ? turnTo(active, side) : side > 0 && glide(active.nextElementSibling); }
});

/* ---------- Picking a feed ---------- */
const epsIn = f => EPISODES.filter(e => inFeed(e, f));
const doneIn = f => epsIn(f).filter(e => isDone(e.id)).length;
const feedLabel = f => TOPICS[f] || BOOKS[f]?.title || "Everything";

function startFeed(f) {
  state.feed = f; save();
  turn = 0; active = null;
  watcher.disconnect();
  feedEl.replaceChildren();
  feedEl.scrollTop = 0;
  $("feedName").textContent = feedLabel(f);
  addCard();
  showCard(feedEl.firstElementChild);
}
function drawPicker() {
  const now = state.feed || "all", tall = [88, 94, 84, 78, 91, 100, 96, 82, 90, 86];
  $("shelf").style.setProperty("--books", Math.min(10, Object.keys(BOOKS).length));   // a second shelf starts after ten
  $("shelf").innerHTML = Object.entries(BOOKS).map(([id, b], i) => {
    const d = doneIn(id), n = epsIn(id).length;
    return `<button data-feed="${id}" aria-current="${now === id}" aria-label="${esc(b.title)} by ${esc(b.author)}, ${d} of ${n} episodes finished"
      style="--bg:${b.bg};--ink:${b.ink};--pop:${b.pop};--h:${tall[i % tall.length]}%"><span>${esc(b.title)}</span><i>${[...Array(n).keys()].map(k => `<u class="${k < d ? "on" : ""}"></u>`).join("")}</i></button>`;
  }).join("");
  $("topics").innerHTML = Object.entries(TOPICS).map(([id, name]) => {
    const books = [...new Set(epsIn(id).map(e => e.book))];
    return `<button data-feed="${id}" aria-current="${now === id}"><b>${name}</b><span>${doneIn(id)} of ${epsIn(id).length} episodes finished</span>
      <i>${books.map(b => `<u style="background:${BOOKS[b].bg}"></u>`).join("")}</i></button>`;
  }).join("");
}

/* ---------- Progress and playbook ---------- */
function streak() {
  const ok = n => (state.days[dayKey(daysAgo(n))]?.eps.length || 0) >= 1;
  let n = 0, i = ok(0) ? 0 : 1;
  while (ok(i)) { n++; i++; }
  return n;
}
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

function drawProgress() {
  const week = [6, 5, 4, 3, 2, 1, 0].map(n => ({ d: daysAgo(n), n: state.days[dayKey(daysAgo(n))]?.eps.length || 0 }));
  const top = Math.max(GOAL, ...week.map(w => w.n)), s = streak();
  const taken = Object.entries(state.tasks).filter(([id, t]) => EP[id] && t.status === "taken");
  const did = Object.values(state.tasks).filter(t => t.status === "done").length;
  const solid = Object.values(state.recall).filter(r => r.level > 0).length;
  const list = state.saved.filter(id => EP[id]).reverse();
  $("progressBody").innerHTML = `
    <p class="lead">${s ? `${plural(s, "day")} in a row.` : "Finish one episode today to start a streak."}
      ${solid ? `${plural(solid, "answer")} remembered.` : ""} ${did ? `${plural(did, "challenge")} done in real life.` : ""}</p>
    <div class="week" role="img" aria-label="Episodes finished in the last 7 days: ${week.map(w => w.n).join(", ")}">
      ${week.map(w => `<div><b>${w.n || ""}</b><i style="height:${(w.n / top) * 100}%"></i><span>${w.d.toLocaleDateString(undefined, { weekday: "short" })}</span></div>`).join("")}</div>
    <h2>Your playbook</h2>
    ${list.length ? list.map(id => { const e = EP[id], b = BOOKS[e.book], h = e.panels.find(p => p.kind === "how");
      return `<details style="--bg:${b.bg};--ink:${b.ink}"><summary>${esc(h.h)}</summary><ol class="steps">${h.steps.map(t => `<li>${rich(t)}</li>`).join("")}</ol>
        <p>From "${esc(e.title)}" (${esc(b.title)}, ${esc(e.where)})</p></details>`; }).join("")
      : `<p class="empty">Tap the bookmark on an episode and its step-by-step lands here, ready to use.</p>`}
    <h2>Challenges you took on</h2>
    ${taken.length ? `<ul class="tasks">${taken.map(([id]) => { const p = EP[id].panels.at(-1); return `<li><div><b>${esc(p.h)}</b><p>${esc(p.t)}</p></div><button data-done="${id}">Done</button></li>`; }).join("")}</ul>`
      : `<p class="empty">None right now. Every episode ends with one.</p>`}
    <h2>Episodes finished</h2>
    <div class="meters">${Object.entries(TOPICS).map(([id, name]) => { const k = doneIn(id), n = epsIn(id).length;
      return `<p><span>${name}</span><i><u style="width:${(k / n) * 100}%"></u></i><b>${k}/${n}</b></p>`; }).join("")}</div>
    ${Listen.settings()}
    <p class="fine">Episodes retell the books in new words, with the chapter named so you can read the original. ${Object.values(BOOKS).some(b => b.made) ? "Books you added are written and checked by Claude, which can still get things wrong. " : ""}Money episodes are general education, not personal advice.</p>
    <button class="plain" id="reset">Erase my progress</button>`;
}
$("progress").addEventListener("click", e => {
  const id = e.target.dataset.done;
  if (id) { state.tasks[id] = { status: "done", day: dayKey() }; today().tasks++; save(); drawProgress(); }
  if (e.target.id === "reset" && confirm("Erase your streak, playbook, and everything you've finished? This can't be undone.")) {
    state = blank(); save(); showToday(); startFeed("all"); $("progress").close();
  }
});

/* ---------- Sheets ---------- */
$("openPicker").onclick = () => { Listen.stop(); drawPicker(); $("picker").showModal(); };
$("openProgress").onclick = () => { Listen.stop(); drawProgress(); $("progress").showModal(); };
for (const d of document.querySelectorAll("dialog")) d.addEventListener("click", e => {
  if (e.target === d || e.target.closest("[data-close]")) d.close();
});
$("picker").addEventListener("click", e => {
  const b = e.target.closest("[data-feed]");
  if (b) { startFeed(b.dataset.feed); $("picker").close(); }
});
$("picker").addEventListener("close", () => { if (active && !counted.has(active)) countCard(active); feedEl.focus({ preventScroll: true }); });

/* ---------- Adding a book (only when the app runs from this computer's own server) ---------- */
const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const askServer = (method = "GET", more = {}) => fetch("/__add", { method, ...more, headers: { "X-Shelf": "1", ...more.headers } }).then(r => r.json());

function drawJob(job) {
  const busy = job.running, on = busy || job.done || job.error;
  $("addForm").hidden = !!on; $("addJob").hidden = !on;
  if (!on) return;
  $("addLines").innerHTML = job.lines.map(l => `<li>${esc(l)}</li>`).join("");
  $("addNote").textContent = job.error || (busy ? "This takes a while. You can close this and keep scrolling." : `${job.done.count} new episodes are ready.${job.done.sent ? " They'll be on your phone in a minute or two." : job.done.sent === false ? " They didn't reach your phone, so check your internet and run: npm run live" : ""}`);
  $("addDone").hidden = busy;
  $("addDone").textContent = job.done ? `Read ${job.done.title}` : "Try again";
  $("addDone").onclick = async () => {
    await askServer("DELETE");
    if (!job.done) return drawJob({});
    state.feed = job.done.id; save(); location.reload();
  };
}
let asking = 0;
async function watchJob() {
  clearTimeout(asking);
  const job = await askServer().catch(() => ({ error: "The app's server stopped. Start it again with npm run dev.", lines: [] }));
  if ($("add").open) drawJob(job);
  if (job.running) asking = setTimeout(watchJob, 1500);
  return job;
}
if (local) {
  askServer().then(job => {
    $("openAdd").hidden = !!job.error && !job.lines;        // phones on the same Wi-Fi are turned away
    if (job.running) watchJob();
    if (job.done || (job.error && job.lines)) { $("picker").close(); $("add").showModal(); drawJob(job); }
  }).catch(() => {});
  $("openAdd").onclick = () => { $("picker").close(); $("add").showModal(); watchJob(); };
  $("addForm").file.onchange = e => { $("addName").textContent = e.target.files[0]?.name || "Choose a file"; };
  $("addForm").onsubmit = async e => {
    e.preventDefault();
    const f = e.target, file = f.file.files[0];
    const info = { name: file.name, title: f.elements.title.value, author: f.elements.author.value, count: +f.elements.count.value, phone: f.elements.phone.checked };
    drawJob({ running: true, lines: ["Getting the file"] });
    const job = await askServer("POST", { body: file, headers: { "X-Book": encodeURIComponent(JSON.stringify(info)) } }).catch(() => ({ error: "The upload stopped." }));
    if (job.error) return drawJob({ lines: [], ...job });
    watchJob();
  };
}

/* ---------- Staying up to date (hosted copy) ---------- */
// Browsers keep each file for ten minutes, so after an update a phone can hold a mix of old and new files.
// Each time the app is opened: if the site has changed, fetch every file again, then reload the same link once.
const BUILD = "shelf-scroll-build";
let looked = 0;
async function stayCurrent() {
  if (local || document.hidden || Date.now() - looked < 60e3) return;
  looked = Date.now();
  try {
    const page = location.href.split("#")[0], stamp = r => r.ok && r.headers.get("last-modified");   // the same on every file of one update
    const now = stamp(await fetch(page, { method: "HEAD", cache: "no-store" }));
    if (!now || now === localStorage.getItem(BUILD)) return;
    const fresh = await fetch(page, { cache: "reload" });
    if (stamp(fresh) !== now) return;
    const doc = new DOMParser().parseFromString(await fresh.text(), "text/html");
    const files = [...doc.querySelectorAll("script[src], link[rel=stylesheet]")].map(x => x.getAttribute("src") || x.getAttribute("href")).filter(f => !/^https?:/.test(f));
    const got = await Promise.all(files.map(async f => { const r = await fetch(f, { cache: "reload" }); await r.arrayBuffer(); return stamp(r); }));
    if (got.some(g => g !== now)) return;        // the update is still spreading: try again next time
    localStorage.setItem(BUILD, now);
    if (localStorage.getItem(BUILD) === now) location.reload();   // progress is saved, so nothing is lost
  } catch { /* offline, or storage is off */ }
}
document.addEventListener("visibilitychange", stayCurrent);
addEventListener("pageshow", stayCurrent);

/* ---------- Go ---------- */
if (typeof Listen === "undefined") window.Listen = { read() {}, stop() {}, ready() {}, settings: () => "" };   // an old page with new code still works
Listen.ready();
showToday();
if (!state.feed) { drawPicker(); $("picker").showModal(); }
startFeed(state.feed && (state.feed === "all" || TOPICS[state.feed] || BOOKS[state.feed]) ? state.feed : "all");
window.shelfReady = true;                      // index.html checks this
try { sessionStorage.removeItem("shelf-fix"); } catch { /* storage is off */ }
