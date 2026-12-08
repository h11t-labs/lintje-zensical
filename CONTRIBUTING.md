# Bijdragen aan Lintje voor Zensical

Hoe je aan het thema zelf werkt: de bestanden van Lintje ophalen, de voorbeeldsite draaien, testen
en een versie uitbrengen. Voor het gebruik van het thema, zie de [README](README.md).

## De bestanden van Lintje

Het thema heeft de bestanden van Lintje nodig, versie 0.19.0 of later. Het script haalt de versie
in `LINTJE_VERSION` van npm (daarvoor is `npm` nodig):

```bash
scripts/sync-lintje.sh
```

Met een eigen gebouwde Lintje (`npm run build:icons` en `npm run build:elements`) geef je de map:
`scripts/sync-lintje.sh ../lintje`. Het script kopieert wat het thema laadt (`core.js`, de tags,
de tokens, de lettertypen, de iconen), met de licentie, de NOTICE en het versienummer van Lintje.
`uv build` neemt ze mee in het pakket; CI controleert dat ze erin zitten.

## De voorbeeldsite

Deze repo is zelf de voorbeeldsite: `docs/` en `zensical.toml` gebruiken het thema uit het pakket.

```bash
uv run zensical serve
```

Na elke release start Release de workflow Pages, die deze site op
[GitHub Pages](https://h11t-labs.github.io/lintje-zensical/) zet, gebouwd vanaf de tag van die
versie: de site toont dus altijd een uitgebrachte versie. Die bouw draait op `main`, want de
omgeving `github-pages` laat geen andere ref toe. Met "Run workflow" bij Pages zet je een branch
naar keuze er met de hand op; laat je het veld `ref` leeg, dan is dat de branch die je koos.

## Testen

```bash
uv run pytest
```

```bash
uv run ruff check && uv run ty check
```

De test bouwt de voorbeeldsite in een tijdelijke map, met een eigen git-geschiedenis voor de
datum, in `--strict`, en ook een site zonder instellingen. Daarna controleert hij elke pagina: het
kader en de gegevens voor het script, het menu voor het script er is, de datum en de bewerklink,
de beschrijving, elk bestand dat het script, de tekst en de 404-pagina laden, de zoekindex, en dat
er geen Python in de site staat. Zonder de bestanden van Lintje slaat hij over, behalve in CI.

## Uitbrengen

Een versie komt uit met een tag, zoals bij Lintje:

1. Zet de versie in `pyproject.toml`: `uv version 0.2.0`.
2. Geef haar een sectie in `CHANGELOG.md`: `## [0.2.0] - <datum>`, met de wijzigingen eronder.
3. Commit dat op `main`, en zet en push de tag:

```bash
git tag v0.2.0
```

```bash
git push origin v0.2.0
```

De tag start de workflow Release (`publish.yml`). Die draait eerst `ci.yml` en controleert dat de
tag de versie in `pyproject.toml` is en dat de CHANGELOG haar sectie heeft. Daarna haalt hij Lintje
in de versie van `LINTJE_VERSION`, bouwt het pakket, zet het op PyPI en maakt de GitHub-release,
met de sectie uit de CHANGELOG als notities. Tot slot start hij de workflow Pages, die de
documentatie van die tag bouwt en online zet.

## Wat waar staat

| Bestand | Wat het doet |
| --- | --- |
| `src/lintje_zensical/theme/main.html` | De pagina: het kader van Lintje-elementen, de inhoud erin, de gegevens van Zensical als JSON, en het menu als gewone links voor het script er is |
| `src/lintje_zensical/theme/404.html` | De pagina voor een adres dat niet bestaat |
| `src/lintje_zensical/theme/partials/lintje-zensical.html` | Wat beide pagina's delen: het menu als gegevens voor het script, met van elke pagina alleen wat het kader tekent |
| `src/lintje_zensical/theme/assets/lintje-zensical/lintje-zensical.js` | De host: laadt de tags van het kader (en die in de tekst, als een pagina ze heeft), vult ze, bewaart de modus, zoekt in de index |
| `src/lintje_zensical/theme/assets/lintje-zensical/lintje-zensical.css` | De indeling van de pagina en wat Markdown meer schrijft dan gewone html (meldingen, syntaxkleuren, voetnoten, takenlijsten) |
| `src/lintje_zensical/theme/assets/lintje/` | De build van Lintje (niet in git, wel in het pakket) |
| `scripts/sync-lintje.sh` | Vult die map vanuit een gebouwde Lintje |
| `scripts/release_notes.py` | Haalt de sectie van een versie uit de CHANGELOG, voor de notities van haar release |
| `LINTJE_VERSION` | De versie van Lintje (van npm) die de sync, CI en de release gebruiken |
| `src/lintje_zensical/__init__.py` | Wat het entry point `mkdocs.themes` laadt; de themamap zelf blijft zo zonder Python-bestanden, die Zensical anders mee naar de site kopieert |
