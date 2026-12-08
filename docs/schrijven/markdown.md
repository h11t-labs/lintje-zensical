---
description: Hoe de gewone Markdown van een pagina eruitziet in de opmaak van Lintje.
---

# Markdown

De tekst van een pagina is gewone Markdown. De opmaak komt van `prose.css` van Lintje: dezelfde
regels als voor tekst in een element van Lintje.

## Tekst

Een alinea met **vet**, *cursief*, `code` en een [link](https://zensical.org/). Toetsen schrijf je
als <kbd>Ctrl</kbd> + <kbd>K</kbd>. Een ==markering==, een ^^toevoeging^^ en ~~doorgehaald~~ komen
uit de extensies van Zensical.

```markdown
**vet**, *cursief*, `code`, [link](https://zensical.org/)
==markering==, ^^toevoeging^^, ~~doorgehaald~~
```

## Lijsten

- Een punt
- Een punt met een lijst eronder
    - Een punt dieper

Een genummerde lijst:

1. Eerst dit
2. Dan dat

En een lijst met taken:

- [x] Een taak die af is
- [ ] Een taak die nog openstaat

## Tabel

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `theme` | `rijksoverheid` | De kleuren en het embleem |
| `style_version` | `classic` | De huisstijl |
| `layout` | `top` | Waar het menu staat |

## Citaat en voetnoot

> Een citaat staat ingesprongen, met een lijn ervoor.

Een zin met een voetnoot.[^1]

[^1]: De voetnoot staat onderaan de pagina, met een link terug.

## Meldingen

!!! note "Goed om te weten"

    Een `note` of `info` is een melding van Lintje in de kleur voor informatie.

!!! tip "Zo gaat het sneller"

    Een `tip` of `success` krijgt het vinkje.

!!! warning "Let op"

    Een `warning` waarschuwt.

!!! danger "Niet doen"

    Een `danger` of `failure` is een fout.

```markdown
!!! warning "Let op"

    Een `warning` waarschuwt.
```
