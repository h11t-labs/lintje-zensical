# Changelog

De wijzigingen per versie, in de vorm van [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).
De versies volgen [Semantic Versioning](https://semver.org/lang/nl/).

## [Unreleased]

### Toegevoegd

- `primary_color` en `accent_color` onder `[project.extra.lintje]` zetten een eigen primaire kleur en
  accentkleur, bovenop het thema.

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

[0.2.1]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.2.1
[0.2.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.2.0
[0.1.0]: https://github.com/h11t-labs/lintje-zensical/releases/tag/v0.1.0
