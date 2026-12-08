---
description: Een Zensical-site in de Rijkshuisstijl, met de bouwstenen van Lintje.
hero:
  action: Aan de slag
  href: aan-de-slag/
---

# Lintje voor Zensical

Met het thema `lintje` ziet een [Zensical](https://zensical.org/)-site eruit als een site in de
Rijkshuisstijl. Het kader, het menu en de opmaak van de tekst komen uit
[Lintje](https://github.com/h11t-labs/lintje), het design system van de Rijkshuisstijl. Ze volgen
het thema, de huisstijl en de modus die je kiest.

[Hoe het werkt](achtergrond/hoe-het-werkt.md){ .md-button }

## Wat je krijgt

- De logobalk met het embleem van je organisatie, en een menubalk met de secties van je site.
  Een sectie opent haar pagina's als submenu.
- "Op deze pagina" naast de tekst, met de koppen van de pagina.
- Een kopband met het kruimelpad, een potlood in de menubalk om de pagina te bewerken, en de
  datum van de laatste wijziging onder de tekst.
- Zoeken over de hele site, en een voet met je eigen links.

!!! note "Licht en donker"

    Onder Weergave in de balk kies je licht, donker of de instelling van je systeem. De keuze
    blijft bewaard in je browser.

## Zo ziet een instelling eruit

```toml title="zensical.toml"
[project.theme]
name = "lintje"

[project.extra.lintje]
theme = "rijksoverheid"
style_version = "new"
```

> Het thema kiest de kleuren en het embleem; de rest volgt uit de tokens van Lintje.

Druk op <kbd>/</kbd> om te zoeken.
