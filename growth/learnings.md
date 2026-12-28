# Wat werkt (wordt wekelijks bijgewerkt)

De dagelijkse taak volgt dit bestand. Alles hieronder is gebaseerd op cijfers en voorzien van een datum. Volledige cijfers staan in `growth/rapport-<jaar>-w<week>.md`.

## Vastgesteld (op basis van cijfers)

- 2026-12-14 (week 50): het organische bereik is vrijwel nul. 18 posts haalden samen 6 weergaven/impressies, 1 reactie en 0 shares (LinkedIn 5 impressies, Threads 1, Instagram 0). Effecten van onderwerp, haak of tijdstip zijn nog niet te meten. Eerst moet er verspreiding komen.
- 2026-12-14: Instagram met losse afbeelding plus 6–7 hashtags had 6 van de 6 keer 0 bereik. Werkt niet.
- 2026-12-14: Threads-posts met een link in de post hadden 5 van de 6 keer 0 weergaven. Werkt niet.
- 2026-12-14: de LinkedIn-bedrijfspagina kreeg alleen impressies op de 2 dagen dat Sjoerd zelf actief was (7 en 8 dec). Van 10 t/m 13 dec 4 keer 0, ook bij lange, goed uitgewerkte teksten.
- 2026-12-14: website-bezoek met `?src=` binnen 90 s na plaatsing, samen met een bezoek zonder bron in dezelfde seconde, komt van linkvoorbeeld-crawlers (17 van 18 in week 50). Tel zulke bezoeken niet als klik. De sessie van 41 pagina's op 8 dec (09:22–12:51) is de Googlebot.
- 2026-12-14: 0 van de 7 nieuwe app-gebruikers in week 50 kwam via social (`src:linkedin/threads/instagram`). 6 van de 7 waren Duits- of Engelstalig, zonder bron.
- 2026-12-14: meetfout. `cta` (klik naar de app) staat niet in `EVENTS` in `supabase/functions/ideely/index.ts` en wordt daardoor niet opgeslagen. Funnelstap 2 is niet meetbaar tot dit is opgelost.
- 2026-12-21 (week 51): Instagram als Reel werkt beter dan een losse afbeelding. Afbeeldingen: 8 van 8 keer 0 bereik (week 50–51). Reels: 4 van 5 keer meer dan 0, samen 94 weergaven (16 dec 84, daarna 0/5/3/2). Blijf Reels maken.
- 2026-12-21: de Reels houden kijkers niet vast: gemiddelde kijktijd 0,98–1,26 s bij de Reels met de meeste weergaven (video 15 s).
- 2026-12-21: Threads als thread van 2 berichten zonder link in bericht 1 werkt: 6,2 weergaven per post (16–20 dec) tegenover 0,2–0,5 met link in de post (week 50 en 14–15 dec). Blijf dit doen.
- 2026-12-21: de open slotvraag op Threads gaf 0 antwoorden op 5 threads. De "comment" die Buffer per thread telt, is het eigen tweede bericht. Tel die niet mee.
- 2026-12-21: Threads-berichten die openen met een concrete persoon of scène (17 dec liedje tikken: 10, 19 dec Hemingway: 11) deden het beter dan berichten met een algemene bewering (18 dec: 2, 20 dec: 0). Aanwijzing op 5 posts, nog geen bewijs.
- 2026-12-21: LinkedIn kreeg op alle 7 posts impressies (gemiddeld 3,9, week 50: 0,8). Alleen de post die gedeeld werd (18 dec) kwam boven de 3 (13 impressies).
- 2026-12-21: 153 weergaven gaven hooguit 1 echte klik naar de website (Threads, 16 dec, 38 min na de post). Instagram 0 bezoeken. 0 van de 10 nieuwe app-gebruikers kwam via social.
- 2026-12-21: de meetfout met `cta` is opgelost. Het eerste klik-event is opgeslagen op 17 dec.

- 2026-12-28 (week 52): LinkedIn met afbeelding werkt niet. 5 van de 5 posts met de afbeelding van de dag haalden 1–2 impressies en bereik 1 (gemiddeld 1,4; week 51 zonder afbeelding: 3,9). Stop met de losse afbeelding op LinkedIn.
- 2026-12-28: LinkedIn-bereik komt alleen van shares. In week 51–52 kwamen 2 van de 14 posts boven de 3 impressies (18 dec: 13, 22 dec: 19), en beide waren gedeeld. Alle andere 12: 1–3.
- 2026-12-28: de Reel van 10 s (5 dia's van 2 s, haak op dia 1) gaf 4,0 weergaven per post (23–27 dec), tegenover 2,0 voor de Reel van 15 s op 21–22 dec en 2,5 in week 51 (zonder de uitschieter). Kleine verbetering: houd 10 s aan. De kijktijd blijft laag: 0,7–2,0 s bij 4 van de 5 Reels.
- 2026-12-28: muziek bij Reels lukt niet via Buffer. `search_instagram_audio` vereist dat Instagram via Facebook Login aan Buffer is gekoppeld. Probeer het niet elke dag opnieuw; plaats zonder audio.
- 2026-12-28: een scène of persoon als opening op Threads is op zich niet genoeg: 7, 7, 2, 6, 2 weergaven (23–27 dec, gemiddeld 4,8; week 51: 6,2). De 3 threads die openden met een situatie in de jij-vorm die de lezer zelf kent (Mom Test, Carnegie, "2 a.m.") haalden 6–7. Een historische persoon (Frankl, 25 dec) en een werkscène op zondag (brainstorm, 27 dec) haalden 2. Aanwijzing op 7 posts.
- 2026-12-28: een concrete opdracht aan het eind van de thread gaf 0 antwoorden op 5 threads (net als de open vraag in week 51: 0 op 5). Slotzinnen leveren op Threads geen reacties op.
- 2026-12-28: Nederlands tegenover Engels (eerste week, 2 EN-posts per kanaal): geen meetbaar verschil. Per post LinkedIn NL 1,5 (zonder de gedeelde post) en EN 1,5, Instagram NL 3,2 en EN 4,0, Threads NL 3,8 en EN 6,5. Houd de mix aan.
- 2026-12-28: crawlers van de Engelse links openen de webapp (`plat='web'`, `ev='open'`, taal `en`) om 07:46 (LinkedIn) en 19:32 (Threads): 12 keer in week 52. Tel die niet als gebruiker. Instagram-crawler: 2 bezoeken met `?src=instagram` op het postmoment en precies 5 min later.
- 2026-12-28: social gaf 2 weken op rij 0 aantoonbare kliks naar de website en 0 nieuwe app-gebruikers.
- 2026-12-28: losse bezoeken aan boekpagina's zonder bron, van boeken die niet in de posts zaten, stegen van 1 (week 51) naar ±11 (week 52). Mogelijk zoekverkeer; de enige groeiende bron van echte bezoekers.
- 2026-12-28: de app-cijfers van week 50–51 waren grotendeels één groep: van de 47 Android-gebruikers die op 3–5 dec begonnen, waren er na 18 dec nog 2 actief. Actieve Android-gebruikers per week: 52 (week 51) → 3 (week 52). Vergelijk app-cijfers vanaf week 52 niet meer met week 50–51.

## Proef week 53 (posts van 30 dec t/m 5 jan): zo doet de dagelijkse taak het

Alles uit week 52 blijft (Instagram als Reel van 10 s, 5 dia's van 2 s, om 12:15 zonder audio; Threads als thread van 2 zonder link in bericht 1 om 19:30, bericht 2 alleen de link; LinkedIn 07:45 met volledige utm-link; de NL/EN-mix uit het playbook), met deze wijzigingen:

1. **LinkedIn: geen losse afbeelding meer. Op Nederlandse LinkedIn-dagen een carrousel (PDF), op Engelse dagen alleen tekst.** Zet de 5 dia's van het TikTok-pakket van die dag (`site/tiktok/<datum>/1.png`…`5.png`) samen in één PDF, bijvoorbeeld met Pillow: `python3 -c "from PIL import Image; ims=[Image.open(f'site/tiktok/<datum>/{i}.png').convert('RGB') for i in range(1,6)]; ims[0].save('site/deel/<datum>-carrousel.pdf', save_all=True, append_images=ims[1:])"`. Commit en push hem mee vóór de deploy. Upload hem daarna met `upload_asset` (url `https://ideely.nl/deel/<datum>-carrousel.pdf`) en voeg hem toe als `{ document: { id, title } }` met als titel de haak. Lukt het uploaden niet, plaats dan alleen tekst en meld het. Zet in posted.json `"linkedin_formaat": "carrousel"` of `"tekst"`.
2. **Haak op alle kanalen: een situatie in de jij-vorm die de lezer vandaag zelf kan meemaken**, in 2–3 korte zinnen. Bijvoorbeeld "Je hebt de betere argumenten. Je wint de discussie. En toch…" of "You show your mom your startup idea. She loves it." Niet openen met een historische persoon of een algemene bewering. Laat de situatie passen bij de dag waarop de post verschijnt (geen werkoverleg of maandagochtend op zaterdag of zondag). Dit geldt voor Threads bericht 1, dia 1 van de Reel (en dus de `--hook` van het TikTok-pakket) en de eerste zin op LinkedIn. Laat de slotopdracht op Threads weg; eindig met de kern van het idee.
3. **Onderwerp: boeken over gesprekken, feedback en omgaan met anderen.** Kies deze week bij voorkeur zulke boeken (bijvoorbeeld Crucial Conversations, Difficult Conversations, Nonviolent Communication, Never Split the Difference, Getting to Yes), als ze een openbare boekpagina hebben en niet in de afgelopen 30 dagen zijn gebruikt. De regels over afwisselen en 30 dagen blijven gelden.

Na week 53 vergelijken: LinkedIn-impressies per post (carrousel NL tegenover tekst EN; week 52 met afbeelding: 1,4), Threads-weergaven per post (4,8), Instagram-weergaven en kijktijd per Reel (4,0 en 0,7–2 s), communicatie-onderwerpen tegenover andere onderwerpen, en losse bezoeken aan boekpagina's zonder bron (±11).

## Nog niet getoetst (startaannames)

- Praktische ideeën over gewoontes, productiviteit en leiderschap; korte haak; één concrete toepassing. Er zijn te weinig weergaven om dit te bevestigen of te verwerpen.
