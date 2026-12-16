// Dev server with live reload. No packages to install.
//   npm run dev     only this computer can open it
//   npm run phone   phones on the same Wi-Fi can open it too
// "Add a book" in the app works only through this server, and only from this computer.
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const { addBook, send, voice } = require("./add-book");

const ROOT = __dirname, PHONE = process.argv.includes("--phone");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".m4a": "audio/mp4", ".webmanifest": "application/manifest+json", ".png": "image/png" };
const SERVED = /^\/(index\.html|manifest\.webmanifest|icon-\d+\.png|css\/[\w-]+\.css|js\/[\w-]+\.js|voice\/[\w-]+\.(?:m4a|json))$/;   // the app's own files and nothing else
const RELOAD = `<script>{let lost;const s=new EventSource("/__reload");s.onmessage=()=>location.reload();s.onerror=()=>lost=1;s.onopen=()=>lost&&location.reload()}</script>`;
const open = new Set();
let port = Number(process.env.PORT) || 5173;

/* ---------- Add a book ---------- */
let job = null;                                // { lines, running, done, error }
function adding(req, res) {
  const reply = (code, body) => { res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(body)); };
  // Other websites can't send this header or use this address, so they can't start a job.
  if (PHONE || req.headers["x-shelf"] !== "1" || !/^(localhost|127\.0\.0\.1):\d+$/.test(req.headers.host || "")) return reply(403, { error: "Books can only be added on the computer running the app." });
  if (req.method === "GET") return reply(200, job || {});
  if (req.method === "DELETE") { if (!job?.running) job = null; return reply(200, {}); }
  if (req.method !== "POST") return reply(405, {});
  if (job?.running) return reply(409, { error: "A book is already being added." });
  let info;
  try { info = JSON.parse(decodeURIComponent(req.headers["x-book"])); } catch { return reply(400, { error: "Pick a file first." }); }
  const ext = path.extname(String(info.name)).toLowerCase();
  if (![".pdf", ".epub", ".txt", ".md"].includes(ext)) return reply(400, { error: "Use a .pdf, .epub or .txt file." });
  const mine = (job = { lines: ["Getting the file"], running: true });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shelf-")), file = path.join(dir, "book" + ext), out = fs.createWriteStream(file);
  const end = extra => { fs.rmSync(dir, { recursive: true, force: true }); Object.assign(mine, { running: false }, extra); };   // the book isn't kept
  let size = 0;
  req.on("data", d => { if ((size += d.length) > 150e6) { req.destroy(); } });
  req.on("close", () => { if (!req.complete) { out.destroy(); end({ error: size > 150e6 ? "That file is too big." : "The upload stopped." }); } });
  req.pipe(out).on("finish", () => {
    reply(202, mine);
    const log = m => { mine.lines.push(m); console.log("  " + m); };
    addBook({ file, title: String(info.title || "").trim().slice(0, 60), author: String(info.author || "").trim().slice(0, 60), count: info.count }, log).then(b => voice(b, log)).then(b => (info.phone ? send(b, log) : b))
      .then(done => end({ done }), e => { console.error("  " + e.message); end({ error: e.plain ? e.message : "Something went wrong: " + e.message }); });
  });
}

const server = http.createServer((req, res) => {
  let url = req.url.split("?")[0];
  if (url === "/__add") return adding(req, res);
  if (url === "/__reload") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store" });
    res.write(":ok\n\n");
    open.add(res);
    return req.on("close", () => open.delete(res));
  }
  if (url === "/") url = "/index.html";
  if (!SERVED.test(url)) return res.writeHead(404).end("Not found");
  fs.readFile(path.join(ROOT, url), (err, data) => {
    if (err) return res.writeHead(404).end("Not found");
    const ext = path.extname(url);
    if (ext === ".m4a") {                      // browsers ask for recordings in pieces
      const [, a, b] = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "") || [], from = +a || 0, to = Math.min(b ? +b : Infinity, data.length - 1);
      if (from > to) return res.writeHead(416).end();
      res.writeHead(a ? 206 : 200, { "Content-Type": TYPES[ext], "Accept-Ranges": "bytes", "Content-Length": to - from + 1, ...(a && { "Content-Range": `bytes ${from}-${to}/${data.length}` }) });
      return res.end(data.subarray(from, to + 1));
    }
    res.writeHead(200, { "Content-Type": `${TYPES[ext]}; charset=utf-8`, "Cache-Control": "no-store" });
    res.end(ext === ".html" ? String(data).replace("</body>", RELOAD + "</body>") : data);
  });
});

server.on("error", e => {
  if (e.code === "EADDRINUSE" && !process.env.PORT && port < 5190) return listen(++port);
  console.error(e.message); process.exit(1);
});
server.on("listening", () => {
  console.log(`\n  Shelf scroll is running\n\n  On this computer:  http://localhost:${port}`);
  if (PHONE) for (const n of Object.values(os.networkInterfaces()).flat())
    if (n.family === "IPv4" && !n.internal) console.log(`  On your phone:     http://${n.address}:${port}`);
  console.log(`\n  Edits reload the page. Press Ctrl+C to stop.\n`);
});
const listen = p => server.listen(p, PHONE ? "0.0.0.0" : "127.0.0.1");
listen(port);

let timer;
for (const dir of ["", "css", "js"]) fs.watch(path.join(ROOT, dir), (_, file) => {
  if (!/\.(html|css|js)$/.test(file || "") || file === "dev.js") return;
  clearTimeout(timer);
  timer = setTimeout(() => open.forEach(r => r.write("data: reload\n\n")), 80);
});
