# Groeirapport week 51 (ma 14 t/m zo 20 december 2026)

Gemaakt op ma 21 december 2026 door de wekelijkse taak. Bronnen: Buffer (organisatie "My organization", cijfers bijgewerkt t/m 21 dec 07:13) en Supabase `public.events` (project uqyeqahgclcprmnuzveq). Vergelijking met week 50 (7 t/m 13 dec). Tijden in Europe/Amsterdam.

## Kort

- **Social komt op gang: 153 weergaven/impressies tegen 6 in week 50.** Dat komt vrijwel helemaal door de twee proeven van deze week: Instagram als Reel (94 weergaven) en Threads als thread zonder link in het eerste bericht (31 weergaven op 5 posts).
- **Eén Reel deed het meeste werk.** De eerste Reel (16 dec, Mindset) haalde 84 weergaven en bereik 79. De vier Reels daarna haalden samen 10. Kijkers haken binnen ±1 seconde af.
- **Social levert nog geen bezoekers of gebruikers op.** Van de 22 websitebezoeken met `?src=` zijn er 21 linkvoorbeeld-crawlers. Hooguit 1 bezoek is een echte klik (Threads, 16 dec 20:09). Instagram gaf 0 bezoeken.
- **Nieuwe app-gebruikers: 10 (week 50: 7, +43%)**, allemaal Android en zonder bron. Nederlands 3, Duits 4, Engels 3.
- **Eerste aankoop ooit**: een jaarabonnement op 15 dec om 16:42 (Android, Nederlands). Let op: aanmelding en aankoop liggen 32 seconden uit elkaar. Het kan een bestaande gebruiker zijn die opnieuw installeerde, of een test. Nakijken in de Play Console.
- **De meetfout van vorige week is opgelost**: `cta` staat in `EVENTS` en het eerste klik-event is opgeslagen (17 dec, 12:11, homepage).

## Kerncijfers

### Buffer (posts verzonden 14–20 dec)

| Kanaal | Posts | Weergaven / impressies | Bereik | Reacties (likes) | Echte reacties onder post | Shares | Week 50 (weergaven) |
|---|---|---|---|---|---|---|---|
| Instagram | 7 (2 afbeeldingen, 5 Reels) | 94 | 88 | 2 | 0 | 0 | 0 |
| Threads | 7 | 32 | – | 0 | 0 | 0 | 1 |
| LinkedIn-pagina | 7 | 27 impressies | 21 | 2 | 0 | 1 | 5 |
| **Totaal** | **21** | **153** | | **4** | **0** | **1** | **6** |

- Het totaaloverzicht van Buffer (`get_aggregated_post_metrics`) geeft 21 posts, 126 weergaven, 4 reacties, 5 comments en 1 share. LinkedIn-impressies telt het niet mee (126 = Instagram 94 + Threads 32).
- De 5 "comments" zijn op Threads, op 16 t/m 20 dec precies 1 per post. Dat is steeds het eigen tweede bericht van de thread (met de link). Er kwamen dus **0 echte reacties**, ook al eindigde elk eerste bericht met een open vraag.
- Buffer geeft geen linkklikken.

**Instagram per formaat**

| Formaat | Posts | Weergaven | Per post | Gem. kijktijd |
|---|---|---|---|---|
| Losse afbeelding (14–15 dec) | 2 | 0 | 0 | – |
| Reel, 15 s (16–20 dec) | 5 | 94 (84, 0, 5, 3, 2) | 18,8 (zonder de eerste: 2,5) | 0,98 s / – / 1,26 s / 3,35 s / 13,3 s |

Over twee weken samen: losse afbeelding 8 van 8 keer 0 bereik. Reel 4 van 5 keer meer dan 0.

**Threads per formaat**

| Formaat | Posts | Weergaven | Per post |
|---|---|---|---|
| Link in de post (14–15 dec) | 2 | 1, 0 | 0,5 |
| Thread van 2, geen link in bericht 1 (16–20 dec) | 5 | 8, 10, 2, 11, 0 | 6,2 |
| Week 50 (link in de post) | 6 | 1 | 0,2 |

**LinkedIn**: alle 7 posts kregen impressies (1–13). In week 50 waren 4 van de 6 posts nul. Gemiddeld 3,9 impressies per post (week 50: 0,8). De uitschieter is 18 dec (13 impressies, bereik 10, 1 reactie, 1 share).

### Website ideely.nl (`plat='site'`, `ev='open'`)

| | Week 51 | Week 50 |
|---|---|---|
| Paginabezoeken totaal | **52** | 96 (waarvan 41 Googlebot) |
| Met `?src=linkedin`, binnen 1 min na de post (2 per post, crawlers) | 14 | 10 |
| Met `?src=threads`, binnen 2 min na de post (crawlers) | 7 | 7 |
| Zonder bron, in dezelfde seconde als die crawlers (incl. `/boeken/` om 07:46) | 11 | 16 |
| Met `?src=threads`, 38 min na de post (16 dec 20:09, Mindset): mogelijk echt | 1 | – |
| Met `?src=instagram` | 0 | 1 |
| Overig, mogelijk mensen | 19 | 21 |

Die 19 overige bezoeken zijn vrijwel allemaal de homepage, onder andere een cluster van 4 op 15 dec tussen 10:14 en 10:31, en 4 op 16 dec tussen 16:34 en 17:36. Verder 1 bezoek aan de boekpagina van Radical Candor (18 dec, 14:04).

**Per pagina** (ruw): `/` 19, boekpagina's van de dagideeën 2–3 elk (bijna alleen crawlers), `/boeken/` 4 (crawlers), Radical Candor 1.

### Funnel per bron (website → klik naar app → aanmelding)

| Bron | Bezoek (echt) | Klik (`cta`) | Aanmelding (`onboarded`) |
|---|---|---|---|
| LinkedIn | 0 (14 crawlers) | 0 | 0 |
| Threads | 1 (7 crawlers) | 0 | 0 |
| Instagram | 0 | 0 | 0 |
| Site zonder bron | ~19 | 1 (17 dec, homepage) | 0 via web |
| Geen bron (direct in de app / Play Store) | – | – | 10 (Android) |

Na de klik van 17 dec 12:11 volgde geen web-aanmelding. Een klik naar de Play Store geeft geen bron mee. Een Android-aanmelding is dus niet aan de website te koppelen.

### App

| | Week 51 | Week 50 | Verschil |
|---|---|---|---|
| Nieuwe gebruikers (`onboarded`) | **10** (Android 10, web 0) | 7 (Android 6, web 1) | +43% |
| Taal nieuwe gebruikers | de 4, en 3, nl 3 | de 4, en 2, nl 1 | meer NL |
| Actieve gebruikers Android (`open`, uniek) | 52 (159 keer geopend) | 52 (273 keer) | gelijk; minder vaak geopend |
| Actieve gebruikers web (`open`, uniek) | 9 | 8 | +1 |
| Boek geopend (`book_open`) | 31 keer, 9 gebruikers | 46 keer, 7 gebruikers | −15 keer, +2 gebruikers |
| Boek uitgelezen (`book_done`) | 12 keer, 7 gebruikers | 23 keer, 4 gebruikers | −11 keer, +3 gebruikers |
| Paywall getoond | 25 keer, 9 gebruikers | 11 keer, 4 gebruikers | +14 |
| Aankoop (`buy`) | **1** (jaarabonnement) | 0 | eerste ooit |
| Gedeeld vanuit de app (`share`) | 5 keer, 3 gebruikers | 1 | +4 |
| Feedback geopend | 5 gebruikers | 1 | +4 |

Het lezen is breder verdeeld. In week 50 kwam het merendeel van één gebruiker. Nu leest de grootste lezer 16 van de 43 boek-events, en lezen 9 gebruikers. Meest geopend: On Writing Well (5) en Seneca (4). De boeken van de dagideeën werden in de app nauwelijks geopend (Four Thousand Weeks 1, Rest 1).

## Top-3 posts

1. **Instagram Reel, 16 dec, Mindset ("Is falen een oordeel over wie je bent, of informatie?")**: 84 weergaven, bereik 79, 1 like. Het was de eerste Reel van het account. Instagram laat een nieuw formaat vaak eerst aan een testgroep van niet-volgers zien. De haak (een tegenstelling in een vraag) werkte niet als vasthouder: de gemiddelde kijktijd was 0,98 s van de 15 s.
2. **LinkedIn, 18 dec, Four Thousand Weeks ("Hoe sneller je je inbox leegt, hoe sneller hij weer volloopt")**: 13 impressies, bereik 10, 1 reactie, 1 share. Een herkenbare werkergernis als eerste zin, en de enige share van de week. Die share verklaart waarschijnlijk het grootste deel van het bereik.
3. **Threads, 19 dec, Rest ("Hemingway stopte met schrijven zodra hij wist hoe het verder moest")** en **17 dec, Made to Stick ("Je tikt een bekend liedje op tafel…")**: 11 en 10 weergaven. Beide openen met een concrete scène of persoon en hebben geen link in bericht 1.

## Flop-3 posts

1. **Instagram, losse afbeeldingen 14 en 15 dec (Essentialism, Meditations)**: 0 weergaven. Nu 8 van de 8 afbeeldingsposts op 0 bereik.
2. **Instagram Reel, 17 dec, Made to Stick**: 0 weergaven en 0 bereik, als enige Reel. Dat de Reel van de dag ervoor 84 haalde, maakt een probleem met verwerken of ophalen waarschijnlijker dan de inhoud. Even nakijken in de Instagram-app.
3. **Threads, 20 dec, Tiny Habits (0 weergaven) en 18 dec, Four Thousand Weeks (2)**: zelfde formaat als de best scorende threads, maar deze openden met een algemene bewering ("Je hoeft een nieuwe gewoonte niet te onthouden", "Hoe sneller je je inbox leegt…") en niet met een persoon of scène. Met 5 posts is dat een aanwijzing, geen bewijs.

## Wat verder opvalt

- **Bereik zonder kliks.** 153 weergaven gaven hooguit 1 echte klik naar de website. Het gat zit nu niet meer alleen bij bereik, maar ook bij de stap van post naar website. Op Instagram is er geen link in de post ("Link in bio") en kijkt men 1 s.
- **Crawlers blijven de bronmeting vervuilen.** Elke LinkedIn-post geeft binnen een minuut 2 bezoeken met `?src=linkedin`, en elke Threads-link 1 met `?src=threads` plus 1 zonder bron. Tel `?src=`-bezoek in de eerste 2 minuten na de post nooit als klik.
- **Threads-"reacties" in Buffer zijn het eigen tweede bericht.** Tel ze niet mee. De open vraag aan het eind kreeg 0 antwoorden op 5 threads.
- **Paywall meer gezien (25× bij 9 gebruikers)** en de eerste aankoop. Als die aankoop echt is, is dat het belangrijkste cijfer van de week.
- **Groei komt nog steeds uit de Play Store**, niet uit social: 10 van de 10 nieuwe gebruikers zonder bron, 7 van de 10 Duits- of Engelstalig.
- **Vanaf 21 dec gaan posts direct ingepland** (de goedkeuringsperiode is voorbij) en **wisselen Nederlands en Engels af**. Volgende week vergelijkt het rapport voor het eerst NL en EN per kanaal (veld `lang` in posted.json, bron `<kanaal>_en`).
- **Buffer**: 6 posts ingepland (21 en 22 dec), 0 wachten op goedkeuring. De 2 oude concepten van 8 en 9 dec (Instagram Atomic Habits, Threads Extreme Ownership) staan er nog. Sjoerd kan ze weggooien. Deze taak verwijdert niets.

## 3 aanpassingen voor week 52 (22–28 dec)

1. **Formaat Instagram: kortere Reel met de haak in de eerste seconde, plus muziek.** Blijf Reels maken (afbeelding: 8 van 8 keer 0, Reel: 4 van 5 keer meer dan 0), maar 2 s per dia in plaats van 3 (10 s totaal). Dia 1 moet de haak zelf zijn, als korte vraag of tegenstelling in grote letters. Voeg een geluid toe via `search_instagram_audio` (rustig instrumentaal) en geef het onveranderd mee als `metadata.instagram.audio`. Lukt dat niet, plaats dan zonder audio en meld het. Tijdstip blijft 12:15. Waarom: de gemiddelde kijktijd was 1 s op een video van 15 s. Instagram stopt met verspreiden als niemand blijft kijken.
2. **Haak Threads: open bericht 1 met een concrete persoon of scène**, in de stijl van "Hemingway stopte met schrijven zodra…" of "Je tikt een liedje op tafel…", niet met een algemene bewering. Formaat (thread van 2, link pas in bericht 2) en tijdstip (19:30) blijven. Vervang de open slotvraag door één concrete opdracht ("Probeer het morgen bij…"), want de vragen kregen 0 antwoorden. Waarom: de threads met een scène of persoon haalden 10–11 weergaven, die met een algemene bewering 0–2.
3. **Formaat LinkedIn: zet de afbeelding van de dag bij de post.** Voeg `https://ideely.nl/deel/<datum>.png` (die al voor Instagram wordt gemaakt; bij Engelse posts de Engelse versie) als afbeelding toe aan de LinkedIn-post. Tekst, link onderaan en tijdstip 07:45 blijven gelijk. Waarom: LinkedIn-posts met alleen tekst en een externe link haalden 1–3 impressies, behalve wanneer de post gedeeld werd (18 dec: 13). Een afbeelding valt meer op in de feed. Dit is een proef. Vergelijk volgende week de impressies per post met 3,9 nu.

Volgende week vergelijken: Instagram-weergaven en kijktijd per Reel (nu 2,5 weergaven en ±1 s zonder de eerste), Threads-weergaven per post (nu 6,2), LinkedIn-impressies per post (nu 3,9), en NL tegenover EN per kanaal.
