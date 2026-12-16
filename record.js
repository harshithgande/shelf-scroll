// Records every episode and debate in a natural voice, so the app can read them aloud.
//   npm run record
// Only new or changed ones are recorded. The voice runs on this computer (see "The voice" in README.md).
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto"), os = require("os");
const { spawn, execFileSync } = require("child_process");

const ROOT = __dirname, OUT = path.join(ROOT, "voice"), LIST = path.join(ROOT, "js", "voice.js");
const PYTHON = path.join(ROOT, ".voice", "env", "bin", "python");
const VOICE = "am_michael", LOOK = 1;          // raise LOOK to record everything again

function load() {                              // the app's own data files, in the order the page loads them
  const c = {}; c.window = c; vm.createContext(c);
  for (const [, f] of fs.readFileSync(path.join(ROOT, "index.html"), "utf8").matchAll(/src="(js\/(?:books|ep-[\w-]+|added-[\w-]+|debates)\.js)"/g))
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), c, { filename: f });
  return vm.runInContext("({ EPISODES, BOOKS, DEBATES })", c);
}

/* What's on each card, word for word as the app shows it, in reading order */
const plain = t => t.replace(/\*(.+?)\*/g, "$1");
function episode(e) {
  const out = [e.title, e.hook];
  for (const p of e.panels) {
    if (p.kind === "say") { out.push(plain(p.t)); if (p.v?.is === "chat") out.push(...p.v.lines.map(l => l[1])); }
    if (p.kind === "ask") out.push("Take a guess", p.q, ...p.opts, "Got it. " + p.why, "Not quite. " + p.why);
    if (p.kind === "how") out.push("How to do it", p.h, ...p.steps.map(plain));
    if (p.kind === "real") out.push("Is it true?", plain(p.t));
    if (p.kind === "dare") out.push("Try it in real life", p.h, p.t);
  }
  for (const [q, a] of e.recalls) out.push("Do you remember?", q, a);
  return [...out, "You said you'd do this"];
}
const debate = (d, BOOKS) => ["Your books disagree. Pick a side", d.q, ...[d.a, d.b].flatMap(([book, pos, why]) => [BOOKS[book].author, pos, plain(why)]), plain(d.land)];

/* Written one way, said another */
const say = t => t
  .replace(/→/g, ", ").replace(/–/g, "-").replace(/½/g, " and a half").replace(/(\d)×/g, "$1 times")
  .replace(/\$([\d.,]+)\s?M\b/g, "$1 million dollars").replace(/\$([\d.,]+)\s?K\b/gi, "$1 thousand dollars")
  .replace(/\bWar II\b/g, "War Two").replace(/\bB2B\b/g, "B to B").replace(/00-00-00/g, "zero zero, zero zero, zero zero")
  .replace(/\b(\d\d)-(\d\d)-(\d\d)\b/g, "$1, $2, $3").replace(/\b1\/20\b/g, "1 of 20").replace(/ \+ /g, " plus ").replace(/ = /g, " equals ");

function cards() {
  const { EPISODES, BOOKS, DEBATES } = load();
  return [...EPISODES.map(e => [e.id, episode(e)]), ...DEBATES.map(d => [d.id, debate(d, BOOKS)])].map(([id, texts]) => {
    const lines = [...new Set(texts)].filter(t => /[a-z0-9]/i.test(t)).map(t => [t, say(t)]);
    return { id, lines, tag: crypto.createHash("sha256").update(JSON.stringify([VOICE, LOOK, lines])).digest("hex").slice(0, 8) };
  });
}

async function record(log = () => {}) {
  const all = cards(), file = (c, ext) => path.join(OUT, `${c.id}-${c.tag}.${ext}`);
  fs.mkdirSync(OUT, { recursive: true });
  const todo = all.filter(c => !fs.existsSync(file(c, "m4a")) || !fs.existsSync(file(c, "json")));
  if (todo.length) {
    if (!fs.existsSync(PYTHON)) throw new Error("The voice isn't set up on this computer.");
    log(todo.length === 1 ? "Recording 1 card" : `Recording the voice for ${todo.length} cards`);
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "shelf-voice-"));
    try {
      await new Promise((ok, no) => {
        const py = spawn(PYTHON, [path.join(ROOT, "voice.py"), VOICE], { stdio: ["pipe", "pipe", "pipe"] });
        let text = "", err = "", n = 0;
        py.stderr.on("data", d => (err = (err + d).slice(-2000)));
        py.stdout.on("data", d => {
          text += d;
          for (let i; (i = text.indexOf("\n")) >= 0; text = text.slice(i + 1)) {
            if (!text.startsWith("done ")) continue;
            const c = todo[n++], wav = path.join(tmp, c.id + ".wav");
            try {
              execFileSync("/usr/bin/afconvert", ["-f", "m4af", "-d", "aac", "-b", "48000", wav, path.join(tmp, c.id + ".m4a")]);
              fs.copyFileSync(path.join(tmp, c.id + ".json"), file(c, "json"));
              fs.copyFileSync(path.join(tmp, c.id + ".m4a"), file(c, "m4a"));   // last, so a stopped run starts this one again
              fs.unlinkSync(wav);
            } catch (e) { py.kill(); return no(e); }
            if (n % 10 === 0 && n < todo.length) log(`Recorded ${n} of ${todo.length}`);
          }
        });
        py.on("error", no);
        py.on("close", () => (n === todo.length ? ok() : no(new Error("The recording stopped. " + (err.trim().split("\n").pop() || "")))));
        py.stdin.on("error", () => {});
        py.stdin.end(todo.map(c => JSON.stringify({ wav: path.join(tmp, c.id + ".wav"), json: path.join(tmp, c.id + ".json"), lines: c.lines })).join("\n") + "\n");
      });
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  }
  // The list the app reads, then tidy away recordings nothing uses any more.
  const list = `/* Which recording goes with each card. Made by record.js. */\nwindow.VOICE = ${JSON.stringify(Object.fromEntries(all.map(c => [c.id, c.tag])), null, 1)};\n`;
  if (!fs.existsSync(LIST) || fs.readFileSync(LIST, "utf8") !== list) fs.writeFileSync(LIST, list);
  const used = new Set(all.flatMap(c => [`${c.id}-${c.tag}.m4a`, `${c.id}-${c.tag}.json`]));
  for (const f of fs.readdirSync(OUT)) if (/\.(m4a|json)$/.test(f) && !used.has(f)) fs.unlinkSync(path.join(OUT, f));
  return todo.length;
}
function recordings(book) {                    // one book's files, for sending to the live site
  const ids = new Set(load().EPISODES.filter(e => e.book === book).map(e => e.id));
  return ["js/voice.js", ...cards().filter(c => ids.has(c.id)).flatMap(c => ["m4a", "json"].map(x => `voice/${c.id}-${c.tag}.${x}`))].filter(f => fs.existsSync(path.join(ROOT, f)));
}
module.exports = { record, recordings, cards };

if (require.main === module) record(m => console.log("  " + m)).then(n => console.log(n ? `  Recorded ${n}` : "  Everything is already recorded"), e => { console.error("\n  " + e.message + "\n"); process.exit(1); });
