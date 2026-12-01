---
description: Codeblokken, bestandsnamen, tabbladen en kopiëren.
---

# Code

Een codeblok krijgt de opmaak van Lintje en een knop om te kopiëren.

```python
def greet(name: str) -> str:
    """Says hello."""
    return f"Hallo, {name}"
```

Met een titel staat de bestandsnaam erboven:

```toml title="zensical.toml"
[project.theme]
name = "lintje"
```

## Varianten naast elkaar

Tabbladen met `===` worden de tabs van Lintje:

=== "uv"

    ```bash
    uv add lintje-zensical
    ```

=== "pip"

    ```bash
    pip install lintje-zensical
    ```

## Code in een zin

Zet `inline code` tussen backticks, en een toets als <kbd>Ctrl</kbd> + <kbd>K</kbd>.
