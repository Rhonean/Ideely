# Groeirapport week 52 (ma 21 t/m zo 27 december 2026)

Gemaakt op ma 28 december 2026 door de wekelijkse taak. Bronnen: Buffer (organisatie "My organization", cijfers bijgewerkt t/m 28 dec 00:21) en Supabase `public.events` (project uqyeqahgclcprmnuzveq). Vergelijking met week 51 (14 t/m 20 dec). Tijden in Europe/Amsterdam. Let op: dit was de kerstweek (24–27 dec), dus lagere cijfers zijn deels te verwachten.

## Kort

- **Het Android-gebruik is ingestort, en dat komt niet door social.** Actieve Android-gebruikers: 3 (week 51: 52). Nieuwe gebruikers: 1 (week 51: 10). De daling begon op 18 dec (16 gebruikers) en op 19 dec was het er nog maar 1. Van de 47 gebruikers die op 3–5 dec begonnen, zijn er na 18 dec nog 2 actief. Dat ziet eruit als een testgroep die precies 14 dagen meedeed en daarna stopte, of als een probleem met de app of de vermelding in de Play Store. Web-events en website-events komen gewoon binnen, dus de server werkt. **Graag nakijken in de Play Console.**
- **Social: 84 weergaven/impressies (week 51: 153, −45%).** Zonder de ene uitschieter-Reel van vorige week (84) was week 51 69 en is dit +22%. Instagram 24, Threads 32, LinkedIn 28.
- **Proeven van deze week:** de kortere Reel (10 s) gaf iets meer weergaven per post (4,0 tegen 2,0–2,5), maar kijkers haken nog steeds na 1–2 s af. Muziek lukte niet (`search_instagram_audio` vereist een koppeling via Facebook Login). De LinkedIn-afbeelding hielp niet: 5 van de 5 posts met afbeelding haalden 1–2 impressies. De scène-opening op Threads gaf wisselende cijfers (7, 7, 2, 6, 2).
- **Social leverde opnieuw 0 aantoonbare kliks en 0 gebruikers op.** Alle `?src=`-bezoeken waren linkvoorbeeld-crawlers.
- **Nieuw signaal: boekpagina's zonder bron.** Ongeveer 11 bezoeken aan boekpagina's zonder bron en buiten de crawlermomenten (week 51: 1), waarvan 8 op zondagavond 27 dec. Mogelijk het begin van Google-verkeer. Search Console kan dat bevestigen.

## Kerncijfers

### Buffer (posts verzonden 21–27 dec)

| Kanaal | Posts | Weergaven / impressies | Bereik | Likes | Echte reacties onder post | Shares | Week 51 (weergaven) |
|---|---|---|---|---|---|---|---|
| Instagram (7 Reels) | 7 | 24 | 21 | 0 | 1 | 0 | 94 |
| Threads | 7 | 32 | – | 0 | 0 | 0 | 32 |
| LinkedIn-pagina | 7 | 28 impressies | 20 | 0 | 0 | 1 | 27 |
| **Totaal** | **21** | **84** | | **0** | **1** | **1** | **153** |

- Het totaaloverzicht van Buffer (`get_aggregated_post_metrics`) geeft 21 posts, 56 weergaven (Instagram 24 + Threads 32; LinkedIn-impressies telt het niet mee), 0 likes, 8 comments en 1 share. Van de 8 comments zijn er 7 het eigen tweede bericht van de Threads-thread. De echte reactie is 1 comment onder de Instagram-Reel van 23 dec.
- Buffer geeft geen linkklikken.

**Instagram per formaat**

| Formaat | Posts | Weergaven | Per post | Gem. kijktijd |
|---|---|---|---|---|
| Reel 15 s (21–22 dec, vóór de proef) | 2 | 2, 2 | 2,0 | 1,8 s / 6,6 s |
| Reel 10 s, haak op dia 1, geen muziek (23–27 dec) | 5 | 3, 3, 5, 5, 4 | 4,0 | 18,3 s / 2,0 / 1,0 / 1,4 / 0,7 s |
| Week 51, Reel 15 s zonder de eerste | 4 | 0, 5, 3, 2 | 2,5 | ±1 s |

De 18,3 s op 23 dec (Mom Test, EN) komt van 1 persoon (bereik 1) die de Reel een paar keer bekeek. Bij de andere 4 Reels van 10 s ligt de kijktijd tussen 0,7 en 2,0 s.

**Threads per post** (thread van 2, link in bericht 2)

| Datum | Opening | Taal | Weergaven |
|---|---|---|---|
| 21 dec | algemene bewering ("Een keuze die slecht uitpakt…") | NL | 5 |
| 22 dec | vraag ("Wil je eerlijke feedback geven?") | NL | 3 |
| 23 dec | scène, jij-vorm ("You show your mom your startup idea") | EN | 7 |
| 24 dec | scène, jij-vorm ("Je hebt de betere argumenten. Je wint de discussie.") | NL | 7 |
| 25 dec | historische persoon ("In de kou… Viktor Frankl") | NL | 2 |
| 26 dec | scène, jij-vorm ("2 a.m., and you suddenly remember…") | EN | 6 |
| 27 dec | scène ("Maandagochtend, brainstorm.") | NL | 2 |

Proef (23–27 dec): 4,8 per post (week 51: 6,2). De concrete opdracht aan het eind kreeg 0 antwoorden op 5 threads.

**LinkedIn per post**

| Datum | Taal | Afbeelding | Impressies | Bereik |
|---|---|---|---|---|
| 21 dec | NL | nee | 2 | 1 |
| 22 dec | NL | nee | **19** (1 share) | 14 |
| 23 dec | EN | ja | 1 | 1 |
| 24 dec | NL | ja | 1 | 1 |
| 25 dec | EN | ja | 2 | 1 |
| 26 dec | NL | ja | 2 | 1 |
| 27 dec | NL | ja | 1 | 1 |

Met afbeelding: gemiddeld 1,4 impressies (week 51 zonder afbeelding: 3,9). Over twee weken kwamen alleen de 2 posts die gedeeld werden boven de 3 impressies (18 dec: 13, 22 dec: 19).

**Nederlands tegenover Engels** (eerste week)

| Kanaal | NL (posts, per post) | EN (posts, per post) |
|---|---|---|
| LinkedIn | 5, 5,0 (zonder de gedeelde post: 1,5) | 2, 1,5 |
| Instagram | 5, 3,2 | 2, 4,0 |
| Threads | 5, 3,8 | 2, 6,5 |

Te weinig posts voor een conclusie. Engels doet het in elk geval niet slechter.

### Website ideely.nl (`plat='site'`, `ev='open'`)

| | Week 52 | Week 51 |
|---|---|---|
| Paginabezoeken totaal | **70** | 52 |
| LinkedIn-crawlers (`?src=linkedin` + `/boeken/` binnen 1 min na de post) | 18 | 14 + 11 |
| Threads-crawlers (`?src=threads` + zonder bron, binnen 2 min na de post) | 15 | 7 |
| `?src=instagram` (23 dec 12:16:32 en 12:21:32, precies 5 min uit elkaar, op het postmoment: crawler) | 2 | 0 |
| Andere bot-clusters (3 boekpagina's in 2 s op 23 dec, 2–3 keer `/` in dezelfde seconde op 22, 23 en 26 dec) | 10 | – |
| Homepage, losse bezoeken, mogelijk mensen | 13 | ±18 |
| **Boekpagina's zonder bron, losse bezoeken** | **±11** | 1 |

De boekpagina's zonder bron: The Richest Man in Babylon (25 dec), Hold Me Tight (2×, 26 dec 00:43 en 00:51), en op 27 dec Gottman, The Miracle Morning, Difficult Conversations, When, The Psychology of Money, The Power of Full Engagement, Mindset en Why We Sleep (13:51–23:31). Het zijn boeken die niet in de dagideeën zaten, dus waarschijnlijk zoekverkeer.

Daarnaast opende de webapp (`plat='web'`, `ev='open'`) 15 keer. 12 daarvan zijn crawlers van de Engelse links naar `/app/`: steeds om 07:46 (LinkedIn) en 19:32 (Threads), met taal `en`. Er zijn 2 echte webgebruikers (Nederlands), van wie 1 een boek opende en uitlas (21 dec, The 5 Love Languages).

### Funnel per bron (website → klik naar app → aanmelding)

| Bron | Bezoek (echt) | Klik (`cta`) | Aanmelding (`onboarded`) |
|---|---|---|---|
| LinkedIn (NL en EN) | 0 (18 + 9 crawlers) | 0 | 0 |
| Threads (NL en EN) | 0 (15 + 3 crawlers) | 0 | 0 |
| Instagram | 0 (2 crawlers) | 0 | 0 |
| Site zonder bron | ±24 | 0 (week 51: 1) | 0 via web |
| Geen bron (direct in de app / Play Store) | – | – | 1 (Android, Engels, 21 dec) |

### App

| | Week 52 | Week 51 | Verschil |
|---|---|---|---|
| Nieuwe gebruikers (`onboarded`) | **1** (Android) | 10 (Android) | −90% |
| Actieve gebruikers Android (`open`, uniek) | **3** (5 keer geopend) | 52 (159 keer) | −94% |
| Actieve gebruikers web (`open`, uniek, zonder crawlers) | 2 | 9 | −7 |
| Boek geopend (`book_open`) | 8 keer, 4 gebruikers | 31 keer, 9 gebruikers | −23 |
| Boek uitgelezen (`book_done`) | 2 keer, 2 gebruikers | 12 keer, 7 gebruikers | −10 |
| Paywall getoond | 1 | 25 | −24 |
| Aankoop (`buy`) | 0 | 1 | −1 |
| Gedeeld / beoordeeld / feedback | 0 / 0 / 0 | 5 / 4 / 5 | – |

**Android per dag (unieke gebruikers):** 10–17 dec 27–35 per dag, 18 dec 16, 19 dec 1, 20–27 dec 0–2. De laatste "normale" uren waren de avond van 17 dec en de nacht van 18 dec. Daarna kwamen er alleen nog events van gebruikers met versie 1.1.4. Gebruikers met 1.0.6, 1.1.1, 1.1.2 en 1.1.3 zijn allemaal gestopt. **Wie stopte er:** van de 47 gebruikers die op 3, 4 of 5 dec begonnen, zijn er na 18 dec nog 2 actief. Mogelijke oorzaken, nog niet te onderscheiden vanuit de data: (1) een gesloten test in de Play Store van 14 dagen die afliep, (2) een probleem met de app of de vermelding (bijvoorbeeld een review, of de app niet meer zichtbaar), (3) oudere versies die geen events meer versturen. In de code van de server (`routeEv`) is sinds 15 dec niets veranderd. Web en site sturen nog gewoon events, dus de meting zelf werkt.

## Top-3 posts

1. **LinkedIn, 22 dec, Radical Candor ("Wie eerlijke feedback wil geven, moet eerst leren erom te vragen")**: 19 impressies, bereik 14, 1 share. Net als 18 dec (13 impressies) komt het bereik door een share. Zonder share haalt de pagina 1–2 impressies. Herkenbaar werkthema (feedback), Nederlands, zonder afbeelding.
2. **Threads, 23 dec, The Mom Test (EN, "You show your mom your startup idea. She loves it.")** en **24 dec, Carnegie ("Je hebt de betere argumenten. Je wint de discussie. En toch…")**: elk 7 weergaven. Beide openen in de jij-vorm met een situatie die de lezer zelf kent, in korte zinnen. 26 dec ("2 a.m., and you suddenly remember…", EN) deed hetzelfde en haalde 6.
3. **Instagram, 23 dec, The Mom Test (EN Reel van 10 s, "Your mom will always love your idea")**: 3 weergaven, maar een gemiddelde kijktijd van 18,3 s (1 persoon keek meerdere keren) en de enige echte comment van de week. Ook hier een jij-bewering die tegen de verwachting ingaat.

## Flop-3 posts

1. **LinkedIn met afbeelding, 23, 24 en 27 dec**: elk 1 impressie en bereik 1. Alle 5 posts met afbeelding haalden 1–2. De afbeelding maakt de post niet zichtbaarder. Waarschijnlijk telt alleen de pagina-beheerder zelf.
2. **Threads, 25 dec, Frankl ("In de kou, tijdens zware dwangarbeid…")** en **27 dec, Quiet ("Maandagochtend, brainstorm.")**: elk 2 weergaven, ondanks een scène-opening. Frankl is een zwaar onderwerp op eerste kerstdag. De brainstorm-scène noemt een werkmaandag op een zondagavond. Een scène op zich is dus niet genoeg. De beste threads beschrijven een situatie in de jij-vorm die de lezer die dag zelf kan meemaken.
3. **Instagram, 27 dec, Quiet (Reel van 10 s, "De beste brainstorm begint alleen")**: 4 weergaven met de kortste kijktijd van de week (0,69 s). Dia 1 is een algemene bewering, geen jij-situatie.

## Wat verder opvalt

- **De app-cijfers van week 50–51 zijn geen goede basis meer.** Het grootste deel van de actieve gebruikers was één groep die begon op 3–5 dec en stopte op 18 dec. De echte organische basis is nu: ±1 nieuwe Android-gebruiker per week en 2–3 actieve gebruikers. Daarmee worden vergelijkingen eerlijker, maar het is ook een veel kleinere basis dan het leek.
- **Social brengt nog steeds niemand naar de website.** Twee weken lang 0 aantoonbare kliks van LinkedIn, Instagram en Threads samen (week 51: hooguit 1). Bij 10–20 weergaven per dag is dat ook niet te verwachten.
- **Zoekverkeer lijkt op gang te komen.** ±11 losse bezoeken aan boekpagina's die niet in de posts zaten (week 51: 1). Dat is nu de enige bron van echte bezoekers die groeit. Sjoerd kan dit bevestigen in Search Console (zoekopdrachten en klikken per pagina).
- **Crawlers van Engelse links** openen `/app/` en tellen als webapp-`open` met taal `en` (12 keer deze week, steeds om 07:46 en 19:32). Tel die niet als gebruiker.
- **Muziek bij Reels kan niet via Buffer** zolang Instagram niet via Facebook Login aan Buffer is gekoppeld.
- **Buffer**: 6 posts ingepland (28 en 29 dec), 0 wachten op goedkeuring. Er staan nog 2 oude concepten van 8 en 9 dec (Instagram Atomic Habits, Threads Extreme Ownership) die nooit zijn goedgekeurd. Sjoerd kan ze weggooien. Deze taak verwijdert niets.

## 3 aanpassingen voor week 53 (vanaf de posts van 30 dec)

De dagelijkse taak van 28 dec heeft de posts voor 29 dec al ingepland. Deze aanpassingen gelden vanaf de taak van 29 dec (posts van 30 dec).

1. **Formaat LinkedIn: geen losse afbeelding meer, maar een carrousel (PDF) op Nederlandse dagen.** Maak van de 5 dia's van het TikTok-pakket (`site/tiktok/<datum>/1.png`…`5.png`, die al dagelijks worden gemaakt) één PDF (`site/deel/<datum>-carrousel.pdf`), upload die met `upload_asset` (url) en voeg hem toe als `document`-asset met titel = haak. Op Engelse LinkedIn-dagen alleen tekst, zonder afbeelding. Tekst, link onderaan en 07:45 blijven. Waarom: met afbeelding 5 van de 5 keer 1–2 impressies (gemiddeld 1,4), zonder afbeelding in week 51 gemiddeld 3,9. Een carrousel is het enige LinkedIn-formaat dat nog niet getest is. Lukt het uploaden niet, plaats dan alleen tekst.
2. **Haak voor alle kanalen: open met een situatie in de jij-vorm die de lezer vandaag zelf kan meemaken**, in 2–3 korte zinnen ("Je hebt de betere argumenten. Je wint de discussie. En toch…", "You show your mom your startup idea."). Niet openen met een historische persoon of een algemene bewering. Laat de situatie passen bij de dag (geen werkoverleg op zaterdag of zondag). Dit geldt voor Threads bericht 1, dia 1 van de Reel en de eerste zin op LinkedIn. De slotopdracht op Threads vervalt (0 antwoorden op 5, net als de open vraag in week 51). Waarom: de 3 threads met een jij-situatie haalden 7, 7 en 6 weergaven, die met een historische persoon, algemene bewering of werkscène op zondag 2–5. De enige Reel met lange kijktijd en een comment (23 dec) opende ook zo. Dit zijn 7 posts, dus een aanwijzing.
3. **Onderwerp: kies in deze week boeken over gesprekken, feedback en omgaan met anderen** (bijvoorbeeld Crucial Conversations, Difficult Conversations, Nonviolent Communication, Never Split the Difference, Getting to Yes; alleen boeken met een openbare boekpagina, en niet binnen 30 dagen herhaald). Waarom: Radical Candor (LinkedIn 19), The Mom Test (Threads 7, Reel met comment) en Carnegie (Threads 7) waren de beste posts van de week. Ook Difficult Conversations en Getting to Yes werden deze week zonder post bezocht of gelezen. Dit is een proef. Vergelijk volgende week de weergaven per post van deze onderwerpen met de andere onderwerpen uit week 51–52.

Volgende week vergelijken: LinkedIn-impressies per post (carrousel NL tegenover alleen tekst EN; nu 1,4 met afbeelding), Threads-weergaven per post (nu 4,8), Instagram-weergaven en kijktijd per Reel (nu 4,0 en 0,7–2 s), het aantal losse bezoeken aan boekpagina's zonder bron (nu ±11) en de Android-cijfers na controle in de Play Console.
