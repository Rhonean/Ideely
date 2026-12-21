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

## Proef week 52 (22–28 dec): zo doet de dagelijkse taak het

Alles uit week 51 blijft (Instagram als Reel om 12:15, Threads als thread van 2 zonder link in bericht 1 om 19:30, LinkedIn 07:45 met volledige utm-link, de NL/EN-mix uit het playbook), met deze wijzigingen:

1. **Instagram-Reel korter, haak eerst, met muziek.** 2 s per dia (5 dia's, 10 s; 1080×1920, H.264, `-preset veryfast`, `-pix_fmt yuv420p`). Dia 1 is de haak zelf: een korte vraag of tegenstelling in grote letters. Zoek met `search_instagram_audio` een rustig instrumentaal geluid en geef het resultaat onveranderd mee als `metadata.instagram.audio`. Lukt de audio niet, plaats dan zonder en meld het. Maximaal 5 hashtags.
2. **Threads: open bericht 1 met een concrete persoon of scène** ("Hemingway stopte…", "Je tikt een liedje op tafel…"), niet met een algemene bewering. Eindig met één concrete opdracht voor de lezer ("Probeer het morgen bij…") in plaats van een open vraag. Bericht 2 bevat alleen de link.
3. **LinkedIn met afbeelding.** Voeg de afbeelding van de dag (`https://ideely.nl/deel/<datum>.png`, bij Engelse posts de Engelse versie) als asset toe aan de LinkedIn-post. Tekst, link onderaan en 07:45 blijven gelijk.

Na week 52 vergelijken: Instagram-weergaven en gemiddelde kijktijd per Reel (week 51: 2,5 weergaven en ±1 s zonder de eerste), Threads-weergaven per post (6,2), LinkedIn-impressies per post (3,9), en NL tegenover EN per kanaal.

## Nog niet getoetst (startaannames)

- Praktische ideeën over gewoontes, productiviteit en leiderschap; korte haak; één concrete toepassing. Er zijn te weinig weergaven om dit te bevestigen of te verwerpen.
