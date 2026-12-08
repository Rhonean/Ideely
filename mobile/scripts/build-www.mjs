// Kopieert de webapp naar www/ voor de telefoon-app. De bron blijft index.html in de hoofdmap.
// IDEELY_BUILD=test (gewone testversie, ideely-test.apk): zonder betaalmodel, dus gratis en onbeperkt.
// De Play Store-versie wordt zonder deze variabele gebouwd en heeft het betaalmodel wel.
import fs from "fs";
import path from "path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..", "..");
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..", "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of ["index.html", "icon.svg", "icon-192.png", "icon-512.png"]) {
  fs.copyFileSync(path.join(root, f), path.join(out, f));
}
// Versie uit de release (VERSION_NAME) in de app zetten; vanaf 1.1.0 is het de productieversie zonder gratis testperiode.
{
  const v = process.env.VERSION_NAME || "";
  const p = path.join(out, "index.html");
  let html = fs.readFileSync(p, "utf8");
  if (/^\d+\.\d+\.\d+$/.test(v)) {
    html = html.replace(/const APP_VER="[^"]*";/, `const APP_VER="${v}";`);
    const [ma, mi] = v.split(".").map(Number);
    if (ma > 1 || (ma === 1 && mi >= 1)) {
      const prod = html.replace("const TEST_PHASE=true;", "const TEST_PHASE=false;");
      if (prod === html) throw new Error("TEST_PHASE niet gevonden");
      html = prod; console.log(`productieversie ${v}: gratis testperiode uit voor nieuwe gebruikers`);
    }
    fs.writeFileSync(p, html);
  }
}
if (process.env.IDEELY_BUILD === "test") {
  const p = path.join(out, "index.html");
  const html = fs.readFileSync(p, "utf8");
  const free = html.replace(/const RC_KEYS=\{android:"[^"]*",ios:"[^"]*"\};/, 'const RC_KEYS={android:"",ios:""};');
  if (free === html) throw new Error("RC_KEYS niet gevonden: testversie zou het betaalmodel houden");
  fs.writeFileSync(p, free);
  console.log("testversie: betaalmodel uit");
}
console.log("www klaar:", fs.readdirSync(out).join(", "));
