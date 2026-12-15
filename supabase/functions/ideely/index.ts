// @ts-nocheck
// Ideely — serverfunctie op Supabase Edge Functions (gratis plan, commercieel gebruik toegestaan).
// Eén functie, vier routes:
//   GET  /ideely/book?id=&lang=&warm=1   gedeelde samenvatting (uit opslag, anders één keer geschreven)
//   GET  /ideely/deep?id=&i=&lang=       gedeelde verdieping bij één idee
//   POST /ideely/ai                       algemene AI-aanvraag (voorstellen, eigen boeken, artikelen)
//   GET  /ideely/go?id=&lang=&t=         koopknop: klik tellen en doorsturen naar de boekwinkel
//   POST /ideely/ev                      anonieme gebruiksmeting (willekeurige app-code, geen persoonsgegevens)
//   POST /ideely/batch                   achtergrondtaak (alleen met de sleutel uit tabel batch_config)
// Elke nieuwe samenvatting wordt na het schrijven gecontroleerd op juistheid (MODEL_CHECK) voordat hij wordt opgeslagen.
// Geheimen (Supabase → Edge Functions → Secrets): ANTHROPIC_API_KEY, optioneel MODEL_DEFAULT, MODEL_QUICK,
// RATE_PER_HOUR, RATE_PER_DAY, BOL_SITE_ID, AMAZON_TAG_DE, AMAZON_TAG_EN.
// SUPABASE_URL en SUPABASE_SERVICE_ROLE_KEY zet Supabase zelf.
import { summaryPrompt, deepPrompt, parseSummary, langOf, expandPrompt, checkPrompt, parseIdeas, applyFixes } from "./prompts.js";

const env = (k, d = "") => Deno.env.get(k) || d;
const BOOKS_URL = "https://raw.githubusercontent.com/Rhonean/Ideely/main/data/books.json";

// ---------- boekenlijst (eenmalig per werker geladen) ----------
let BOOKS = null;
async function books() {
  if (BOOKS) return BOOKS;
  const r = await fetch(BOOKS_URL);
  if (!r.ok) throw new Error("boekenlijst niet bereikbaar");
  BOOKS = await r.json();
  return BOOKS;
}

// ---------- herkomst en CORS ----------
const ORIGINS = [
  "https://localhost", "capacitor://localhost", "http://localhost", "ionic://localhost", // app op de telefoon
  "https://rhonean.github.io", "https://ideely.nl", "https://www.ideely.nl",              // website en webversie
  "https://ideely.online", "https://www.ideely.online",
  "https://ideely.vercel.app", "https://ideeenstash.vercel.app",                          // oude webversie (overgang)
];
const allowed = (req) => {
  const o = req.headers.get("origin") || "";
  if (ORIGINS.includes(o)) return true;
  const ref = req.headers.get("referer") || "";
  try { return ORIGINS.includes(new URL(ref).origin); } catch { return false; }
};
function corsHeaders(req) {
  const o = req.headers.get("origin") || "";
  return ORIGINS.includes(o) ? {
    "Access-Control-Allow-Origin": o, "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, x-app-code, x-app-user, authorization, apikey",
    "Access-Control-Max-Age": "86400",
  } : {};
}
const json = (req, status, body, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...corsHeaders(req), ...extra } });

// ---------- eenvoudige limiet per IP (per werker) ----------
const PER_HOUR = parseInt(env("RATE_PER_HOUR", "40"), 10), PER_DAY = parseInt(env("RATE_PER_DAY", "600"), 10);
const hits = new Map(); let day = "", dayCount = 0;
function limited(req) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "onbekend";
  const now = Date.now(), today = new Date().toISOString().slice(0, 10);
  if (today !== day) { day = today; dayCount = 0; hits.clear(); }
  if (dayCount >= PER_DAY) return true;
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
  if (list.length >= PER_HOUR) { hits.set(ip, list); return true; }
  list.push(now); hits.set(ip, list); dayCount++;
  return false;
}

// ---------- Anthropic ----------
const SYSTEM = "Je bent de schrijver van Ideely, een leesapp met korte kernideeën uit boeken. Volg het gevraagde antwoordformaat precies. Verzin nooit feiten, cijfers, citaten of namen.";
const model = (tier) => tier === "quick" ? env("MODEL_QUICK", "claude-haiku-5-5") : tier === "check" ? env("MODEL_CHECK", "claude-opus-5-5") : env("MODEL_DEFAULT", "claude-sonnet-5-5");

async function anthropicStream(prompt, { tier = "default", maxTokens = 2000 } = {}) {
  const key = env("ANTHROPIC_API_KEY");
  if (!key) return { ok: false, status: 503, error: "not_configured" };
  // Sonnet 5.5 denkt standaard eerst na (telt mee in max_tokens); voor schrijfwerk zetten we dat uit.
  const m = model(tier); let up;
  try {
    up = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: m, max_tokens: maxTokens, stream: true, system: SYSTEM, messages: [{ role: "user", content: prompt }], ...(/sonnet-5/.test(m) ? { thinking: { type: "between_tools" } } : {}) }),
    });
  } catch { return { ok: false, status: 502, error: "upstream_error" }; }
  if (!up.ok) {
    let msg = ""; try { msg = (await up.json())?.error?.message || ""; } catch {}
    const s = up.status;
    const error = s === 429 || s === 529 ? "rate_limited" : s === 401 ? "bad_key" : (s === 400 && /credit|balance/i.test(msg)) ? "no_credit" : s === 404 ? "bad_model" : "upstream_error";
    return { ok: false, status: s === 429 || s === 529 ? 429 : 502, error, message: msg.slice(0, 300) };
  }
  return { ok: true, reader: up.body.getReader() };
}
async function pump(reader, onText) {
  const dec = new TextDecoder(); let buf = "", text = "", stop = "", error = "";
  try {
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, idx).trim(); buf = buf.slice(idx + 1);
        if (!line.startsWith("data:")) continue;
        let ev; try { ev = JSON.parse(line.slice(5).trim()); } catch { continue; }
        if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") { text += ev.delta.text; onText(ev.delta.text); }
        else if (ev.type === "message_delta" && ev.delta?.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === "error") { error = ev.error?.message || "fout"; return { text, stop, error }; }
      }
    }
  } catch { error = "verbinding verbroken"; }
  return { text, stop, error };
}
// Gestreamd tekstantwoord; work(write) schrijft de tekst en geeft een eventuele trailer terug.
function streamText(req, work) {
  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(c) {
      const write = (t) => { try { c.enqueue(enc.encode(t)); } catch {} };
      try { const trailer = await work(write); if (trailer) write(trailer); }
      catch { write("\u0000ERR:serverfout"); }
      c.close();
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", ...corsHeaders(req) } });
}

// ---------- opslag (Supabase REST met de service-sleutel) ----------
const SB_URL = env("SUPABASE_URL").replace(/\/$/, ""), SB_KEY = env("SUPABASE_SERVICE_ROLE_KEY");
async function storeGet(table, col, id) {
  if (!SB_URL || !SB_KEY) return null;
  try {
    const r = await fetch(`${SB_URL}/rest/v1/${table}?${col}=eq.${encodeURIComponent(id)}&select=*`, { headers: { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}` } });
    if (!r.ok) return null; const rows = await r.json(); return rows[0] || null;
  } catch { return null; }
}
async function storePut(table, row) {
  if (!SB_URL || !SB_KEY) return false;
  try {
    const r = await fetch(`${SB_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}`, "content-type": "application/json", prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(row),
    });
    return r.ok;
  } catch { return false; }
}

// Volledig (niet-gestreamd) tekstantwoord.
async function anthropicText(prompt, opts) {
  const up = await anthropicStream(prompt, opts);
  if (!up.ok) return { ok: false, status: up.status, error: up.error, message: up.message || "" };
  const r = await pump(up.reader, () => {});
  if (r.error) return { ok: false, status: 502, error: "upstream_error", message: r.error };
  return { ok: true, text: r.text, stop: r.stop };
}
// Schrijven + controleren. Geeft {ok, data} of {ok:false, status, error}.
async function makeSummary(book, lang) {
  const g = await anthropicText(summaryPrompt(book, lang), { tier: "default", maxTokens: 8000 });
  if (!g.ok) return g;
  const { meta, ideas } = parseSummary(g.text);
  if (meta && meta.known === false) return { ok: true, data: { known: false, reason: String(meta.reason || "") } };
  if (!meta || ideas.length < 7) return { ok: false, status: 502, error: "upstream_error", message: "te weinig ideeën" };
  const summary = String(meta.summary || "");
  const c = await anthropicText(checkPrompt(book, summary, ideas, lang), { tier: "check", maxTokens: 12000 });
  if (!c.ok) return c;
  const f = applyFixes(c.text, ideas, summary);
  if (f.failed) return { ok: false, status: 502, error: "upstream_error", message: "controle onleesbaar" };
  if (f.reject) return { ok: true, data: { known: false, reason: "Niet betrouwbaar genoeg na controle." }, fixes: f.applied };
  return { ok: true, fixes: f.applied, data: { v: 2, known: true, titleNl: meta.titleNl && meta.titleNl !== "null" ? String(meta.titleNl) : null, summary: f.summary, ideas: f.ideas } };
}
async function storeDelete(table, query) {
  if (!SB_URL || !SB_KEY) return false;
  try { const r = await fetch(`${SB_URL}/rest/v1/${table}?${query}`, { method: "DELETE", headers: { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}` } }); return r.ok; } catch { return false; }
}
async function storePatch(table, query, row) {
  if (!SB_URL || !SB_KEY) return false;
  try { const r = await fetch(`${SB_URL}/rest/v1/${table}?${query}`, { method: "PATCH", headers: { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}`, "content-type": "application/json", prefer: "return=minimal" }, body: JSON.stringify(row) }); return r.ok; } catch { return false; }
}
const deepKeys = (sid) => Array.from({ length: 10 }, (_, i) => `"${sid}_${i}"`).join(",");

// ---------- routes ----------
async function routeBook(req, q) {
  const { LIST, HANDWRITTEN } = await books();
  const id = q.get("id") || "", lang = langOf(q.get("lang") || "nl");
  const book = LIST[id] || (lang !== "nl" ? HANDWRITTEN[id] : null);
  if (!book) return json(req, 404, { error: "not_found" });
  const key = lang === "nl" ? id : `${id}@${lang}`;
  const hit = await storeGet("summaries", "id", key);
  if (hit) return json(req, 200, { cached: true, data: hit.data }, { "cache-control": "public, max-age=300" });
  if (!allowed(req)) return json(req, 403, { error: "forbidden" });
  if (limited(req)) return json(req, 429, { error: "rate_limited" });

  const r = await makeSummary(book, lang);
  if (!r.ok) return json(req, r.status || 502, { error: r.error || "upstream_error", message: r.message || "" });
  await storePut("summaries", { id: key, data: r.data });
  return json(req, 200, { cached: false, data: r.data });
}

function cutToSentence(t) {
  const m = [...t.matchAll(/[.!?…]["”’)]?(?=\s|$)/g)].pop();
  return m ? t.slice(0, m.index + m[0].length).trim() : t.trim();
}
async function routeDeep(req, q) {
  const { LIST, HANDWRITTEN } = await books();
  const id = q.get("id") || "", i = parseInt(q.get("i") || "", 10);
  if (!(i >= 0 && i < 20)) return json(req, 400, { error: "invalid_request" });
  const lang = langOf(q.get("lang") || "nl");
  const sid = lang === "nl" ? id : `${id}@${lang}`, key = `${sid}_${i}`;
  const hit = await storeGet("deep", "key", key);
  if (hit) return new Response(hit.text, { status: 200, headers: { "content-type": "text/plain; charset=utf-8", "x-cache": "hit", ...corsHeaders(req) } });

  let book = lang === "nl" ? HANDWRITTEN[id] || null : null;
  if (!book && (LIST[id] || HANDWRITTEN[id])) {
    const s = await storeGet("summaries", "id", sid);
    if (s?.data?.ideas) book = { ...(LIST[id] || HANDWRITTEN[id]), ideas: s.data.ideas };
  }
  const it = book?.ideas?.[i];
  if (!it) return json(req, 404, { error: "not_found" });
  if (!allowed(req)) return json(req, 403, { error: "forbidden" });
  if (limited(req)) return json(req, 429, { error: "rate_limited" });
  const up = await anthropicStream(deepPrompt(book, it, lang), { tier: "default", maxTokens: 4000 });
  if (!up.ok) return json(req, up.status, { error: up.error, message: up.message || "" });
  return streamText(req, async (write) => {
    const r = await pump(up.reader, write);
    if (r.error) return "\u0000ERR:" + r.error;
    const text = r.stop === "max_tokens" ? cutToSentence(r.text) : r.text;
    if (text.trim().length > 300) await storePut("deep", { key, text });
    return r.stop === "max_tokens" ? "\u0000TRUNC" : "";
  });
}

async function routeAi(req) {
  if (req.method !== "POST") return json(req, 405, { error: "method_not_allowed" });
  if (!allowed(req)) return json(req, 403, { error: "forbidden" });
  const appCode = env("APP_CODE");
  if (appCode && req.headers.get("x-app-code") !== appCode) return json(req, 401, { error: "no_code" });
  if (limited(req)) return json(req, 429, { error: "rate_limited" });
  let body = {}; try { body = await req.json(); } catch {}
  const prompt = typeof body?.prompt === "string" ? body.prompt : "";
  if (!prompt.trim()) return json(req, 400, { error: "invalid_request" });
  if (prompt.length > 80000) return json(req, 413, { error: "prompt_too_large" });
  const maxTokens = Math.min(Math.max(parseInt(body.maxTokens, 10) || 2000, 200), 4000);
  const up = await anthropicStream(prompt, { tier: body.tier === "quick" ? "quick" : "default", maxTokens });
  if (!up.ok) return json(req, up.status, { error: up.error, message: up.message || "" });
  return streamText(req, async (write) => {
    const r = await pump(up.reader, write);
    return r.error ? "\u0000ERR:" + r.error : r.stop === "max_tokens" ? "\u0000TRUNC" : "";
  });
}

async function routeGo(req, q) {
  const enc = encodeURIComponent;
  const { LIST, HANDWRITTEN } = await books().catch(() => ({ LIST: {}, HANDWRITTEN: {} }));
  const id = (q.get("id") || "").slice(0, 120);
  const lang = ["nl", "en", "de"].includes(q.get("lang") || "") ? q.get("lang") : "nl";
  const known = LIST[id] || HANDWRITTEN[id];
  const t = (q.get("t") || "").slice(0, 150).trim();
  const term = (t || (known ? `${known.title} ${known.author}` : "")).replace(/\s+/g, " ").trim();
  if (!term) return json(req, 400, { error: "invalid_request" });
  let store, url;
  if (lang === "de") { const tag = env("AMAZON_TAG_DE"); store = "amazon.de"; url = `https://www.amazon.de/s?k=${enc(term)}&i=stripbooks${tag ? `&tag=${enc(tag)}` : ""}`; }
  else if (lang === "en") { const tag = env("AMAZON_TAG_EN"); store = "amazon.co.uk"; url = `https://www.amazon.co.uk/s?k=${enc(term)}&i=stripbooks${tag ? `&tag=${enc(tag)}` : ""}`; }
  else {
    const search = `https://www.bol.com/nl/nl/s/?searchtext=${enc(term)}`, site = env("BOL_SITE_ID");
    store = "bol.com";
    url = site ? `https://partner.bol.com/click/click?p=2&t=url&s=${enc(site)}&f=TXL&url=${enc(search)}&name=${enc("Ideely")}` : search;
  }
  await Promise.race([storePut("clicks", { book_id: id || "eigen", lang, store }), new Promise((r) => setTimeout(r, 800))]).catch(() => {});
  return new Response(null, { status: 302, headers: { location: url, "cache-control": "no-store", "referrer-policy": "no-referrer" } });
}

// ---------- achtergrondtaak: kaarten verlengen en opnieuw schrijven ----------
async function routeBatch(req) {
  if (req.method !== "POST") return json(req, 405, { error: "method_not_allowed" });
  const cfg = await storeGet("batch_config", "id", "main");
  if (!cfg?.key || req.headers.get("x-batch-key") !== cfg.key) return json(req, 403, { error: "forbidden" });
  let item = null;
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/claim_batch`, { method: "POST", headers: { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}`, "content-type": "application/json" }, body: "{}" });
    const rows = r.ok ? await r.json() : []; item = Array.isArray(rows) ? rows[0] : rows;
  } catch {}
  if (!item?.id) return json(req, 200, { idle: true });
  const q = `id=eq.${encodeURIComponent(item.id)}`;
  const fail = async (msg) => { await storePatch("batch_queue", q, { status: (item.tries || 0) + 1 >= 3 ? "failed" : "pending", tries: (item.tries || 0) + 1, error: String(msg || "").slice(0, 300), updated_at: new Date().toISOString() }); return json(req, 200, { id: item.id, error: msg }); };
  try {
    const { LIST, HANDWRITTEN } = await books();
    if (item.kind === "regen") {
      const [id, l] = item.id.split("@"); const lang = langOf(l || "nl");
      const book = LIST[id] || HANDWRITTEN[id]; if (!book) return await fail("boek onbekend");
      const r = await makeSummary(book, lang); if (!r.ok) return await fail(r.message || r.error);
      await storePut("summaries", { id: item.id, data: r.data });
      await storeDelete("deep", `key=in.(${deepKeys(item.id)})`);
      await storePatch("batch_queue", q, { status: "done", result: { known: r.data.known, n: r.data.ideas?.length || 0 }, fixes: r.fixes || [], error: null, updated_at: new Date().toISOString() });
      return json(req, 200, { id: item.id, done: true });
    }
    if (item.kind === "expand") {
      const book = item.input?.book, old = item.input?.ideas || [], lang = langOf(item.input?.lang || "nl");
      const g = await anthropicText(expandPrompt(book, old, lang), { tier: "default", maxTokens: 8000 });
      if (!g.ok) return await fail(g.message || g.error);
      const ideas = parseIdeas(g.text);
      if (ideas.length !== old.length) return await fail(`aantal kaarten ${ideas.length}/${old.length} (${g.stop}) ${String(g.text).slice(0, 220)}`);
      ideas.forEach((x, i) => { x.title = old[i].title; x.apply = old[i].apply || ""; });
      const c = await anthropicText(checkPrompt(book, "", ideas, lang), { tier: "check", maxTokens: 12000 });
      if (!c.ok) return await fail(c.message || c.error);
      const f = applyFixes(c.text, ideas, "");
      if (f.failed) return await fail("controle onleesbaar");
      if (f.reject) return await fail("afgekeurd door controle");
      await storePatch("batch_queue", q, { status: "done", result: { ideas: f.ideas }, fixes: f.applied, error: null, updated_at: new Date().toISOString() });
      return json(req, 200, { id: item.id, done: true });
    }
    return await fail("onbekende taak");
  } catch (e) { return await fail("serverfout"); }
}

// ---------- anonieme meting ----------
const EVENTS = new Set(["open", "onboarded", "book_open", "book_done", "deep", "save", "paywall", "buy", "restore", "share", "rate", "feedback", "cta"]);
const evHits = new Map();
async function routeEv(req) {
  if (req.method !== "POST") return json(req, 405, { error: "method_not_allowed" });
  if (!allowed(req)) return json(req, 403, { error: "forbidden" });
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "onbekend", now = Date.now();
  const list = (evHits.get(ip) || []).filter((t) => now - t < 3600e3);
  if (list.length >= 300) return json(req, 429, { error: "rate_limited" });
  list.push(now); evHits.set(ip, list);
  let b = {}; try { b = await req.json(); } catch {}
  const uid = String(b.uid || "").slice(0, 40), ev = String(b.ev || "");
  if (!/^[a-z0-9-]{8,40}$/i.test(uid) || !EVENTS.has(ev)) return json(req, 400, { error: "invalid_request" });
  const clip = (v, n) => (v == null ? null : String(v).slice(0, n));
  await storePut("events", { uid, ev, book: clip(b.book, 120), lang: clip(b.lang, 5), plat: clip(b.plat, 10), ver: clip(b.ver, 20) });
  return new Response(null, { status: 204, headers: corsHeaders(req) });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
  const u = new URL(req.url);
  const route = u.pathname.replace(/\/+$/, "").split("/").pop();
  try {
    if (route === "book") return await routeBook(req, u.searchParams);
    if (route === "deep") return await routeDeep(req, u.searchParams);
    if (route === "ai") return await routeAi(req);
    if (route === "go") return await routeGo(req, u.searchParams);
    if (route === "ev") return await routeEv(req);
    if (route === "batch") return await routeBatch(req);
    if (route === "ideely") return json(req, 200, { ok: true, service: "ideely" });
    return json(req, 404, { error: "not_found" });
  } catch (e) {
    return json(req, 500, { error: "server_error" });
  }
});
