---
description: Thema, huisstijl, embleem en de links in de voet.
---

# Instellen

Alles wat het thema van jouw site moet weten, staat onder `[project.extra.lintje]`. Elke
instelling is optioneel.

```toml
[project.extra.lintje]
theme = "marine"
style_version = "new"
layout = "top"
footer_links = [
  { label = "Toegankelijkheid", href = "https://example.org/toegankelijkheid" },
]
```

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `theme` | `rijksoverheid` | Het thema van Lintje: de kleuren, en het embleem met de naam van de organisatie |
| `style_version` | `classic` | De huisstijl: `classic` of `new` |
| `layout` | `top` | Het menu boven de pagina (`top`) of ernaast (`side`) |
| `footer_links` | geen | De vaste links onderaan elke pagina |
| `organisation` | die van het thema | Een andere naam bij het embleem, zoals die van een ministerie |
| `byline` | geen | Een tweede regel onder die naam |
| `emblem` | dat van het thema | Een ander embleem, als bestandsnaam uit de iconen van Lintje |
| `primary_color` | die van het thema | Een eigen primaire kleur, zoals `"#275937"`: het menu, de knoppen, de links |
| `accent_color` | die van het thema | Een eigen accentkleur, zoals `"#ffb612"` |

## Het embleem

Het embleem hoort bij het thema: `theme = "marine"` geeft het embleem en de naam van de
Koninklijke Marine. De thema's zijn `rijksoverheid`, `marechaussee`, `landmacht`, `marine`,
`luchtmacht` en `defensie`.

!!! warning "Alleen voor de Rijksoverheid"

    Het beeldmerk en de huisstijl van de Rijksoverheid zijn voor organisaties van de
    Rijksoverheid. Het thema is daarom alleen voor hun sites.

## Eigen kleuren

Het thema geeft de kleuren. Met `primary_color` en `accent_color` zet je er een eigen kleur voor in de plaats,
bovenop het thema dat je koos; de kleur bij aanwijzen, de lijnen en de tinten in het donker volgen
er vanzelf uit.

```toml
[project.extra.lintje]
theme = "rijksoverheid"
primary_color = "#275937"
accent_color = "#ffb612"
```

Op de primaire kleur staat witte tekst, en ze is de kleur van een link. Een link staat op de
achtergrond van de pagina en op die van een melding, en die zijn iets donkerder dan wit. Kies
dus een kleur die daar minstens 4,5:1 haalt: tegen wit is dat ruim 5,5:1. Lintje toetst een
eigen kleur niet; het thema meldt een te lichte kleur in de console van de browser. Zie
[het thema in Lintje](https://github.com/h11t-labs/lintje/blob/main/docs/guides/theming.md#het-thema).

## Wat Zensical al weet

Een paar gewone instellingen van Zensical komen ook in beeld:

- `site_description` staat bovenin de voet.
- `site_author` staat als auteur in de `<head>` van elke pagina, en met `site_url` krijgt elke
  pagina haar vaste adres (`canonical`).
- `repo_url` staat als link naar de broncode in de voet.
- `edit_uri` geeft elke pagina een potlood "Bewerk deze pagina" in de menubalk. Op een smal
  scherm, waar de menubalk inklapt, staat die link onder de tekst. Bij GitHub zet Zensical `edit/master/docs` als je niets opgeeft, dus noem je branch:
  `edit_uri = "edit/main/docs/"`.
- `copyright` staat rechtsonder in de voet, als tekst: van HTML blijven de woorden over.
- `extra_css` en `extra_javascript` laden je eigen stijl en scripts, zie
  [Eigen stijl en scripts](#eigen-stijl-en-scripts).
- `favicon` onder `[project.theme]` is het icoon in het tabblad, als pad onder `docs/`. Zonder
  krijgt het thema `rijksoverheid` het lint van de huisstijl. De andere thema's hebben geen eigen
  favicon: geef er daar zelf een.
- Met de plug-in `git-revision-date-localized` staat "Laatst gewijzigd op …" onder de tekst.

## Eigen stijl en scripts

Met `extra_css` en `extra_javascript` van Zensical laadt elke pagina je eigen bestanden, als
pad onder `docs/` of als adres. De stijl komt na die van het thema, de scripts onderaan de
pagina.

```toml
[project]
extra_css = ["css/eigen.css"]
extra_javascript = ["js/eigen.js"]
```

Het thema tekent zelf geen diagrammen of formules. Een `mermaid`-blok of een formule van
`pymdownx.arithmatex` blijft tekst tot je het script ervoor laadt:

```toml
[project]
extra_javascript = ["js/mermaid.min.js"]

[project.markdown_extensions]
pymdownx.superfences.custom_fences = [
  { name = "mermaid", class = "mermaid", format = "pymdownx.superfences.fence_div_format" },
]
```

## Per pagina

In de front matter van een pagina:

- `description` staat als regel onder de titel, en in de `<meta name="description">` van de pagina.
- `icon` is het icoon van de pagina in het smalle zijmenu, als bestandsnaam uit de iconen van
  Lintje (`functioneel-home`).
- `hide` laat een lijst naast de tekst weg: `toc` "Op deze pagina", `navigation` de pagina's van
  de sectie, die er met `layout = "side"` staan.

```yaml
hide:
  - toc
```

De startpagina opent met een hero, met de titel en de `description` van de pagina. Met `hero`
in haar front matter krijgt hij een link verder, naar een pagina van de site of een ander adres:

```yaml
hero:
  action: Aan de slag
  href: aan-de-slag/
```

Zoeken vindt de pagina's en de delen waarin elk woord van je vraag staat, met of zonder
accenten: "kopieren" vindt ook "kopiëren". Onder elk resultaat staat een stukje tekst waarin
een woord voorkomt.

## Het menu

Het bovenste niveau van `nav` staat in de menubalk. Een sectie daarin opent haar pagina's als
submenu onder de balk; een sectie met één pagina is een gewone link. Staat er in een sectie nog
een sectie, dan staan ook die pagina's in dat ene submenu.

Met `layout = "side"` heeft het menu één niveau. Een sectie opent daar haar eerste pagina, en
haar pagina's staan links naast de tekst, tot drie niveaus diep.
