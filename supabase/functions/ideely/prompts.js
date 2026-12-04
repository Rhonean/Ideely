// Vaste prompts (op de server, zodat niemand de gedeelde opslag kan vervuilen).
export const KNOWLEDGE = ["Wetenschap", "Natuur", "Geschiedenis", "Politiek", "Economie", "Technologie", "Filosofie"];
// Talen van de app. nl is de standaard; en en de krijgen een eigen, gedeelde samenvatting.
export const LANGS = { nl: "het Nederlands", en: "het Engels", de: "het Duits" };
export const langOf = q => (LANGS[q] ? q : "nl");
const LOCAL_TITLE = { nl: "bekende Nederlandse titel of null", en: "bekende Engelse titel als die afwijkt van de oorspronkelijke, anders null", de: "bekende Duitse titel of null" };

export function summaryPrompt(b, lang = "nl") {
  const know = KNOWLEDGE.includes(b.topic);
  return `Je maakt een samenvatting voor een leesapp met korte kernideeën: de kernideeën van één bestaand boek, in je eigen woorden, in ${LANGS[lang]}.

Boek: "${b.title}" van ${b.author}${b.year ? ` (${b.year < 0 ? -b.year + " v.Chr." : b.year})` : ""}. ${b.topic ? `Onderwerp in de app: ${b.topic}.` : ""}

Regels:
1. Ken je dit boek niet goed genoeg om de inhoud betrouwbaar weer te geven? Geef dan alleen {"known":false,"reason":"..."}. Verzin nooit inhoud.
2. Nauwkeurigheid gaat boven alles. Geef alleen ideeën die echt in het boek staan, ongeveer in de volgorde van het boek. Noem een voorbeeld, onderzoek, cijfer, naam of anekdote alleen als je zeker weet dat die in dit boek staat. Twijfel je over een detail, laat het weg en leg liever de redenering uit.
3. Is het een roman of klassiek literair werk, behandel dan de belangrijkste thema's en ideeën die het boek overbrengt, zonder het hele plot na te vertellen.
4. Is het boek omstreden of zijn belangrijke claims later weerlegd, zeg dat dan kort in de samenvatting.
5. Schrijf in je eigen woorden, geen letterlijke passages; hoogstens een heel kort bekend citaat waarvan je zeker bent.
6. Precies 8 ideeën. Elk idee: titel van max. 8 woorden; tekst van 90 tot 120 woorden die op zichzelf te begrijpen is en uitlegt wat de auteur stelt, waarom (de redenering of het mechanisme uit het boek) en waar het om draait; en "apply": ${know ? "één of twee zinnen met een vraag of gedachte om over na te denken, die het idee verbindt met de wereld van vandaag of het leven van de lezer (max. 30 woorden)" : "één of twee zinnen met een concrete actie of reflectievraag voor de lezer (max. 30 woorden)"}.

Antwoord in JSON Lines: één JSON-object per regel, zonder andere tekst, zonder codeblok.
Regel 1: {"known":true,"titleNl":"${LOCAL_TITLE[lang]}","summary":"twee zinnen waar het boek over gaat"}
Regel 2 tot en met 9: {"title":"...","body":"...","apply":"..."}
Schrijf alle tekst (summary, title, body, apply) in ${LANGS[lang]}. Gebruik binnen de teksten nooit dubbele aanhalingstekens; gebruik enkele ('...').`;
}

export function deepPrompt(b, it, lang = "nl") {
  return `Je schrijft een verdieping bij één idee uit het boek "${b.title}" van ${b.author || "onbekende auteur"}, voor een leesapp met korte kernideeën. De lezer heeft deze korte kaart al gelezen:

Titel: ${it.title}
Tekst: ${it.body}

Schrijf in ${LANGS[lang]} een verdieping van 200 tot 300 woorden (nooit meer dan 300), in 3 of 4 korte alinea's:
- Leg de redenering of het mechanisme achter het idee uit zoals de auteur het onderbouwt. Herhaal de kaart niet.
- Noem een voorbeeld, onderzoek of anekdote uit het boek alleen als je zeker weet dat die er echt in staat. Verzin geen cijfers, namen of citaten; twijfel je, laat het dan weg.
- Geef een kanttekening of beperking als die relevant is, bijvoorbeeld kritiek op het idee.
- Sluit af met wat dit betekent voor de lezer of de wereld van vandaag.
Platte tekst, alinea's gescheiden door een lege regel, geen kopjes, geen opsommingstekens, geen markdown.`;
}

// Bestaande, nagelezen kaarten uitbreiden zonder nieuwe beweringen toe te voegen.
export function expandPrompt(b, ideas, lang = "nl") {
  return `Hieronder staan de kaarten van het boek "${b.title}" van ${b.author}, uit een leesapp met kernideeën. Deze teksten zijn met de hand nagelezen en kloppen.

Breid de tekst ("body") van elke kaart uit tot 90 tot 120 woorden, in ${LANGS[lang]}. Regels:
1. Behoud alle bestaande beweringen en de strekking; haal niets weg en spreek niets tegen.
2. Voeg alleen toe: uitleg van de redenering of het mechanisme zoals de auteur het in dit boek geeft, of een voorbeeld waarvan je zeker weet dat het in dit boek staat.
3. Geen nieuwe cijfers, namen, onderzoeken, jaartallen of citaten, tenzij je zeker weet dat ze in dit boek staan. Twijfel je, voeg dan niets feitelijks toe en verdiep de uitleg.
4. Laat "title" en "apply" precies zoals ze zijn.
5. Zelfde volgorde en zelfde aantal kaarten.

Kaarten:
${ideas.map((x, i) => JSON.stringify({ n: i + 1, title: x.title, body: x.body, apply: x.apply || "" })).join("\n")}

Antwoord in JSON Lines: per kaart één regel {"title":"...","body":"...","apply":"..."}, zonder andere tekst, zonder codeblok. Gebruik binnen de teksten nooit dubbele aanhalingstekens; gebruik enkele ('...').`;
}

// Tweede ronde: controleer op juistheid en geef alleen correcties terug.
export function checkPrompt(b, summary, ideas, lang = "nl") {
  return `Je bent een strenge feitencontroleur voor een leesapp. Controleer de samenvatting en de kaarten van het boek "${b.title}" van ${b.author}${b.year ? ` (${b.year < 0 ? -b.year + " v.Chr." : b.year})` : ""} op juistheid ten opzichte van wat er echt in dit boek staat.

Let op: verkeerd toegeschreven ideeën, verzonnen of onjuiste cijfers, namen, onderzoeken, jaartallen en citaten, details die uit een ander boek komen, en beweringen die sterker zijn dan de auteur ze maakt. Weet je niet zeker of een concreet detail in het boek staat, laat het dan schrappen of algemener formuleren.

Samenvatting: ${summary || "(geen)"}
${ideas.map((x, i) => JSON.stringify({ n: i + 1, title: x.title, body: x.body, apply: x.apply || "" })).join("\n")}

Antwoord met alleen een JSON-array, zonder andere tekst of codeblok. Per probleem één object:
{"n": kaartnummer (0 voor de samenvatting), "field": "title" | "body" | "apply" | "summary", "find": "exact stuk tekst zoals het er staat", "replace": "juiste tekst, of lege tekst om te schrappen", "why": "korte reden"}
Klopt alles, antwoord dan []. Is de inhoud grotendeels onjuist of hoort hij bij een ander boek, antwoord dan [{"reject": true, "why": "..."}].
Schrijf vervangende tekst in ${LANGS[lang]}. Zorg dat het geldige JSON is: staat er een dubbel aanhalingsteken in de tekst, schrijf het dan als \\".`;
}

// Alle JSON-objecten op het hoogste niveau uit een tekst halen (ook als ze over meerdere regels lopen).
function jsonObjects(text) {
  const out = []; let depth = 0, start = -1, inStr = false, esc = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inStr) { if (esc) esc = false; else if (ch === "\\") esc = true; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') { inStr = true; continue; }
    if (ch === "{") { if (depth === 0) start = i; depth++; }
    else if (ch === "}" && depth > 0) { depth--; if (depth === 0 && start >= 0) { try { out.push(JSON.parse(text.slice(start, i + 1))); } catch {} start = -1; } }
  }
  return out;
}
// Eén regel lezen; lukt JSON niet (bijv. door losse aanhalingstekens in de tekst), dan op de vaste veldnamen.
function lineObj(line) {
  line = line.trim().replace(/^```(json)?|```$/g, "").replace(/^[\[,\s]+|[\],\s]+$/g, "").trim();
  if (!line) return null;
  try { return JSON.parse(line); } catch {}
  const m = line.match(/"title"\s*:\s*"([\s\S]*?)"\s*,\s*"body"\s*:\s*"([\s\S]*?)"\s*(?:,\s*"apply"\s*:\s*"([\s\S]*?)"\s*)?}$/);
  if (m) return { title: m[1], body: m[2], apply: m[3] || "" };
  const k = line.match(/"known"\s*:\s*(true|false)/);
  if (k) { const sm = line.match(/"summary"\s*:\s*"([\s\S]*?)"\s*}$/), tn = line.match(/"titleNl"\s*:\s*(null|"([\s\S]*?)")\s*,/), rs = line.match(/"reason"\s*:\s*"([\s\S]*?)"\s*}$/);
    return { known: k[1] === "true", titleNl: tn && tn[2] ? tn[2] : null, summary: sm ? sm[1] : "", reason: rs ? rs[1] : "" }; }
  return null;
}
const toIdea = (o) => ({ title: String(o.title), body: String(o.body), apply: o.apply ? String(o.apply) : "" });
export function parseIdeas(text) {
  const byLine = text.split("\n").map(lineObj).filter((o) => o && o.title && o.body).map(toIdea);
  const byBrace = jsonObjects(text).filter((o) => o && o.title && o.body).map(toIdea);
  return byLine.length >= byBrace.length ? byLine : byBrace;
}

// Correcties toepassen. Geeft {ideas, summary, applied, reject} terug.
export function applyFixes(text, ideas, summary) {
  let arr = [];
  try { const m = text.match(/\[[\s\S]*\]/); arr = m ? JSON.parse(m[0]) : []; } catch { arr = null; }
  if (!Array.isArray(arr)) return { ideas, summary, applied: [], reject: false, failed: true };
  if (arr.some((f) => f && f.reject)) return { ideas, summary, applied: arr, reject: true };
  const out = ideas.map((x) => ({ ...x })); let sum = summary; const applied = [];
  const tidy = (t) => t.replace(/\s{2,}/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim();
  for (const f of arr) {
    if (!f || typeof f.find !== "string" || !f.find) continue;
    const rep = typeof f.replace === "string" ? f.replace : "";
    if (f.field === "summary" || f.n === 0) { if (sum && sum.includes(f.find)) { sum = tidy(sum.replace(f.find, rep)); applied.push(f); } continue; }
    const it = out[(f.n | 0) - 1]; const k = ["title", "body", "apply"].includes(f.field) ? f.field : "body";
    if (it && typeof it[k] === "string" && it[k].includes(f.find)) { it[k] = tidy(it[k].replace(f.find, rep)); applied.push(f); }
  }
  return { ideas: out, summary: sum, applied, reject: false };
}

// Zet de JSON Lines-uitvoer om naar een samenvatting.
export function parseSummary(text) {
  let meta = null; const ideas = [];
  for (const line of text.split("\n")) {
    const o = lineObj(line); if (!o) continue;
    if (!meta && "known" in o) { meta = o; continue; }
    if (meta && o.title && o.body) ideas.push(toIdea(o));
  }
  return { meta, ideas };
}
