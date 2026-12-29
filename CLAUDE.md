# asteria.prulwerk.nl

Statische GitHub Pages-site voor Asteria. Twee pagina's in de root:
`index.html` is de hoofdpagina, `handleiding.html` is de installatiehandleiding
(overgenomen uit `INSTALL.md` in de Claudiclaude-repo, zodat een bezoeker niet
naar GitHub moet om te installeren). Verandert INSTALL.md daar, dan volgt
`handleiding.html` in dezelfde week; de enige bewuste afwijking staat als
comment boven stap 1. `fonts/` bevat de zelfgehoste
Plus Jakarta Sans (de stijl van prulwerk.nl, een lichte modus), `grogg.webp`
komt uit de repo van prulwerk.nl, `og.png` is het Open Graph-beeld (gerenderd met
`tools/make-og.mjs`), `robots.txt`
en `sitemap.xml` staan in de root omdat dit het enige pad is dat GitHub Pages
voor dit domein serveert.

De broncode van de extensie staat in een andere repo:
[SirSquirell/Claudiclaude](https://github.com/SirSquirell/Claudiclaude).
Wat hier nog moet gebeuren staat in `docs/BACKLOG.md`.

## Versienummer in de footer

De footer toont twee versies, `extensie <b id="ver">` en `pagina
<b id="sitever">`, plus `softwareVersion` in de JSON-LD. Die komen uit
`manifest.json` in de Claudiclaude-repo, niet uit deze repo.

`tools/inject-version.mjs --manifest <pad naar manifest.json>` zet ze goed
en werkt ook `sitemap.xml`s `<lastmod>` bij. `.github/workflows/pages.yml`
doet dit automatisch bij elke push naar `main`, door van Claudiclaude alleen
`manifest.json` binnen te halen (sparse checkout). Wat de workflow publiceert
is een allowlist in de stap "Site samenstellen": wat daar niet staat gaat niet
mee, dus een nieuw bestand voor de site moet ook in `pages.yml`.

**Eenmalige handmatige stap:** ga naar Settings > Pages > Build and
deployment > Source en zet die op **GitHub Actions**. Pages publiceert nu
nog rechtstreeks vanaf de branch; zolang die instelling niet is omgezet
bouwt de workflow wel, maar publiceert Pages de ongebouwde inhoud.

Draait er om wat voor reden ook geen workflow: draai het script met de hand
voordat je een versiebump publiceert. Een vergeten handmatige stap is nog
altijd beter dan een cijfer dat niemand kan controleren.

## Demoknop

De pagina detecteert de Asteria-extensie via een content script op
`https://asteria.prulwerk.nl/*` (zie US-97 in `docs/BACKLOG.md` van
Claudiclaude, waar de kant van de extensie beschreven staat).
Verander de eventnamen (`asteria:ready`, `asteria:open-demo`,
`asteria:demo-open`) niet zonder ze op beide plekken aan te passen.

## Harde randvoorwaarden

- Eén bestand voor de pagina zelf: geen framework, geen bundler.
- Geen extern script en geen externe fetch vanaf de pagina, behalve wat al
  zelfgehost is.
- Nul em-dashes in zichtbare tekst.
- Geen horizontale overflow tussen 320 en 1600px. `body` heeft geen
  `overflow-x:hidden`; `node tools/check-overflow.mjs` meet het in een
  headless Chromium (en eist een lege console, dus ook geen CSP-overtreding).
  Draai dat na elke wijziging aan opmaak of aan de CSP-meta.
- Het app-palet (`--a-*` custom properties) volgt de tokens van de app
  (`src/ui/styles.css` in Claudiclaude): verandert de app, dan dit blok mee.
- Een lichte modus, geen donkere modus. Tekst niet kleiner dan 13px, geen
  gespatieerde hoofdletters.
- Elk bedrag op de pagina komt uit de demomodus (`npm run demo` in
  Claudiclaude). Niet verzinnen, ook niet voor illustratiedoeleinden.
