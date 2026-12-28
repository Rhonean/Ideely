# Ideely groeimotor – werkwijze voor de geplande taken

Dit bestand is de vaste werkwijze voor de dagelijkse post-taak en het wekelijkse rapport.
Repo: github.com/Rhonean/Ideely (branch main). Website: https://ideely.nl (GitHub Pages, deployt bij elke push).

## Doel
Meer mensen die Ideely leren kennen en gaan lezen, in Nederland en België.
Kanalen (via Buffer): LinkedIn-pagina Ideely, Instagram, Threads. Plus TikTok @ideely (handmatig, via ideely.nl/tiktok/).
Sinds **2026-12-08** worden posts **direct ingepland** op hun tijdslot (geen goedkeuring meer nodig; zie "Besluiten").

## Dagelijkse taak
1. Lees `growth/posted.json` (welke boeken/ideeën al gebruikt zijn) en `growth/learnings.md` (wat werkt).
2. Kies één idee uit een boek met een openbare boekpagina (catalogus in `index.html`, `id="catalog"`; slug via `node scripts/build-book-pages.mjs /tmp/x` → `/tmp/x/boek-slugs.json`). Geen boek twee keer binnen 30 dagen; wissel onderwerpen af; volg de lessen uit learnings.md.
3. Maak de afbeelding: `python3 scripts/share_image.py --title … --body … --book … --author … --out site/deel/<datum>.png` (map `site/deel/` aanmaken als die er niet is). Commit + push. Een push start de website-deploy niet altijd vanzelf: start hem daarom altijd met `gh api -X POST repos/Rhonean/Ideely/actions/workflows/pages.yml/dispatches -f ref=main` en wacht tot `https://ideely.nl/deel/<datum>.png` bereikbaar is (via WebFetch of de status van de run). Lukt de deploy niet (bijv. 'startup failure' door een storing bij GitHub), probeer het na 10 minuten nog één keer; lukt het dan nog niet, sla Instagram die dag over en meld het.
4. Kies de taal per kanaal op basis van de **dag waarop de post verschijnt** (dus morgen):
   - **LinkedIn**: Engels op maandag, woensdag en vrijdag; Nederlands op dinsdag, donderdag, zaterdag en zondag.
   - **Instagram en Threads/Bluesky**: Engels op woensdag en zaterdag; anders Nederlands.
   - **TikTok-pakket**: altijd Nederlands.
   Engelse posts: natuurlijk Engels (geen letterlijke vertaling), Engelse boektitel, Engelse hashtags (bijv. #books #personaldevelopment #leadership). De boekpagina's zijn Nederlands, dus link in Engelse posts naar `https://ideely.nl/app/?boek=<boek-id>&utm_source=<kanaal>_en` (bijv. `linkedin_en`; de app opent in de taal van de browser en bewaart de bron). De Instagram-afbeelding maak je dan ook met Engelse titel en tekst. Zet in posted.json per post de taal (`"lang":"nl"` of `"en"`).
   Schrijf per kanaal een tekst in eigen woorden, gebaseerd op de kaarttekst (geen nieuwe feiten toevoegen):
   - **LinkedIn**: haak in de eerste zin, 80–150 woorden, het idee + één toepassing, eindig met link `https://ideely.nl/boek/<slug>/?utm_source=linkedin&utm_campaign=dagidee`. 3 hashtags max.
   - **Instagram**: afbeelding + korte caption (40–80 woorden), "Link in bio", 5–8 hashtags.
   - **Threads/Bluesky**: max. 280 tekens + link met `utm_source=threads` of `utm_source=bluesky`.
5. Zet de posts via Buffer klaar voor de volgende dag (LinkedIn 07:45, Instagram 12:15, Threads/Bluesky 19:30, Europe/Amsterdam) — direct **ingepland** (geen concept).
6. **TikTok-pakket** (account @ideely, wordt met de hand geplaatst door Sjoerds zoon; niet via Buffer): maak met hetzelfde boek `python3 scripts/tiktok_pack.py --book-id <id> --date <datum van morgen> --hook "<haakje, bijv. '3 lessen uit … die …'>" --caption "<tekst met 4–6 hashtags waaronder #booktok #boekentips>" --ideas <drie idee-indexen>`. Dit zet 5 dia's en de tekst op https://ideely.nl/tiktok/ (niet geïndexeerd). Commit en push mee met de afbeelding vóór de deploy.
7. Voeg het gebruikte idee toe aan `growth/posted.json` (datum, boek-id, idee-index, kanalen, Buffer-post-id's) en push.
Nooit: reageren op anderen, volgen, DM's sturen, advertenties, of iets plaatsen buiten deze drie kanalen.

## Wekelijks rapport (maandag)
1. Haal uit Buffer de cijfers per post van de afgelopen week (bereik, interacties, klikken). Vergelijk sinds 2026-12-21 ook Nederlandse en Engelse posts per kanaal (veld `lang` in posted.json; bron `<kanaal>_en` in de meting).
2. Haal uit Supabase (project uqyeqahgclcprmnuzveq, tabel `events`): websitebezoek (`plat='site'`, kolom `book` bevat pad en `?src=`), nieuwe app-gebruikers (`ev='onboarded'`), gelezen boeken (`book_open`, `book_done`), per platform.
   Funnel per bron (sinds 2026-12-08): websitebezoek (`plat='site'`, `ev='open'`) → klik naar de app (`plat='site'`, `ev='cta'`) → aanmelding (`ev='onboarded'`, kolom `book` = `src:<bron>`, bijv. `src:linkedin`; zonder bron = leeg). De bron gaat van de website mee naar de webapp als `?src=`. Rapporteer de conversie per stap en per bron.
3. Schrijf `growth/rapport-<jaar>-w<week>.md`: cijfers, top-3 en flop-3 posts, wat opvalt, en 3 concrete aanpassingen voor volgende week.
4. Werk `growth/learnings.md` bij met wat aantoonbaar werkt (onderwerp, haak, tijdstip, formaat).
5. Push, en stuur Sjoerd een korte samenvatting (5 regels) met de link naar het rapport op GitHub.

## Buffer
- Organisatie: "My organization" (id 6b17070df2d27fa521ad8b4f), tijdzone Europe/Amsterdam. Gratis plan: 3 kanalen, max. 10 ingeplande posts tegelijk.
- Kanalen: Instagram `idee.ly`, LinkedIn-pagina Ideely (linkedin.com/company/ideeely), Threads `idee.ly`. Kanaal-id's altijd ophalen met list_channels; nooit raden.
- Inplannen: maak posts met `schedulingType: automatic`, `mode: customScheduled` en `dueAt` op het tijdslot, zonder `saveToDraft`. Nooit `shareNow`.
- Zijn er (nog) geen kanalen gekoppeld, maak dan alleen de teksten en afbeelding en meld dat.

## Besluiten
- 2026-12-07: kanalen LinkedIn-pagina Ideely, Instagram (idee.ly), Threads (idee.ly); eerste 2 weken goedkeuren (concepten t/m 2026-12-21).
- 2026-12-07: TikTok @ideely toegevoegd; dagelijks een pakket op ideely.nl/tiktok/, handmatig geplaatst (account op naam van Sjoerd, zoon maakt/plaatst met toezicht van Sjoerd).
- 2026-12-07: dagelijkse taak om 06:52, weekrapport maandag 07:41 (Europe/Amsterdam), door Sjoerd bevestigd.
- 2026-12-08: Sjoerd: goedkeuren hoeft niet meer; posts direct automatisch inplannen volgens schema (vervangt de conceptperiode t/m 2026-12-21).
- 2026-12-28: Sjoerd: alle kanalen mogen ook verwijzen naar de online versie op ideely.nl (voor wie geen Android heeft), bijv. 'Geen Android? Lees online op ideely.nl'.
- 2026-12-28: Ideely staat openbaar in Google Play (https://play.google.com/store/apps/details?id=nl.procontrolworks.ideely). Boekpagina's en ideely.nl tonen nu de knop 'Download voor Android'. Posts mogen de app noemen als 'nu in de Play Store'; Engelse posts mogen naar de Play Store-link verwijzen in plaats van de webapp.
- 2026-12-20: Sjoerd: posts ook in het Engels, met name LinkedIn; goede mix Nederlands/Engels. Uitgewerkt in stap 4 (LinkedIn 3×/week Engels, Instagram en Threads 2×/week, TikTok Nederlands). Weekrapport vergelijkt bereik NL vs EN.
- 2026-12-08: ideely.nl geverifieerd in Google Search Console (domein-property); sitemap ingediend, 100 pagina's gevonden. Search Console-cijfers zijn alleen via Sjoerd beschikbaar.
