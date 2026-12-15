/* Topics, books, and the small helpers the episode files use.
   Episodes live in ep-*.js, one file per book. All text is a retelling in new words, not book text. */

const TOPICS = {
  charisma:     "Charisma",
  conversation: "Easy to talk to",
  dating:       "Dating",
  interesting:  "Being interesting",
  discipline:   "Discipline",
  money:        "Making money",
};

const BOOKS = {
  atomic:   { title: "Atomic Habits", author: "James Clear", bg: "#f5c431", ink: "#1c1806", pop: "#d63f14", on: "#fff" },
  carnegie: { title: "How to Win Friends", author: "Dale Carnegie", bg: "#c9301f", ink: "#fff4ea", pop: "#ffc24a", on: "#2a0703" },
  myth:     { title: "The Charisma Myth", author: "Olivia Fox Cabane", bg: "#4b1740", ink: "#ffe9f1", pop: "#ff7d5c", on: "#2a0a22" },
  models:   { title: "Models", author: "Mark Manson", bg: "#f7a8bb", ink: "#330a1a", pop: "#d11f46", on: "#fff" },
  feynman:  { title: "Surely You're Joking", author: "Richard Feynman", bg: "#17594a", ink: "#f2f7e8", pop: "#f4d24a", on: "#0b2c25" },
  sogood:   { title: "So Good They Can't Ignore You", author: "Cal Newport", bg: "#2546d2", ink: "#f3f6ff", pop: "#ffb03b", on: "#0b1a5c" },
  rich:     { title: "I Will Teach You to Be Rich", author: "Ramit Sethi", bg: "#b9e2b1", ink: "#0d2b18", pop: "#0c7c40", on: "#fff" },
  offers:   { title: "$100M Offers", author: "Alex Hormozi", bg: "#ff7433", ink: "#210c02", pop: "#fff3d6", on: "#210c02" },
};

const EPISODES = [], PICS = {};

/* ep(id, book, topic, chapter, title, hook, panels, recalls). *stars* make text bold. */
const ep = (id, book, topic, where, title, hook, panels, recalls) =>
  EPISODES.push({ id, book, topic, where, title, hook, panels, recalls });

/* Books made by add-book.js arrive as plain data, one added-*.js file per book. */
function addBook({ id, book, eps }) {
  BOOKS[id] = book;
  for (const { pic, ...e } of eps) {
    if (!TOPICS[e.topic]) { e.topic = "other"; TOPICS.other = "Everything else"; }
    EPISODES.push(e);
    PICS[e.id] = pic;
  }
}

/* Panels */
const say  = (t, v) => ({ kind: "say", t, v });
const ask  = (q, opts, best, why) => ({ kind: "ask", q, opts, best, why });
const how  = (h, steps) => ({ kind: "how", h, steps });
const real = t => ({ kind: "real", t });               // does the story hold up?
const dare = (h, t) => ({ kind: "dare", h, t });       // the real-life challenge that ends an episode

/* Visuals */
const big   = (n, cap) => ({ is: "big", n, cap });
const bars  = (rows, cap) => ({ is: "bars", rows, cap });          // [label, value, shown, highlight?]
const chat  = (...lines) => ({ is: "chat", lines });               // ["them" | "you", text]
const cols  = (a, b) => ({ is: "cols", a, b });                    // [heading, ...items] twice
const flow  = (...steps) => ({ is: "flow", steps });
const curve = (series, from, to) => ({ is: "curve", series, from, to }); // [label, [values], highlight?]
