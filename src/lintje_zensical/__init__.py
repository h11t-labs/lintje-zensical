"""Lintje for Zensical: a theme whose frame is drawn by Lintje's elements."""

from importlib.metadata import version
from pathlib import Path

__version__ = version("lintje-zensical")


class _ThemeDirectory:
    """What the `mkdocs.themes` entry point loads.

    Zensical (like MkDocs) takes the theme from the directory of the loaded object's `__file__`
    and copies every file in it to the site. Pointing at a file in `theme/` keeps Python files
    and their bytecode out of that directory, and so out of every site.
    """

    __file__ = str(Path(__file__).parent / "theme" / "main.html")


theme = _ThemeDirectory()
