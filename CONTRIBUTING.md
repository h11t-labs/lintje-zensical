# Bijdragen aan Lintje voor Zensical

Hoe je aan het thema zelf werkt: de bestanden van Lintje ophalen, de voorbeeldsite draaien, testen
en een versie uitbrengen. Voor het gebruik van het thema, zie de [README](README.md).

## De bestanden van Lintje

Het thema heeft de bestanden van Lintje nodig, versie 0.18.0 of later. Het script haalt de versie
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

Na elke push naar `main` bouwt de workflow `docs` deze site en zet hem op
[GitHub Pages](https://h11t-labs.github.io/lintje-zensical/).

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

Zet de versie in `pyproject.toml` (`uv version 0.2.0`), schrijf de regel in
`CHANGELOG.md` en maak een release op GitHub met de tag `v<versie>`. De workflow `publish` haalt
Lintje in de versie van `LINTJE_VERSION`, test, bouwt het pakket en zet het op PyPI.

## Wat waar staat

| Bestand | Wat het doet |
| --- | --- |
| `src/lintje_zensical/theme/main.html` | De pagina: het kader van Lintje-elementen, de inhoud erin, de gegevens van Zensical als JSON, en het menu als gewone links voor het script er is |
| `src/lintje_zensical/theme/404.html` | De pagina voor een adres dat niet bestaat |
| `src/lintje_zensical/theme/assets/lintje-zensical/lintje-zensical.js` | De host: laadt de tags van het kader (en die in de tekst, als een pagina ze heeft), vult ze, bewaart de modus, zoekt in de index |
| `src/lintje_zensical/theme/assets/lintje-zensical/lintje-zensical.css` | De indeling van de pagina en wat Markdown meer schrijft dan gewone html (meldingen, syntaxkleuren, voetnoten, takenlijsten) |
| `src/lintje_zensical/theme/assets/lintje/` | De build van Lintje (niet in git, wel in het pakket) |
| `scripts/sync-lintje.sh` | Vult die map vanuit een gebouwde Lintje |
| `LINTJE_VERSION` | De versie van Lintje (van npm) die de sync, CI en de release gebruiken |
| `src/lintje_zensical/__init__.py` | Wat het entry point `mkdocs.themes` laadt; de themamap zelf blijft zo zonder Python-bestanden, die Zensical anders mee naar de site kopieert |
