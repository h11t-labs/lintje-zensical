# Lintje voor Zensical

Een thema voor [Zensical](https://zensical.org/) waarmee je documentatie eruitziet als een site
van de Rijksoverheid. Je schrijft je pagina's in gewone Markdown; het thema zet ze in de
Rijkshuisstijl, met de bouwstenen van [Lintje](https://github.com/h11t-labs/lintje).

![Een pagina met code, in het licht: de logobalk, het menu, de kopband met kruimelpad en titel, en Op deze pagina rechts naast de tekst](.github/assets/licht.png)

## Wat je krijgt

- **Het kader van de Rijkshuisstijl.** Logobalk met het embleem van je organisatie, een menubalk
  met de secties van je site, een kopband met kruimelpad en titel, en een voet met je eigen links.
- **Navigatie die meegroeit.** Een sectie in de menubalk opent haar pagina's als submenu. "Op
  deze pagina" toont de koppen en volgt waar je leest.
- **Zoeken over de hele site.** Druk op <kbd>/</kbd>; elk resultaat toont een stukje tekst met
  je zoekterm.
- **Licht en donker.** De lezer kiest zelf, of volgt de instelling van het systeem.
- **Op elk scherm.** Onder 768 px worden het menu en de navigatie knoppen die openklappen.
- **Opmaak voor documentatie.** Codeblokken met een kopieerknop, tabbladen, meldingen,
  tabellen, voetnoten en takenlijsten. Elementen van Lintje, zoals kerncijfers en grafieken, kun
  je in een pagina zetten.
- **Bewerken en datum.** Een potlood in de menubalk opent de pagina om te bewerken. Onder de tekst
  staat wanneer ze het laatst veranderde.
- **Een hero op de startpagina.** De startpagina opent met een brede band met titel, inleiding en
  een link verder.

<table>
  <tr>
    <td width="68%"><img alt="Een pagina met kerncijfers en een melding, in het donker" src=".github/assets/donker.png"></td>
    <td width="32%"><img alt="Dezelfde site op een telefoon: het menu achter een knop, Op deze pagina als knop die openklapt" src=".github/assets/mobiel.png"></td>
  </tr>
</table>

![Zoeken: elk resultaat met een fragment uit de tekst, de zoekterm vet](.github/assets/zoeken.png)

## Snel beginnen

Je hebt [uv](https://docs.astral.sh/uv/) nodig. In een lege map:

```bash
uv init --bare
uv add zensical lintje-zensical
mkdir docs
```

Zet in `zensical.toml`:

```toml
[project]
site_name = "Mijn documentatie"

[project.theme]
name = "lintje"
language = "nl"

[project.extra.lintje]
theme = "rijksoverheid"
style_version = "new"
```

Zet in `docs/index.md`:

```markdown
# Welkom

Dit is de eerste pagina van mijn site.
```

Start de site:

```bash
uv run zensical serve
```

Open <http://localhost:8000>. Met `uv run zensical build` staat de site klaar in `site/`, om
ergens neer te zetten.

Gebruik je pip in plaats van uv? Dan installeer je met `pip install zensical lintje-zensical` en
start je met `zensical serve`.

## Instellen

Alle instellingen van het thema staan onder `[project.extra.lintje]`, en elke instelling is
optioneel.

```toml
[project.extra.lintje]
theme = "marine"
style_version = "new"
layout = "top"
footer_links = [
  { label = "Toegankelijkheid", href = "https://example.org/toegankelijkheid" },
  { label = "Privacy", href = "https://example.org/privacy" },
]
```

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `theme` | `rijksoverheid` | De kleuren, het embleem en de naam van de organisatie: `rijksoverheid`, `marechaussee`, `landmacht`, `marine`, `luchtmacht` of `defensie` |
| `style_version` | `classic` | De huisstijl: `classic` of de nieuwe, `new` |
| `layout` | `top` | Het menu boven de pagina (`top`) of ernaast (`side`) |
| `footer_links` | geen | De links onderaan elke pagina |
| `organisation` | die van het thema | Een andere naam naast het embleem, zoals die van een ministerie |
| `byline` | geen | Een tweede regel onder die naam |
| `emblem` | dat van het thema | Een ander embleem, als bestandsnaam uit de iconen van Lintje |
| `primary_color` | die van het thema | Een eigen primaire kleur, zoals `"#275937"`: het menu, de knoppen, de links. Kies er een die minstens 4,5:1 haalt op de achtergrond van de pagina |
| `accent_color` | die van het thema | Een eigen accentkleur, zoals `"#ffb612"` |

> [!IMPORTANT]
> Het beeldmerk en de huisstijl van de Rijksoverheid zijn voor organisaties van de
> Rijksoverheid. Het thema is daarom alleen voor hun sites.

### Wat Zensical al weet

Een paar gewone instellingen van Zensical komen ook in beeld:

| Instelling | Waar je het ziet |
| --- | --- |
| `site_url` | Het adres van de site; staat ze in een submap, zoals op GitHub Pages, dan vindt de pagina "niet gevonden" haar bestanden daar |
| `site_description` | Bovenin de voet |
| `site_author` | De auteur in de `<head>` van elke pagina |
| `repo_url` | Een link naar de broncode in de voet |
| `edit_uri` | Een potlood "Bewerk deze pagina" in de menubalk, en de link onder de tekst. Bij GitHub zet Zensical `edit/master/docs` als je niets opgeeft, dus noem je branch: `edit_uri = "edit/main/docs/"` |
| `copyright` | Rechtsonder in de voet, als tekst |
| `extra_css`, `extra_javascript` | Je eigen stijl en scripts op elke pagina; zo laad je ook Mermaid of een script voor formules, die het thema niet zelf tekent |
| `[project.theme] favicon` | Het icoon in het tabblad, als pad onder `docs/`. Zonder krijgt een site van de Rijksoverheid het lint van de huisstijl; de andere thema's hebben geen eigen favicon, dus geef er daar zelf een |
| `[project.plugins.git-revision-date-localized]` | "Laatst gewijzigd op …" onder de tekst, uit git |

### Per pagina

Bovenaan een pagina, in de front matter:

```markdown
---
description: Hoe je het pakket installeert.
icon: functioneel-home
---

# Installeren
```

`description` staat onder de titel en in de beschrijving voor zoekmachines. `icon` is het icoon
van de pagina in het smalle zijmenu (`layout = "side"`).

De startpagina opent met een hero: de titel en de `description` van de pagina op een brede band.
Met `hero` in haar front matter krijgt hij een link verder:

```markdown
---
description: Alles over het thema.
hero:
  action: Aan de slag
  href: aan-de-slag/
---
```

### Het menu

Het bovenste niveau van `nav` in `zensical.toml` staat in de menubalk. Een sectie opent haar
pagina's als submenu; met `layout = "side"` opent ze haar eerste pagina en staan haar pagina's
naast de tekst:

```toml
[project]
nav = [
  { "Start" = "index.md" },
  { "Aan de slag" = [
    "aan-de-slag/index.md",
    { "Installeren" = "aan-de-slag/installeren.md" },
    { "Instellen" = "aan-de-slag/instellen.md" },
  ] },
]
```

## Schrijven

Je schrijft gewone Markdown, met de extensies die Zensical meebrengt: codeblokken, tabbladen
(`===`), meldingen (`!!! note`), tabellen, voetnoten en takenlijsten. Ze krijgen allemaal de
opmaak van Lintje.

Een element van Lintje zet je als HTML in de pagina, in een `<div>`, anders maakt Markdown er een
alinea van. Zijn gegevens staan in een JSON-script erin:

```html
<div>
<lintje-announcement>
  <script type="application/json">
    { "kind": "info", "title": "Nieuwe versie", "text": "De handleiding is bijgewerkt." }
  </script>
</lintje-announcement>
</div>
```

De [voorbeeldsite](https://github.com/h11t-labs/lintje-zensical/tree/main/docs) laat elke vorm
zien, ook kerncijfers en een grafiek.

## Wat het thema niet doet

- **Direct wisselen van pagina.** Elke pagina laadt opnieuw, en er zijn geen links naar de vorige
  en de volgende pagina.
- **Een eigen link in de menubalk.** Daar staan alleen het menu, zoeken en weergave.

Het thema volgt Zensical 0.1. Omdat Zensical nog voor versie 1.0 is, vraagt het pakket
`zensical>=0.1.4,<0.2`; een nieuwe versie van Zensical komt pas na een test.

## Lintje, Slides en Zensical

Op Lintje bouwen twee pakketten voort. Alle drie tekenen ze dezelfde huisstijl, in dezelfde
thema's, in licht en donker:

| Pakket | Wat het is | Bekijken |
|---|---|---|
| [Lintje](https://github.com/h11t-labs/lintje) | De Rijkshuisstijl als web components, voor applicaties en websites. | [voorbeelden en stijlgids](https://h11t-labs.github.io/lintje/) |
| [Lintje Slides](https://github.com/h11t-labs/lintje-slides) | Presentaties in HTML, te tonen in de browser en te exporteren als pdf. | [voorbeelddeck](https://h11t-labs.github.io/lintje-slides/) |
| [Lintje voor Zensical](https://github.com/h11t-labs/lintje-zensical) | Een thema voor [Zensical](https://zensical.org/): documentatie in Markdown, als site in de Rijkshuisstijl. | [documentatie](https://h11t-labs.github.io/lintje-zensical/) |

## Meer

- [CHANGELOG.md](https://github.com/h11t-labs/lintje-zensical/blob/main/CHANGELOG.md): wat er
  per versie veranderde.
- [CONTRIBUTING.md](https://github.com/h11t-labs/lintje-zensical/blob/main/CONTRIBUTING.md): aan
  het thema zelf werken, testen en uitbrengen.
- [De documentatie](https://h11t-labs.github.io/lintje-zensical/): gemaakt met het thema zelf.

## Licentie

[EUPL-1.2](https://github.com/h11t-labs/lintje-zensical/blob/main/LICENSE), net als Lintje. Het
pakket bevat de bestanden van Lintje met hun eigen licentie en kennisgeving. Het lettertype en de
iconen zijn CC0. De emblemen en de Rijkshuisstijl zelf zijn van de Rijksoverheid en vallen niet
onder de licentie.
