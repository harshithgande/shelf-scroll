/* Reading aloud. Uses the voice built into the phone or computer, marks the sentence and word being read,
   and turns the page when a screen is finished. It waits at guesses and at the end of an episode. */

const Listen = (() => {
  const synth = window.speechSynthesis, can = !!synth && "SpeechSynthesisUtterance" in window;
  const marks = window.Highlight && CSS.highlights;
  const READ = ".kind, h2, .hook, .say:not(.screen), .opts button, .steps li, .note, .answer > p, .side small, .side b, .side span, .told li, .v-chat p";
  const JOKE = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/;
  let on = false, run = 0, timer = 0, lock = null, speaking = null;

  /* Voices */
  const good = v => (/premium|natural|neural/i.test(v.name + v.voiceURI) ? 4 : /enhanced/i.test(v.name + v.voiceURI) ? 3 : /google|siri/i.test(v.name) ? 2 : /samantha|daniel|karen/i.test(v.name) ? 1 : 0) + (v.lang.replace("_", "-") === navigator.language ? .5 : 0);
  const voices = () => synth.getVoices().filter(v => /^en\b/i.test(v.lang) && !JOKE.test(v.name)).sort((a, b) => good(b) - good(a) || a.name.localeCompare(b.name));
  const voice = () => { const all = voices(); return all.find(v => v.voiceURI === state.voice) || all[0]; };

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
  const aloud = t => t.replace(/→/g, ",").replace(/[–]/g, "-").replace(/\s/g, " ");   // same length, so word positions still line up

  function parts(card) {                       // what to read on this screen, in order
    const box = card.querySelector(".stage") || card, p = card.matches(".ep") && card.at && EP[card.dataset.id].panels[card.at - 1];
    let pick = [...box.querySelectorAll(READ)].filter(el => !el.closest("[hidden]"));
    if (p?.kind === "ask") pick = pick.filter(el => (card.picks == null ? !el.matches(".note") : el.matches(".note")));
    else if (p) pick = pick.filter(el => !el.matches(".note"));
    if (box.querySelector(".answer:not([hidden])")) pick = pick.filter(el => el.closest(".answer"));
    if (card.matches(".debate.open")) pick = pick.filter(el => el.closest(".side") || el.matches(".land"));
    pick.sort((a, b) => a.matches(".v-chat p") - b.matches(".v-chat p"));   // the story first, then the speech bubbles
    return pick.flatMap(el => {
      const nodes = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let text = "";
      while (walk.nextNode()) { nodes.push([text.length, walk.currentNode]); text += walk.currentNode.data; }
      return sentences(text).map(([a, b]) => ({ nodes, a, text: text.slice(a, b).trimEnd() }));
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

  /* Reading */
  function hush() { run++; clearTimeout(timer); if (can) synth.cancel(); unmark(); }
  function say(list, i, me, done) {
    if (me !== run) return;
    unmark();
    const s = list[i];
    if (!s) return done();
    const u = (speaking = new SpeechSynthesisUtterance(aloud(s.text)));   // kept in a variable, or some browsers drop it halfway
    const v = voice();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = state.rate || 1;
    u.onstart = () => me === run && mark("line", range(s.nodes, s.a, s.a + s.text.length));
    u.onboundary = e => {
      if (me !== run || (e.name && e.name !== "word")) return;
      const n = e.charLength || s.text.slice(e.charIndex).match(/^[^\s]+/)?.[0].length || 0;
      if (n) mark("word", range(s.nodes, s.a + e.charIndex, s.a + e.charIndex + n));
    };
    u.onend = () => say(list, i + 1, me, done);
    u.onerror = e => { if (me === run && !/cancel|interrupt/.test(e.error)) stop(); };
    synth.speak(u);
  }
  function read(now) {                         // start (again) on whatever is on screen
    if (!on) return;
    hush();
    const me = run, card = active;
    if (!card) return;
    const go = () => say(parts(card), 0, me, () => {
      if (!card.matches(".ep")) return;
      const e = EP[card.dataset.id], waiting = card.at && e.panels[card.at - 1].kind === "ask" && card.picks == null;
      if (!waiting && card.at < e.panels.length) timer = setTimeout(() => me === run && turnTo(card, 1), 450);
    });
    if (now) go(); else timer = setTimeout(() => me === run && go(), 350);   // a short pause lets quick swipes go by
  }
  async function awake(yes) {                  // a sleeping screen would stop the voice
    try { if (yes) lock = await navigator.wakeLock?.request("screen"); else { await lock?.release(); lock = null; } if (lock && !on) awake(false); } catch { /* not available */ }
  }
  function show() {
    const b = $("listen");
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", on ? "Stop reading aloud" : "Read aloud");
  }
  function start() { on = true; show(); read(true); awake(true); }
  function stop() { if (!on) return; on = false; hush(); show(); awake(false); }

  /* Choices, on the progress sheet */
  const SPEEDS = [0.85, 1, 1.25, 1.5];
  const settings = () => !can ? "" : `<h2>Reading aloud</h2>
    <p class="empty">Tap the speaker at the top of the feed. Better voices can be downloaded free in your phone's accessibility settings.</p>
    <div class="reading"><label>Voice<select id="voice">${voices().map(v => `<option value="${esc(v.voiceURI)}" ${v === voice() ? "selected" : ""}>${esc(v.name)}</option>`).join("") || "<option>Your device's voice</option>"}</select></label>
    <label>Speed<select id="rate">${SPEEDS.map(r => `<option value="${r}" ${r === (state.rate || 1) ? "selected" : ""}>${r === 1 ? "Normal" : r + "×"}</option>`).join("")}</select></label>
    <button class="big" id="tryVoice">Hear it</button></div>`;
  function sample() {
    hush();
    const u = (speaking = new SpeechSynthesisUtterance("He asked his enemy to lend him a book.")), v = voice();
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = state.rate || 1;
    synth.speak(u);
  }

  function ready() {
    if (!can) return;
    $("listen").hidden = false;
    synth.getVoices();                         // some browsers only load the list after being asked
    $("listen").onclick = () => (on ? stop() : start());
    $("progress").addEventListener("change", e => {
      if (e.target.id === "voice") state.voice = e.target.value; else if (e.target.id === "rate") state.rate = +e.target.value; else return;
      save();
    });
    $("progress").addEventListener("click", e => { if (e.target.id === "tryVoice") sample(); });
    $("progress").addEventListener("close", hush);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    addEventListener("pagehide", stop);
  }
  return { read, stop, settings, ready };
})();
