---
description: Het pakket toevoegen aan een Zensical-site.
---

# Installeren

Het thema is het Python-pakket `lintje-zensical`. Het brengt de bestanden van één versie van
Lintje mee, dus je hoeft Lintje niet apart te installeren.

=== "uv"

    ```bash
    uv add lintje-zensical
    ```

=== "pip"

    ```bash
    pip install lintje-zensical
    ```

Daarna kies je het thema in `zensical.toml`:

```toml
[project.theme]
name = "lintje"
language = "nl"
```

Meer is niet nodig: zonder verdere instellingen krijg je het thema Rijksoverheid in de klassieke
huisstijl. [Instellen](instellen.md) zegt hoe je dat verandert.

!!! note "Installeren uit git"

    Dat werkt niet: de bestanden van Lintje staan niet in de repository, alleen in het pakket.

## Controleren

Start de site en open hem in je browser:

```bash
uv run zensical serve
```

Je ziet de logobalk met het embleem, de menubalk en onder de titel de kopband in de kleur van het
thema.
