/* Reading aloud. Plays the recordings made by record.js, marks the sentence and word being read,
   and turns the page when a screen is finished. It waits at guesses and at the end of an episode. */

const Listen = (() => {
  const A = new Audio(), tags = window.VOICE || {}, marks = window.Highlight && CSS.highlights;
  const READ = ".kind, h2, .hook, .say:not(.screen), .opts button, .steps li, .note, .answer > p, .side small, .side b, .side span, .v-chat p";
  const SILENCE = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";
  let on = false, run = 0, timer = 0, lock = null, talking = false;

  /* Text */
  const cut = window.Intl?.Segmenter && new Intl.Segmenter("en", { granularity: "sentence" });
  function sentences(text) {                   // [start, end] pairs
    const raw = cut ? [...cut.segment(text)].map(s => [s.index, s.index + s.segment.length]) : [...text.matchAll(/[^.!?]+[.!?]*["')\s]*/g)].map(m => [m.index, m.index + m[0].length]);
    const out = [];
    for (const s of raw) {                     // "Mr. Tennent" is one sentence, not two
      const last = out.at(-1);
      if (last && /(^|[\s"(])(Mr|Mrs|Ms|Dr|St|Rev|Jr|Sr|vs|No|Ch)\.\s*$/.test(text.slice(...last))) last[1] = s[1]; else out.push(s);
    }
    return out.filter(([a, b]) => /\w/.test(text.slice(a, b)));
  }

  function parts(card) {                       // what to read on this screen, in order
    const box = card.querySelector(".stage") || card, p = card.matches(".ep") && card.at && EP[card.dataset.id].panels[card.at - 1];
    let pick = [...box.querySelectorAll(READ)].filter(el => !el.closest("[hidden]"));
    if (p?.kind === "ask") pick = pick.filter(el => (card.picks == null ? !el.matches(".note") : el.matches(".note")));
    else pick = pick.filter(el => !el.matches(".note"));
    if (box.querySelector(".answer:not([hidden])")) pick = pick.filter(el => el.closest(".answer"));
    if (card.matches(".debate.open")) pick = pick.filter(el => el.closest(".side") || el.matches(".land"));
    pick.sort((a, b) => a.matches(".v-chat p") - b.matches(".v-chat p"));   // the story first, then the speech bubbles
    return pick.map(el => {
      const nodes = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let text = "";
      while (walk.nextNode()) { nodes.push([text.length, walk.currentNode]); text += walk.currentNode.data; }
      return { nodes, text };
    });
  }
  function range(nodes, from, to) {
    const at = n => { const [start, node] = nodes.findLast(x => x[0] <= n); return [node, Math.min(n - start, node.length)]; };
    const r = new Range();
    r.setStart(...at(from)); r.setEnd(...at(Math.max(from, to - 1))); r.setEnd(r.endContainer, Math.min(r.endOffset + 1, r.endContainer.length));
    return r;
  }
  const mark = (name, r) => { if (marks) r ? CSS.highlights.set(name, new Highlight(r)) : CSS.highlights.delete(name); };
  const unmark = () => { mark("line"); mark("word"); };

  /* Recordings: one per card, with the time of every line and word. voice/<card>-<tag>.m4a and .json */
  const file = (id, ext) => new URL(`voice/${id}-${tags[id]}.${ext}`, document.baseURI).href;
  const times = new Map();
  function timesOf(id) {
    if (!times.has(id)) times.set(id, fetch(file(id, "json")).then(r => (r.ok ? r.json() : Promise.reject(r.status))).catch(e => { times.delete(id); throw e; }));
    return times.get(id);
  }
  const loaded = () => A.readyState ? null : new Promise((ok, no) => { A.addEventListener("loadedmetadata", ok, { once: true }); A.addEventListener("error", no, { once: true }); });

  function hush() { run++; clearTimeout(timer); talking = false; A.pause(); unmark(); }
  function play(list, i, me, done) {           // line i, then the ones after it
    const s = list[i];
    unmark();
    if (!s) { talking = false; A.pause(); return done(); }
    const [start, end, words] = s.clip, lines = sentences(s.text);
    let line = null, word = -1;
    if (A.currentTime < start - .6 || A.currentTime > start + .2) A.currentTime = start;   // usually it's already there
    const step = () => {
      if (me !== run) return;
      const t = A.currentTime;
      if ((t >= end && !A.seeking) || A.ended) { A.ontimeupdate = null; return play(list, i + 1, me, done); }
      let w = -1;
      for (let k = 0; k < words.length && words[k + 2] <= t; k += 4) w = k;
      if (w !== word && w >= 0) {
        word = w;
        const at = words[w], now = lines.find(([a, b]) => at >= a && at < b);
        mark("word", range(s.nodes, at, at + words[w + 1]));
        if (now && now !== line) { line = now; mark("line", range(s.nodes, now[0], now[0] + s.text.slice(...now).trimEnd().length)); }
      }
      return true;
    };
    const frames = () => { if (A.ontimeupdate === step && step()) requestAnimationFrame(frames); };
    A.ontimeupdate = step;                     // keeps going if the screen isn't being drawn
    frames();
  }
  async function begin(card, me) {
    const id = card.dataset.ep;
    try {
      const said = await timesOf(id);
      if (me !== run) return;
      const list = parts(card).map(x => ({ ...x, clip: said[x.text] })).filter(x => x.clip);
      if (!list.length) return;
      if (A.src !== file(id, "m4a")) A.src = file(id, "m4a");
      A.defaultPlaybackRate = A.playbackRate = state.rate || 1;
      await loaded();
      if (me !== run) return;
      if (Math.abs(A.currentTime - list[0].clip[0]) > .2) A.currentTime = list[0].clip[0];
      await A.play();
      if (me !== run) return;
      talking = true;
      play(list, 0, me, () => {
        if (!card.matches(".ep")) return;
        const e = EP[card.dataset.id], waiting = card.at && e.panels[card.at - 1].kind === "ask" && card.picks == null;
        if (!waiting && card.at < e.panels.length) timer = setTimeout(() => me === run && turnTo(card, 1), 350);
      });
    } catch { if (me === run) stop(); }        // no internet, or the browser wants another tap
  }
  function read(now) {                         // start (again) on whatever is on screen
    show();
    if (!on) return;
    hush();
    const me = run, card = active;
    if (!card || !tags[card.dataset.ep]) return;
    if (now) begin(card, me); else timer = setTimeout(() => me === run && begin(card, me), 300);   // a short pause lets quick swipes go by
  }
  async function awake(yes) {                  // keep the screen from going to sleep mid-story
    try { if (yes) lock = await navigator.wakeLock?.request("screen"); else { await lock?.release(); lock = null; } if (lock && !on) awake(false); } catch { /* not available */ }
  }
  function show() {
    const b = $("listen");
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", on ? "Stop reading aloud" : "Read aloud");
    b.disabled = !on && !!active && !tags[active.dataset.ep];   // nothing recorded for this card
  }
  function start() {
    on = true;
    A.src = SILENCE; A.play().catch(() => {});  // phones only allow sound that starts from a tap, so start something now
    read(true); awake(true);
  }
  function stop() { if (!on) return; on = false; hush(); show(); awake(false); }

  /* iPhones only let a website play over another app's music in "ambient" mode, and that mode obeys the silent switch. */
  const phone = navigator.audioSession;
  const mix = () => { try { phone.type = state.mix ? "ambient" : "playback"; } catch { /* not an iPhone */ } };

  /* Choices, on the progress sheet */
  const SPEEDS = [0.85, 1, 1.25, 1.5];
  const settings = () => `<h2>Reading aloud</h2>
    <p class="empty">Tap the speaker at the top of the feed.</p>
    <div class="reading"><label>Speed<select id="rate">${SPEEDS.map(r => `<option value="${r}" ${r === (state.rate || 1) ? "selected" : ""}>${r === 1 ? "Normal" : r + "×"}</option>`).join("")}</select></label>${phone ? `
    <label class="tick"><input type="checkbox" id="mix" ${state.mix ? "checked" : ""}><span>Play over my music<small>Start your music first. While this is on, you'll only hear the voice with silent mode off.</small></span></label>` : ""}</div>`;

  function ready() {
    $("listen").hidden = false;
    mix();
    $("listen").onclick = () => (on ? stop() : start());
    A.addEventListener("pause", () => { if (talking && A.paused && !A.ended) stop(); });   // a call, or headphones pulled out
    $("progress").addEventListener("change", e => {
      if (e.target.id === "rate") state.rate = +e.target.value; else if (e.target.id === "mix") { state.mix = e.target.checked; mix(); } else return;
      save();
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    addEventListener("pagehide", stop);
  }
  return { read, stop, settings, ready };
})();
