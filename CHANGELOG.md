# Changelog

De wijzigingen per versie, in de vorm van [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).
De versies volgen [Semantic Versioning](https://semver.org/lang/nl/).

## [0.7.2] - 2026-12-31

### Gewijzigd

- Het thema gebruikt Lintje 0.30.3 (was 0.30.2). Aan een site verandert niets zichtbaars.

## [0.7.1] - 2026-12-30

### Gewijzigd

- Het thema gebruikt Lintje 0.30.2 (was 0.30.0), met herstelde fouten in de elementen die je in de
  Markdown schrijft, zoals grafieken, tabbladen en tabellen. Aan de rest van een site verandert niets
  zichtbaars.

## [0.7.0] - 2026-12-26

### Gewijzigd

- Het thema gebruikt Lintje 0.30.0 (was 0.29.0). Aan een site verandert niets zichtbaars.

## [0.6.0] - 2026-12-21

### Gewijzigd

- Het thema gebruikt Lintje 0.29.0 (was 0.26.0). Een lange rij tabbladen die niet op één
  regel past, gaat vanaf 768 px naar een menu "Meer" in plaats van naar een tweede regel; op een
  telefoon veeg je haar nog steeds opzij. Kies je een ander tabblad, dan glijdt de lijn ernaartoe.

### Opgelost

- Op een telefoon blijft het gekozen tabblad in beeld als het lettertype later binnenkomt.

## [0.5.0] - 2026-12-14

### Gewijzigd

- Het thema gebruikt Lintje 0.26.0 (was 0.19.0). Op een telefoon staat de inhoud op dezelfde marge
  als de kop, 20 px, en het kopieericoon van een codeblok heeft de kleur van een knop.
- Een rij kerncijfers in de tekst kiest haar kolommen naar haar eigen breedte: in een smalle kolom
  staan er twee naast elkaar in plaats van drie.
- **Brekend** voor wie deze elementen in de Markdown schrijft: `lintje-grid` heeft geen
  `variant="kpi-row"` meer, gebruik `lintje-kpi-row`; `lintje-toggle` stuurt geen waarde meer naar
  een formulier, gebruik `lintje-checkbox`.

## [0.4.0] - 2026-12-08

### Toegevoegd

- `hide` in de front matter van een pagina laat "Op deze pagina" (`toc`) weg, of met
  `layout = "side"` de pagina's van de sectie (`navigation`).
- Het thema meldt in de console van de browser een eigen `primary_color` die als link te licht
  is op de pagina.

### Gewijzigd

- Met het menu boven de pagina opent een sectie in de menubalk haar pagina's als submenu. Ze
  staan niet meer als lijst links naast de tekst, en op een telefoon niet meer als knop erboven:
  daar staan ze in het menu. Een sectie met één pagina blijft een gewone link, en met
  `layout = "side"` verandert er niets.
- Een codeblok of tabel is alleen nog een stap met Tab, en een gebied voor een schermlezer, als
  hij opzij scrolt.

## [0.3.0] - 2026-12-08

### Toegevoegd

- `primary_color` en `accent_color` onder `[project.extra.lintje]` zetten een eigen primaire kleur en
  accentkleur, bovenop het thema.
- `extra_css` en `extra_javascript` van Zensical laden de eigen stijl en scripts van een site. Zo
  laad je ook Mermaid of een script voor formules, die het thema niet zelf tekent.
- `site_author` staat als auteur in de `<head>`, en elke pagina noemt haar vaste adres
  (`canonical`) en Zensical als maker.
- Zoeken vindt de pagina's waarin elk woord van de vraag staat, met of zonder accenten:
  "kopieren" vindt ook "kopiëren".
- Een uitklapper (`???`) toont met een pijl dat hij open kan.

### Gewijzigd

- Een pagina draagt van het menu alleen nog wat het kader tekent, niet meer de front matter van
  elke andere pagina: de pagina's van de voorbeeldsite zijn ruim de helft kleiner.
- De regelnummers naast een codeblok zijn geen links meer: een blok is één stap met Tab.
- Het voorbeeld van een eigen primaire kleur is donkergroen (`#275937`); het vorige voorbeeld
  haalde als link 4,3:1 op de achtergrond van de pagina.

### Opgelost

- Een aanhalingsteken, `&` of `<` in `site_name`, `site_description` of de `description` van een
  pagina breekt de pagina niet meer, en een titel met `&` staat niet meer als `&amp;` in de
  kop, het menu en het kruimelpad.
- Een pagina met meer dan één h1 verliest de eerste niet meer.
- Een sectie in het kruimelpad is geen link meer naar de pagina waarop je al bent.
- Een lang woord of adres breekt af in plaats van de pagina te verbreden.
- Een codeblok met regelnummers is één blok, met de bestandsnaam erboven en de markering over
  de hele regel.
- Het anker van elke coderegel is geen lege stap met Tab meer.
- Een taakvakje in een takenlijst heeft een naam: de tekst van zijn taak.
- Elk codeblok en elke tabel heeft voor een schermlezer een eigen naam.
- Een link naar een tabblad (`#__tabbed_1_2`) opent dat tabblad weer.
- Zonder script werken ook het zevende tot en met het twaalfde tabblad van een reeks.
- Zoeken blijft niet laden als de index ontbreekt: het zoekt dan in de namen van de pagina's.
- Een site zonder `index.md` begint bij haar eerste pagina, ook vanaf "niet gevonden".
- HTML in `copyright` staat niet meer als tekst met haakjes in de voet.
- "Op deze pagina" wordt niet meer bij elke scrollbeweging opnieuw getekend.
- De genummerde lijst op de pagina over Markdown is weer genummerd.

## [0.2.1] - 2026-12-03

### Opgelost

- "Bewerk deze pagina" staat op een breed scherm niet meer twee keer: alleen het potlood in de
  menubalk. De link onder de tekst staat er alleen nog op een smal scherm, waar het potlood
  wegvalt.

## [0.2.0] - 2026-12-02

### Toegevoegd

- De startpagina opent met de hero van Lintje; `hero` in haar front matter geeft hem een link
  verder.
- `favicon` onder `[project.theme]` zet een eigen favicon.

### Gewijzigd

- "Bewerk deze pagina" is een potlood in de menubalk, een link in de vorm van zoeken ernaast, en
  "Laatst gewijzigd op …" staat met de bewerklink onder de tekst: de kop houdt alleen het kruimelpad, de titel en de beschrijving.
- Het lint van de Rijksoverheid is alleen nog het favicon van het thema `rijksoverheid`; de andere
  thema's tonen zonder eigen `favicon` geen favicon.
- De pagina "niet gevonden" staat in het kader van de site, met het menu, zoeken en de voet.
- Bij laden of herladen toont de pagina geen kale lijst van links meer voor het kader er is: de
  bestanden van Lintje laden tegelijk, en de pagina wacht even op het kader.
- Het thema gebruikt Lintje 0.19.0.

### Opgelost

- Een tabel die breder is dan de kolom, scrolt in haar eigen vlak, met een Tab-stop "Tabel". De
  pagina blijft zo breed als het scherm; op een telefoon schoof ze eerst zijwaarts. Een codeblok
  met regelnummers scrolt zo ook, als één Tab-stop "Codeblok".
- Een citaat en een codeblok krijgen de ruimte tussen blokken; ze stonden tegen het blok erboven
  aan.

## [0.1.0] - 2026-12-01

### Toegevoegd

- Het Zensical-thema `lintje`: het kader, het menu, de kopband, de voet en zoeken uit de elementen
  van Lintje 0.18.0, en de tekst in de opmaak van `prose.css`.
- Het menu boven of naast de pagina, de pagina's van een sectie naast de tekst tot drie niveaus
  diep, en Op deze pagina dat het lezen volgt.
- Het thema van Lintje kiest de kleuren en het embleem; `organisation`, `byline` en `emblem`
  kiezen iets anders.
- De datum van de laatste wijziging, een link om te bewerken en een beschrijving per pagina onder
  de titel.
- Zoeken over de zoekindex van Zensical, met een fragment uit de tekst bij elk resultaat.
- Tabbladen en kopiëren bij code, meldingen, voetnoten en takenlijsten in de opmaak van Lintje.
- Een menu als gewone links en tabbladen in alleen CSS voor het script er is.
- De pagina "niet gevonden" werkt ook voor een site in een submap, zoals op GitHub Pages.

[0.7.1]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.7.1
[0.7.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.7.0
[0.6.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.6.0
[0.5.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.5.0
[0.4.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.4.0
[0.3.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.3.0
[0.2.1]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.2.1
[0.2.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.2.0
[0.1.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.1.0
