---
description: Wat het ingebouwde thema van Zensical wel kan en dit thema niet.
---

# Wat het niet doet

- **Direct wisselen van pagina.** Elke pagina laadt opnieuw.
- **Een link per coderegel.** Regelnummers staan er, maar zijn geen links: een blok is één stap
  met Tab, niet één per regel.
- **Vorige en volgende.** Er staan geen links naar de vorige en de volgende pagina onder de tekst.
- **Diagrammen en formules.** Mermaid en wiskunde tekent het thema niet zelf; je laadt het script
  ervoor met `extra_javascript`, zie [Instellen](../aan-de-slag/instellen.md#eigen-stijl-en-scripts).
- **Een eigen link in de menubalk.** Daar staan alleen het menu, zoeken en weergave.
- **Een andere taal dan Nederlands.** De vaste teksten van het thema, zoals "Op deze pagina" en
  "Zoeken", zijn Nederlands, ook als `language` iets anders zegt.
- **Blog, tags en versies.** De plug-ins schrijven hun pagina's, maar het thema heeft er geen
  eigen opmaak, lijst of keuzemenu voor.
- **Reacties, statistieken en een cookiemelding.** Het thema laadt niets van buiten de site.
- **Aantekeningen in code en gekoppelde tabbladen.** `content.code.annotate` en
  `content.tabs.link` uit het ingebouwde thema doen hier niets; `features` wordt niet gelezen.
- **Een melding naast de tekst.** `inline` en `inline end` staan als gewone melding in de kolom.
