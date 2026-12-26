// Bouwt de openbare boekpagina's van ideely.nl uit de catalogus in index.html.
// Gebruik: node scripts/build-book-pages.mjs <uitvoermap>   (standaard: _site)
// Per boek: samenvatting, drie kernideeën uitgeschreven, de rest als titels, en een link naar de app.
import fs from "fs";
import path from "path";
const OUT = process.argv[2] || "_site", SITE = "https://ideely.nl";
const html = fs.readFileSync("index.html", "utf8");
const CATALOG = JSON.parse(html.match(/id="catalog">([\s\S]*?)<\/script>/)[1]);
const PLAY = (fs.readFileSync("site/index.html", "utf8").match(/const PLAY_URL = "([^"]*)"/) || [])[1] || "";
const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70).replace(/-$/, "");
const slugOf = (b) => slugify(`${b.title} ${b.author.split(/[,&]| en /)[0]}`);
const shown = 3;

const head = (title, desc, url, extra = "") => `<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/img/og.png"><meta property="og:type" content="article">
<meta name="theme-color" content="#1e4d47"><link rel="icon" href="/app/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="/boek.css">${extra}</head>`;
const top = `<header class="top"><a class="brand" href="/">Ideely<span>.</span></a><a class="btn" href="/app/">Open de app</a></header>`;
const foot = `<footer><p><a href="/">Ideely</a> · <a href="/boeken/">Alle boeken</a> · <a href="/privacy.html">Privacy</a> · <a href="/voorwaarden.html">Voorwaarden</a> · <a href="mailto:info@ideely.nl">info@ideely.nl</a></p>
<p class="small">De samenvattingen zijn in eigen woorden geschreven en op juistheid gecontroleerd. Ze vervangen het boek niet; lees het origineel voor het volledige verhaal.</p></footer>
<script>try{const p=new URLSearchParams(location.search),k="ideely-src";let s=(p.get("utm_source")||p.get("src")||"").replace(/[^a-z0-9_-]/gi,"").slice(0,30).toLowerCase();
try{if(s)sessionStorage.setItem(k,s);else s=sessionStorage.getItem(k)||""}catch(e){}
const uid="site-"+Math.random().toString(36).slice(2,12),ev=(e,extra)=>fetch("https://uqyeqahgclcprmnuzveq.supabase.co/functions/v1/ideely/ev",{method:"POST",keepalive:true,headers:{"content-type":"application/json"},body:JSON.stringify({uid,ev:e,book:(location.pathname+(s?"?src="+s:"")+(extra||"")).slice(0,120),lang:"nl",plat:"site",ver:"web"})}).catch(()=>{});
ev("open");
document.querySelectorAll('a[href^="/app/"]').forEach(a=>{const u=new URL(a.href,location.origin);u.searchParams.set("src",s||"site");a.href=u.pathname+u.search;a.addEventListener("click",()=>ev("cta"))})}catch(e){}</script>
</body></html>`;

const books = CATALOG.filter((b) => b.summary && b.ideas?.length >= 5);
// Aanvulling: lijstboeken waarvan een gecontroleerde Nederlandse samenvatting bestaat (opgehaald door pages.yml uit Supabase, rpc site_summaries).
try {
  const LIST = JSON.parse(html.match(/id="booklist">([\s\S]*?)<\/script>/)[1]);
  const meta = Object.fromEntries(LIST.map(([id, topic, title, author, year]) => [id, { id, topic, title, author, year }]));
  const extra = fs.existsSync("site-summaries.json") ? JSON.parse(fs.readFileSync("site-summaries.json", "utf8")) : [];
  const have = new Set(books.map((b) => b.id));
  let n = 0;
  for (const row of Array.isArray(extra) ? extra : []) {
    const m = meta[row.id], d = row.data || {};
    if (!m || have.has(row.id) || !d.summary || !(d.ideas?.length >= 7)) continue;
    books.push({ ...m, titleNl: d.titleNl || null, summary: d.summary, ideas: d.ideas.map((x) => [x.title, x.body, x.apply || ""]) });
    have.add(row.id); n++;
  }
  console.log(`boekpagina's: ${books.length - n} handgeschreven + ${n} uit gecontroleerde samenvattingen`);
} catch (e) { console.log("aanvullende boekpagina's overgeslagen:", e.message); }
const pages = [];
for (const b of books) {
  const slug = slugOf(b), url = `${SITE}/boek/${slug}/`;
  const nl = b.titleNl && b.titleNl !== b.title ? b.titleNl : "";
  const title = `${b.title}${nl ? ` (${nl})` : ""} – samenvatting en kernideeën | Ideely`;
  const desc = `De ${b.ideas.length} kernideeën uit ${b.title} van ${b.author}, kort en helder in het Nederlands. ${b.summary}`.slice(0, 158);
  const ideas = b.ideas.map((x) => ({ t: x[0], b: x[1], a: x[2] }));
  const app = `/app/?boek=${encodeURIComponent(b.id)}`;
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: `${b.title} – samenvatting`, inLanguage: "nl", about: { "@type": "Book", name: b.title, author: { "@type": "Person", name: b.author }, ...(b.year > 0 ? { datePublished: String(b.year) } : {}) }, publisher: { "@type": "Organization", name: "Ideely", url: SITE }, mainEntityOfPage: url };
  const related = books.filter((x) => x !== b && x.topic === b.topic).slice(0, 6);
  const page = head(title, desc, url, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`) + `<body>${top}
<main class="wrap">
<nav class="crumbs"><a href="/boeken/">Boeken</a> › <a href="/boeken/#${slugify(b.topic)}">${esc(b.topic)}</a></nav>
<h1>${esc(b.title)}</h1>
<p class="by">${esc(b.author)}${b.year ? ` · ${b.year < 0 ? -b.year + " v.Chr." : b.year}` : ""}${nl ? ` · Nederlandse titel: <i>${esc(nl)}</i>` : ""}</p>
<p class="lede">${esc(b.summary)}</p>
<h2>De ${ideas.length} kernideeën</h2>
${ideas.slice(0, shown).map((x, i) => `<article class="idea"><span class="n">${i + 1}</span><h3>${esc(x.t)}</h3><p>${esc(x.b)}</p>${x.a ? `<p class="apply"><b>Toepassen:</b> ${esc(x.a)}</p>` : ""}</article>`).join("\n")}
<div class="more"><p class="label">Nog ${ideas.length - shown} ideeën in de app</p><ol start="${shown + 1}">${ideas.slice(shown).map((x) => `<li>${esc(x.t)}</li>`).join("")}</ol>
<a class="btn big" href="${app}">Lees alle ideeën in Ideely</a>${PLAY ? ` <a class="btn ghost big" href="${PLAY}">Download voor Android</a>` : ""}
<p class="small">Gratis te proberen · elke dag een nieuw boek · met verdieping bij elk idee</p></div>
${related.length ? `<h2>Meer over ${esc(b.topic.toLowerCase())}</h2><ul class="grid">${related.map((x) => `<li><a href="/boek/${slugOf(x)}/"><b>${esc(x.title)}</b><span>${esc(x.author)}</span></a></li>`).join("")}</ul>` : ""}
</main>${foot}`;
  fs.mkdirSync(path.join(OUT, "boek", slug), { recursive: true });
  fs.writeFileSync(path.join(OUT, "boek", slug, "index.html"), page);
  pages.push({ b, slug });
}

// Overzicht per onderwerp
const topics = [...new Set(pages.map((p) => p.b.topic))].sort((a, b) => a.localeCompare(b, "nl"));
const index = head("Boeksamenvattingen in het Nederlands – alle boeken | Ideely", `De kernideeën uit ${pages.length} non-fictieboeken, kort en helder in het Nederlands. Per onderwerp: ${topics.slice(0, 6).join(", ").toLowerCase()} en meer.`, `${SITE}/boeken/`) + `<body>${top}
<main class="wrap"><h1>Boeksamenvattingen</h1><p class="lede">De kernideeën uit ${pages.length} bekende non-fictieboeken, in het Nederlands. In de app vind je er nog veel meer.</p>
${topics.map((t) => `<h2 id="${slugify(t)}">${esc(t)}</h2><ul class="grid">${pages.filter((p) => p.b.topic === t).map((p) => `<li><a href="/boek/${p.slug}/"><b>${esc(p.b.title)}</b><span>${esc(p.b.author)}</span></a></li>`).join("")}</ul>`).join("\n")}
</main>${foot}`;
fs.mkdirSync(path.join(OUT, "boeken"), { recursive: true });
fs.writeFileSync(path.join(OUT, "boeken", "index.html"), index);

// Sitemap en robots
const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, `${SITE}/boeken/`, ...pages.map((p) => `${SITE}/boek/${p.slug}/`)];
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /app/\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "boek-slugs.json"), JSON.stringify(Object.fromEntries(pages.map((p) => [p.b.id, p.slug]))));
console.log(`${pages.length} boekpagina's, ${topics.length} onderwerpen`);
