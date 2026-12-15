/* The picture on each screen. Colours come from the book via --bg, --ink and --pop. */

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const rich = s => esc(s).replace(/\*([^*]+)\*/g, "<b>$1</b>");
const plain = s => String(s).replace(/\*/g, "");

const VIS = {
  big: v => `<div class="v-big"><b style="--n:${Math.max(v.n.length, 3)}">${esc(v.n)}</b><span>${esc(v.cap)}</span></div>`,
  bars: v => {
    const top = Math.max(...v.rows.map(r => r[1]));
    return `<div class="v-bars">${v.rows.map(([label, n, shown, hot], i) =>
      `<p style="--i:${i}"><span>${esc(label)}</span><b>${esc(shown)}</b>
        <i class="${shown === "?" ? "unknown" : hot ? "hot" : ""}" style="width:${shown === "?" ? 100 : Math.max(2, (n / top) * 100)}%"></i></p>`).join("")}
      ${v.cap ? `<small>${esc(v.cap)}</small>` : ""}</div>`;
  },
  chat: v => `<div class="v-chat">${v.lines.map(([who, t], i) => `<p class="${who}" style="--i:${i}">${esc(t)}</p>`).join("")}</div>`,
  cols: v => `<div class="v-cols">${[v.a, v.b].map(([h, ...items], i) =>
    `<div style="--i:${i * 2}"><b>${esc(h)}</b>${items.map(t => `<span>${esc(t)}</span>`).join("")}</div>`).join("")}</div>`,
  flow: v => `<div class="v-flow">${v.steps.map((t, i) => `<p style="--i:${i}">${esc(t)}</p>`).join("")}</div>`,
  curve: v => {
    const top = Math.max(...v.series.flatMap(s => s[1]));
    const line = vals => vals.map((n, i) => `${i ? "L" : "M"}${12 + i * (266 / (vals.length - 1))} ${(172 - (n / top) * 150).toFixed(1)}`).join("");
    return `<div class="v-curve"><svg viewBox="0 0 300 184" role="img" aria-label="${esc(v.series.map(s => s[0]).join(" compared with "))}">
      <path d="M12 180H290" stroke="currentColor" stroke-width="2" opacity=".5"/>
      ${v.series.map(([, vals, hot]) => `<path class="draw" pathLength="1" d="${line(vals)}" stroke="var(${hot ? "--pop" : "--ink"})" stroke-width="${hot ? 9 : 6}"/>`).join("")}</svg>
      <p><span>${esc(v.from)}</span><span>${esc(v.to)}</span></p>
      <p class="key">${v.series.map(([n, , hot]) => `<span><i class="${hot ? "hot" : ""}"></i>${esc(n)}</span>`).join("")}</p></div>`;
  },
};
const drawVisual = v => (v ? `<div class="vis">${VIS[v.is](v)}</div>` : "");
const drawPic = id => `<svg class="pic" viewBox="0 0 320 240" aria-hidden="true">${PICS[id]}</svg>`;
