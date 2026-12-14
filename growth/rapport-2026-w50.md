# Groeirapport week 50 (ma 7 t/m zo 13 december 2026)

Gemaakt op ma 14 december 2026 door de wekelijkse taak. Bronnen: Buffer (organisatie "My organization", cijfers bijgewerkt t/m 13 dec ±20:10) en Supabase `public.events` (project uqyeqahgclcprmnuzveq). Vergelijking met week 49 (30 nov t/m 6 dec). Tijden in Europe/Amsterdam.

## Kort

- **Social bereik is vrijwel nul.** 18 posts geplaatst, samen 6 weergaven/impressies en 1 reactie. De kanalen hebben nog (bijna) geen volgers, dus er valt nog niets te leren over onderwerp of haak.
- **De "klikken" uit social zijn vrijwel zeker bots.** 17 van de 18 bezoeken met `?src=linkedin` of `?src=threads` kwamen 0–90 seconden na het plaatsen binnen, steeds samen met een bezoek zonder bron in dezelfde seconde. Op de posts zelf staan 0 weergaven. Dit zijn linkvoorbeeld-crawlers en geen mensen.
- **Nieuwe app-gebruikers: 7 (week 49: 16, −56%).** Geen van hen kwam aantoonbaar via social. Slechts 1 is Nederlandstalig (web, bron `site`). De rest is Duits (4) of Engels (2).
- **Meetfout: klik naar de app (`cta`) wordt niet opgeslagen.** De edge-functie `supabase/functions/ideely/index.ts` (regel 314, de set `EVENTS`) kent `cta` niet en laat die events weg. Dat het wel werkt in de browser blijkt uit de aanmelding met `src:site` op 11 dec om 06:40. Daar hoort een klik bij, maar er staat geen `cta`-event.

## Kerncijfers

### Buffer (posts verzonden 7–13 dec)

| Kanaal | Posts | Weergaven / impressies | Bereik | Reacties | Reacties onder post | Shares |
|---|---|---|---|---|---|---|
| LinkedIn-pagina | 6 | 5 impressies | 2 | 1 | 0 | 0 |
| Instagram | 6 | 0 | 0 | 0 | 0 | 0 |
| Threads | 6 | 1 | – | 0 | 0 | 0 |
| **Totaal** | **18** | **6** | | **1** | **0** | **0** |

Buffer geeft geen linkklikken. Het totaaloverzicht van Buffer (`get_aggregated_post_metrics`) telt 14 posts, 1 weergave en 1 reactie, omdat het niet alle kanalen meetelt. De tabel hierboven telt de cijfers per post op.

Instagram meldt bij alle 6 posts 0 weergaven en 0 bereik. Dat is ongewoon laag, zelfs voor een nieuw account. Het kan aan te weinig volgers liggen of aan het ophalen van de cijfers. Even nakijken in de Instagram-app kan dat uitsluiten.

### Website ideely.nl (`plat='site'`, `ev='open'`)

Week 50 is de eerste week met websitemeting, dus er is geen vergelijking met week 49.

| | Paginabezoeken |
|---|---|
| Totaal | 96 |
| Waarvan 1 sessie op 8 dec, 09:22–12:51, die 41 pagina's opende (direct na het indienen van de sitemap; vrijwel zeker de Googlebot) | 41 |
| Waarvan binnen 90 s na een post, met bron (crawlers, zie boven) | 17 (LinkedIn 10, Threads 7) |
| Waarvan tegelijk met die crawlerbezoeken, zonder bron | 16 |
| Overig, mogelijk mensen | 21 (vooral de homepage; o.a. een cluster van 5 op 9 dec tussen 09:53 en 10:19; 1 LinkedIn-bezoek op 10 dec om 08:18, 34 min na de post) |

**Per bron** (ruw): geen bron 77, LinkedIn 11, Threads 7, Instagram 1 (`/boeken/` via de link in bio op 7 dec, 21:08, nog vóór de eerste Instagram-post).

**Per pagina** (ruw): `/` 20, `/boeken/` 10, Extreme Ownership 6, Atomic Habits 6, Never Split the Difference 5, Psychology of Money 4, Thinking Fast and Slow 4, Deep Work 3. Daarna volgen 40 boekpagina's met elk 1 bezoek (de Googlebot-sessie). Het bezoek aan de boekpagina's van de dagideeën komt bijna helemaal van de crawlers op het moment van plaatsen.

Let op: de bezoekers-id op de website wordt bij elke paginaweergave opnieuw gemaakt. Het aantal unieke id's is dus het aantal paginaweergaven en niet het aantal personen.

### Funnel per bron (website → klik naar app → aanmelding)

| Bron | Bezoek | Klik (`cta`) | Aanmelding (`onboarded`) |
|---|---|---|---|
| LinkedIn | 11 (10 crawlers, 1 mogelijk echt) | niet gemeten (zie meetfout) | 0 |
| Threads | 7 (crawlers) | niet gemeten | 0 |
| Instagram | 1 | niet gemeten | 0 |
| Site (zonder bron) | 77 | niet gemeten | 1 (web, 11 dec) |
| Geen bron (direct in de app / Play Store) | – | – | 6 (Android) |

### App (`plat` android / web)

| | Week 50 | Week 49 | Verschil |
|---|---|---|---|
| Nieuwe gebruikers (`onboarded`) | **7** (Android 6, web 1) | 16 (Android 10, web 6) | −56% |
| Taal nieuwe gebruikers | de 4, en 2, nl 1 | nl 10, en 4, de 2 | minder NL |
| Actieve gebruikers Android (`open`, uniek) | 52 (273 keer geopend) | 53 (118 keer) | gelijk; 2,3× vaker geopend |
| Actieve gebruikers web (`open`, uniek) | 8 | 16 | −50% |
| Boek geopend (`book_open`) | 46 keer, 7 gebruikers | 30 keer, 9 gebruikers | +53% keer, −2 gebruikers |
| Boek uitgelezen (`book_done`) | 23 keer, 4 gebruikers | 5 keer, 4 gebruikers | +18 |
| Paywall getoond | 11 keer, 4 gebruikers | 20 keer, 5 gebruikers | −9 |
| Aankoop (`buy`) | 0 | 0 | |

Eén Android-gebruiker is goed voor 17 van de 23 uitgelezen boeken en 21 van de 46 geopende boeken. Zonder die gebruiker is het lezen ongeveer gelijk aan week 49. 3 van de 7 nieuwe gebruikers meldden zich op 7 dec tussen 20:20 en 20:42 aan, alle drie Duitstalig.

## Top-3 posts

Bij deze aantallen zegt het verschil tussen 0 en 4 niets over de inhoud. De volgorde staat hier voor de volledigheid.

1. **LinkedIn, 8 dec, Extreme Ownership "Er zijn geen slechte teams"**: 4 impressies, bereik 1. De haak is een vraag ("Wat gebeurt er als je de leiders … omwisselt?"). Waarschijnlijk is hij vooral gezien omdat het de eerste dagen waren en Sjoerd zelf meekeek: de post ging om 08:08 handmatig de deur uit.
2. **LinkedIn, 7 dec, Atomic Habits "Wie wil jij zijn?"**: 1 impressie, 1 reactie (de enige van de week). Het was de eerste post op de pagina, om 21:15, kort nadat de pagina was gekoppeld.
3. **Threads, 8 dec, Atomic Habits "Nee dank je, ik probeer te stoppen…"**: 1 weergave. Herkenbare situatie als haak, in de vorm van een dialoog.

## Flop-3 posts

1. **Instagram, alle 6 posts (8–13 dec)**: 0 weergaven en 0 bereik, ondanks 6–7 hashtags per post. Een losse afbeelding op een account zonder volgers krijgt geen verspreiding. Hashtags helpen op Instagram nauwelijks nog om nieuw publiek te bereiken.
2. **LinkedIn, 10–13 dec (Deep Work, Housel, Voss, Kahneman)**: elk 0 impressies, ook al zijn het de langste en best uitgewerkte teksten. Een bedrijfspagina zonder volgers verspreidt niets. Na de eerste twee dagen (toen Sjoerd zelf keek) vielen de impressies naar nul.
3. **Threads, 10–13 dec**: elk 0 weergaven. Elke post eindigt met een link naar buiten. Threads laat zulke posts minder zien, en het account heeft nog geen volgers.

## Wat verder opvalt

- **Er is geen bewijs dat social iets oplevert.** Het lijkt alsof elke LinkedIn-post 2 bezoeken geeft, maar dat zijn crawlers. Hooguit 1 bezoek (10 dec, 08:18) kan een echte klik zijn. Telt het rapport `?src=`-bezoek in de eerste 2 minuten na plaatsing mee, dan overschat het de klikken.
- **Funnelstap 2 (klik naar de app) is blind** zolang `cta` niet in `EVENTS` staat in `supabase/functions/ideely/index.ts`. Oplossing: `"cta"` aan die set toevoegen en de functie opnieuw deployen. Volgens de opdracht van deze taak is de code niet aangepast.
- **De website-id verandert bij elke pagina.** Daardoor zijn bezoekers niet te volgen over meerdere pagina's. Een id in `sessionStorage` (net als de bron) zou bezoek en klik per sessie koppelen.
- **De groei komt niet uit Nederland of België.** 6 van de 7 nieuwe gebruikers zijn Duits- of Engelstalig, zonder bron. Ze komen waarschijnlijk via de Play Store.
- **De app wordt wel intensiever gebruikt.** Het aantal keer openen op Android verdubbelde bij een gelijk aantal gebruikers.
- **Buffer: 2 oude concepten** (Instagram Atomic Habits en Threads Extreme Ownership, beide van 8 dec). Hun tijdslot is verlopen en de inhoud is al op een andere manier geplaatst. Ze wachten niet op goedkeuring. Sjoerd kan ze weggooien. Deze taak verwijdert niets.
- **Vanaf 14 dec staat in de LinkedIn-posts weer de volledige `utm_source=linkedin`-link** in plaats van een lnkd.in-link. Dat is goed voor het meten.

## 3 aanpassingen voor week 51 (15–21 dec)

1. **Formaat Instagram: Reel in plaats van losse afbeelding.** Zet de 5 TikTok-dia's van die dag (`site/tiktok/<datum>/1–5.png`, al 1080×1920) met ffmpeg om naar een video van ~15 s (3 s per dia, H.264, `-preset veryfast`). Plaats die via Buffer als `instagram.type: reel` met `shouldShareToFeed: true`, om 12:15. Waarom: Reels worden ook aan niet-volgers getoond. Losse afbeeldingen haalden 6× op rij 0 bereik.
2. **Haak en formaat Threads: geen link in de eerste post, eindigen met een open vraag.** Maak een thread van 2 berichten (`metadata.threads.thread`). Bericht 1 bevat het idee plus een vraag aan de lezer ("Welk oordeel plak jij op je ergernis?"), zonder link. Bericht 2 bevat alleen de link met `utm_source=threads`. Tijdstip blijft 19:30. Waarom: 5 van de 6 linkposts kregen 0 weergaven.
3. **Tijdstip en verspreiding LinkedIn: Sjoerd deelt de post van 07:45 vóór 09:00 vanaf zijn eigen profiel**, met één eigen zin erbij. Dit kan de taak niet doen. Waarom: de bedrijfspagina kreeg alleen impressies op de twee dagen dat Sjoerd er zelf bij was (7 en 8 dec), en daarna 0. Mensen zien posts van een persoon veel eerder dan van een pagina zonder volgers.

Volgende week vergelijken: Instagram-bereik van Reels tegenover 0 bij afbeeldingen, en Threads-weergaven zonder link tegenover 0,2 per post nu.
