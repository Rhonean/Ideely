# Ideely groeimotor – werkwijze voor de geplande taken

Dit bestand is de vaste werkwijze voor de dagelijkse post-taak en het wekelijkse rapport.
Repo: github.com/Rhonean/Ideely (branch main). Website: https://ideely.nl (GitHub Pages, deployt bij elke push).

## Doel
Meer mensen die Ideely leren kennen en gaan lezen, in Nederland en België.
Kanalen (via Buffer): LinkedIn-pagina Ideely, Instagram, Threads of Bluesky.
Tot en met **2026-12-21** worden posts als **concept** klaargezet; Sjoerd keurt ze in Buffer goed. Daarna alleen automatisch inplannen als Sjoerd dat expliciet heeft bevestigd (zie "Besluiten" onderaan).

## Dagelijkse taak
1. Lees `growth/posted.json` (welke boeken/ideeën al gebruikt zijn) en `growth/learnings.md` (wat werkt).
2. Kies één idee uit een boek met een openbare boekpagina (catalogus in `index.html`, `id="catalog"`; slug via `node scripts/build-book-pages.mjs /tmp/x` → `/tmp/x/boek-slugs.json`). Geen boek twee keer binnen 30 dagen; wissel onderwerpen af; volg de lessen uit learnings.md.
3. Maak de afbeelding: `python3 scripts/share_image.py --title … --body … --book … --author … --out site/deel/<datum>.png` (map `site/deel/` aanmaken als die er niet is). Commit + push; de afbeelding staat na ±2 minuten op `https://ideely.nl/deel/<datum>.png`.
4. Schrijf per kanaal een tekst in het Nederlands, in eigen woorden, gebaseerd op de kaarttekst (geen nieuwe feiten toevoegen):
   - **LinkedIn**: haak in de eerste zin, 80–150 woorden, het idee + één toepassing, eindig met link `https://ideely.nl/boek/<slug>/?utm_source=linkedin&utm_campaign=dagidee`. 3 hashtags max.
   - **Instagram**: afbeelding + korte caption (40–80 woorden), "Link in bio", 5–8 hashtags.
   - **Threads/Bluesky**: max. 280 tekens + link met `utm_source=threads` of `utm_source=bluesky`.
5. Zet de posts via Buffer klaar voor de volgende dag (LinkedIn 07:45, Instagram 12:15, Threads/Bluesky 19:30, Europe/Amsterdam) — als **concept/idee** zolang de goedkeuringsperiode loopt.
6. Voeg het gebruikte idee toe aan `growth/posted.json` (datum, boek-id, idee-index, kanalen, Buffer-post-id's) en push.
Nooit: reageren op anderen, volgen, DM's sturen, advertenties, of iets plaatsen buiten deze drie kanalen.

## Wekelijks rapport (maandag)
1. Haal uit Buffer de cijfers per post van de afgelopen week (bereik, interacties, klikken).
2. Haal uit Supabase (project uqyeqahgclcprmnuzveq, tabel `events`): websitebezoek (`plat='site'`, kolom `book` bevat pad en `?src=`), nieuwe app-gebruikers (`ev='onboarded'`), gelezen boeken (`book_open`, `book_done`), per platform.
3. Schrijf `growth/rapport-<jaar>-w<week>.md`: cijfers, top-3 en flop-3 posts, wat opvalt, en 3 concrete aanpassingen voor volgende week.
4. Werk `growth/learnings.md` bij met wat aantoonbaar werkt (onderwerp, haak, tijdstip, formaat).
5. Push, en stuur Sjoerd een korte samenvatting (5 regels) met de link naar het rapport op GitHub.

## Besluiten
- 2026-12-07: kanalen LinkedIn-pagina Ideely, Instagram, Threads/Bluesky; eerste 2 weken goedkeuren.
