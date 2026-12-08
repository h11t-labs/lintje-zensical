---
description: Welk element welk deel van de site tekent, en wat er gebeurt voor het script er is.
---

# Hoe het werkt

Het thema laadt niets van het ingebouwde thema van Zensical. Lintje tekent het kader, Zensical
levert de pagina's en de inhoud.

| Deel van de site | Lintje-element |
| --- | --- |
| Menubalk, zoeken en weergave | `lintje-shell` |
| Titel, kruimelpad en de regel eronder | `lintje-page-header`, `lintje-breadcrumbs` |
| De pagina's van een sectie | Het submenu van `lintje-shell`; met `layout = "side"` `lintje-sub-nav` |
| Op deze pagina | `lintje-sub-nav` met `expanded` |
| Voet | `lintje-footer` |
| Zoeken | `lintje-app-search` |

## De tekst

De Markdown wordt gewone HTML in de pagina, opgemaakt door `prose.css` van Lintje: dezelfde regels
als die van `lintje-prose`. Zo werken ankers, zoeken en de inhoudsopgave zonder omweg.

## Het script

Een klein script leest wat Zensical over de pagina weet (het menu, de koppen, de datum) en geeft
dat als data aan de elementen. De elementen zelf halen niets op.

Het script laadt alleen de elementen van het kader, elk als eigen bestand. Een Lintje-element in de
tekst van een pagina laadt pas op een pagina die het heeft. Zo gaat er een kwart van de hele
bundel over de lijn.

## Voor het script er is

Tot het script het kader heeft getekend, en zonder script, is de pagina toch bruikbaar: de titel
staat erboven, het menu staat er als gewone lijst met links, en tabbladen werken met alleen CSS.
Zodra het script klaar is, nemen de elementen van Lintje het over.
