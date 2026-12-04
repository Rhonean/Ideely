// Zet de verlengde, gecontroleerde kaarten van de handgeschreven boeken in de app en de boekenlijst.
// Gebruik: node scripts/apply-expanded.mjs expanded.json
import fs from "fs";
const exp = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const ids = Object.keys(exp);
if (!ids.length) { console.log("niets te doen"); process.exit(0); }

// 1. index.html (inline catalogus, ideeën als [titel, tekst, toepassen])
let html = fs.readFileSync("index.html", "utf8");
const m = html.match(/(id="catalog">)([\s\S]*?)(<\/script>)/);
const C = JSON.parse(m[2]);
let n = 0;
for (const b of C) {
  const e = exp[b.id]; if (!e || e.length !== b.ideas.length) continue;
  b.ideas = b.ideas.map((x, i) => [e[i].title || x[0], e[i].body, x[2] || ""]); n++;
}
html = html.slice(0, m.index + m[1].length) + JSON.stringify(C) + html.slice(m.index + m[1].length + m[2].length);
fs.writeFileSync("index.html", html);

// 2. data/books.json en api/_lib/books.js (server: verdiepingen bij handgeschreven boeken)
const d = JSON.parse(fs.readFileSync("data/books.json", "utf8"));
for (const [id, e] of Object.entries(exp)) {
  const h = d.HANDWRITTEN[id]; if (!h || e.length !== h.ideas.length) continue;
  h.ideas = h.ideas.map((x, i) => ({ ...x, title: e[i].title || x.title, body: e[i].body }));
}
fs.writeFileSync("data/books.json", JSON.stringify(d));
const js = fs.readFileSync("api/_lib/books.js", "utf8").split("\n")
  .map((l) => l.startsWith("export const HANDWRITTEN = ") ? "export const HANDWRITTEN = " + JSON.stringify(d.HANDWRITTEN) + ";" : l).join("\n");
fs.writeFileSync("api/_lib/books.js", js);
console.log(`bijgewerkt: ${n} boeken in de app, ${ids.length} in de export`);
