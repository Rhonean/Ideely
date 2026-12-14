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

## Proef week 51 (15–21 dec): zo doet de dagelijkse taak het

1. **Instagram als Reel.** Maak van de 5 TikTok-dia's van die dag (`site/tiktok/<datum>/1–5.png`) met ffmpeg een video van ~15 s (3 s per dia, 1080×1920, H.264, `-preset veryfast`, `-pix_fmt yuv420p`). Upload die met `upload_asset` en plaats hem om 12:15 als `instagram.type: reel` met `shouldShareToFeed: true`. Caption zoals nu (40–80 woorden, "Link in bio"), maar met maximaal 5 hashtags. Lukt de video niet, gebruik dan de losse afbeelding zoals voorheen en meld dat.
2. **Threads als thread van 2 berichten, zonder link in het eerste.** Bericht 1 (max. 280 tekens) bevat het idee en eindigt met een open vraag aan de lezer. Bericht 2 bevat alleen de link `https://ideely.nl/boek/<slug>/?utm_source=threads&utm_campaign=dagidee`. Zet in Buffer zowel `text` (= bericht 1) als `metadata.threads.thread` (beide berichten). Tijdstip blijft 19:30.
3. **LinkedIn ongewijzigd (07:45, volledige utm-link).** Gevraagd aan Sjoerd: de post vóór 09:00 delen vanaf zijn eigen profiel. Dit doet de taak zelf niet.

Na week 51 vergelijken: Instagram-bereik van Reels (week 50: 0 per post) en Threads-weergaven zonder link (week 50: 0,2 per post).

## Nog niet getoetst (startaannames)

- Praktische ideeën over gewoontes, productiviteit en leiderschap; korte haak; één concrete toepassing. Er zijn te weinig weergaven om dit te bevestigen of te verwerpen.
