/* Reading aloud. Plays the recordings made by record.js, marks the sentence and word being read,
   and turns the page when a screen is finished. It waits at guesses and at the end of an episode. */

const Listen = (() => {
  const tags = window.VOICE || {}, marks = window.Highlight && CSS.highlights;
  const READ = ".kind, h2, .hook, .say:not(.screen), .opts button, .steps li, .note, .answer > p, .side small, .side b, .side span, .v-chat p";
  const SILENCE = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";
  let on = false, run = 0, timer = 0, beat = 0, step = null, lock = null, talking = false;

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

  /* Two ways to make sound. Both can wake (inside a tap), load a card, go, halt, and say or set where they are. */
  const solo = (() => {                        // the normal player: works in silent mode, but stops other apps' music
    const A = new Audio();
    const loaded = () => A.readyState ? null : new Promise((ok, no) => { A.addEventListener("loadedmetadata", ok, { once: true }); A.addEventListener("error", no, { once: true }); });
    A.addEventListener("pause", () => { if (talking && A.paused && !A.ended) stop(); });   // a call, or headphones pulled out
    return {
      wake() { A.src = SILENCE; A.play().catch(() => {}); },   // phones only allow sound that starts from a tap, so start something now
      async load(id) {
        if (A.src !== file(id, "m4a")) A.src = file(id, "m4a");
        A.defaultPlaybackRate = A.playbackRate = state.rate || 1;
        await loaded();
      },
      go: () => A.play(), halt() { A.pause(); }, sleep() { A.pause(); A.removeAttribute("src"); A.load(); },
      get at() { return A.currentTime; }, set at(t) { A.currentTime = t; },
      get over() { return A.ended; }, get busy() { return A.seeking; },
    };
  })();
  function boost(ctx) {                        // music is mastered much louder than speech: even the voice out, turn it up, round off any peaks
    const up = ctx.createGain(), even = ctx.createDynamicsCompressor(), vol = ctx.createGain(), round = ctx.createWaveShaper();
    up.gain.value = 3;
    even.threshold.value = -18; even.knee.value = 6; even.ratio.value = 12; even.attack.value = .003; even.release.value = .2;
    round.curve = Float32Array.from({ length: 4097 }, (_, i) => { const x = i / 2048 - 1, a = Math.abs(x) * 2.5; return Math.sign(x) * (a < .7 ? a : .7 + .28 * Math.tanh((a - .7) / .28)); });
    const fit = ctx.createGain(); fit.gain.value = 1 / 2.5;   // the curve covers -2.5 to 2.5
    up.connect(even); even.connect(vol); vol.connect(fit); fit.connect(round); round.connect(ctx.destination);
    vol.input = up;
    return vol;
  }
  const mixer = (() => {                       // Web Audio: the kind phones let play over another app's music
    let ctx = null, gain = null, sound = null, id = null, node = null, from = 0, since = 0;
    const now = () => node ? Math.max(from, from + ctx.currentTime - since - (ctx.outputLatency || 0)) : from;
    const halt = () => { if (!node) return; from = now(); try { node.stop(); } catch { /* already over */ } node.disconnect(); node = null; };
    const run = () => {
      halt();
      node = ctx.createBufferSource(); node.buffer = sound; node.connect(gain.input);
      since = ctx.currentTime; node.start(0, Math.min(from, sound.duration));
    };
    return {
      wake() {                                 // a new one each time: an old one can stay stuck after a call or a switch of apps
        halt(); ctx?.close().catch(() => {});
        const mine = (ctx = new (window.AudioContext || window.webkitAudioContext)());
        gain = boost(mine); gain.gain.value = state.vol || 1.5;
        mine.resume().catch(() => {});
        mine.onstatechange = () => { if (mine === ctx && talking && mine.state !== "running") stop(); };
      },
      async load(next) {
        halt();
        if (id === next) return;
        const mine = ctx, r = await fetch(file(next, "m4a"));
        if (!r.ok) throw r.status;
        const s = await mine.decodeAudioData(await r.arrayBuffer());
        sound = s; id = next; from = 0;        // only one is kept, because they're big once unpacked
      },
      async go() { if (ctx.state !== "running") await ctx.resume(); run(); },
      halt, sleep() { halt(); ctx?.close().catch(() => {}); ctx = null; },
      get at() { return now(); }, set at(t) { const was = node; halt(); from = t; if (was) run(); },
      loud(v) { if (ctx) gain.gain.value = v; },
      get over() { return !!sound && now() >= sound.duration; }, busy: false,
    };
  })();
  let P = solo;

  function hush() { run++; clearTimeout(timer); talking = false; step = null; P.halt(); unmark(); }
  function play(list, i, me, done) {           // line i, then the ones after it
    const s = list[i];
    unmark();
    if (!s) { talking = false; step = null; P.halt(); return done(); }
    const [start, end, words] = s.clip, lines = sentences(s.text);
    let line = null, word = -1;
    if (P.at < start - .6 || P.at > start + .2) P.at = start;   // usually it's already there
    const mine = (step = () => {
      if (me !== run) return;
      const t = P.at;
      if ((t >= end && !P.busy) || P.over) return play(list, i + 1, me, done);
      let w = -1;
      for (let k = 0; k < words.length && words[k + 2] <= t; k += 4) w = k;
      if (w !== word && w >= 0) {
        word = w;
        const at = words[w], now = lines.find(([a, b]) => at >= a && at < b);
        mark("word", range(s.nodes, at, at + words[w + 1]));
        if (now && now !== line) { line = now; mark("line", range(s.nodes, now[0], now[0] + s.text.slice(...now).trimEnd().length)); }
      }
    });
    const frames = () => { if (step === mine) { mine(); requestAnimationFrame(frames); } };
    frames();
  }
  async function begin(card, me) {
    const id = card.dataset.ep;
    try {
      const said = await timesOf(id);
      if (me !== run) return;
      const list = parts(card).map(x => ({ ...x, clip: said[x.text] })).filter(x => x.clip);
      if (!list.length) return;
      await P.load(id);
      if (me !== run) return;
      if (Math.abs(P.at - list[0].clip[0]) > .2) P.at = list[0].clip[0];
      await P.go();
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
    mix();
    const next = state.mix ? mixer : solo;
    if (next !== P) { P.sleep(); P = next; }
    P.wake();
    clearInterval(beat); beat = setInterval(() => step?.(), 200);   // keeps going if the screen is slow to draw
    read(true); awake(true);
  }
  function stop() { if (!on) return; on = false; clearInterval(beat); hush(); if (P === mixer) P.sleep(); show(); awake(false); }

  /* iPhones only let a website play over another app's music in "ambient" mode, and that mode obeys the silent switch. */
  const phone = navigator.audioSession, touch = matchMedia("(pointer: coarse)").matches;
  const mix = () => { try { phone.type = state.mix ? "ambient" : "playback"; } catch { /* not an iPhone */ } };

  async function sample() {                    // a few seconds at the new volume, to set it against the music
    stop(); hush(); mix();
    const me = run, id = tags[active?.dataset.ep] ? active.dataset.ep : EPISODES[0].id;
    if (P !== mixer) { P.sleep(); P = mixer; }
    P.wake();
    try {
      await P.load(id);
      if (me !== run) return;
      P.at = 0;
      await P.go();
      if (me === run) timer = setTimeout(() => { if (me === run) { hush(); P.sleep(); } }, 6000);
    } catch { /* no internet */ }
  }

  /* Choices, on the progress sheet */
  const SPEEDS = [0.85, 1, 1.25, 1.5];
  const settings = () => `<h2>Reading aloud</h2>
    <p class="empty">Tap the speaker at the top of the feed.</p>
    <div class="reading"><label>Speed<select id="rate">${SPEEDS.map(r => `<option value="${r}" ${r === (state.rate || 1) ? "selected" : ""}>${r === 1 ? "Normal" : r + "×"}</option>`).join("")}</select></label>${phone || touch ? `
    <label class="tick"><input type="checkbox" id="mix" ${state.mix ? "checked" : ""}><span>Play over my music<small>Start your music first. On an iPhone, you'll only hear the voice with silent mode off. Speed stays at normal.</small></span></label>
    <label class="loud" id="loud" ${state.mix ? "" : "hidden"}>Narrator volume<input type="range" id="vol" min="0.4" max="2.4" step="0.1" value="${state.vol || 1.5}"><small>Let go to hear it. Your music isn't affected.</small></label>` : ""}</div>`;

  function ready() {
    $("listen").hidden = false;
    mix();
    $("listen").onclick = () => (on ? stop() : start());
    $("progress").addEventListener("change", e => {
      if (e.target.id === "rate") state.rate = +e.target.value; else if (e.target.id === "mix") { state.mix = e.target.checked; mix(); $("loud").hidden = !state.mix; }
      else if (e.target.id === "vol") { state.vol = +e.target.value; sample(); } else return;
      save();
    });
    $("progress").addEventListener("input", e => { if (e.target.id === "vol") mixer.loud(+e.target.value); });
    $("progress").addEventListener("close", () => { if (!on) { hush(); if (P === mixer) P.sleep(); } });
    document.addEventListener("visibilitychange", () => { if (document.hidden) { stop(); hush(); } });
    addEventListener("pagehide", stop);
  }
  return { read, stop, settings, ready, boost };
})();
