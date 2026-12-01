"""The notes of a release: the section of its version in the changelog, or nothing."""

import importlib.util
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent.parent / "scripts" / "release_notes.py"
spec = importlib.util.spec_from_file_location("release_notes", SCRIPT)
assert spec and spec.loader
release_notes = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release_notes)

CHANGELOG = """# Changelog

## [0.2.0] - 2027-01-10

### Opgelost

- Iets.

## [0.1.0] - 2026-12-01

### Toegevoegd

- Het thema.

## [0.0.1] - 2026-11-01

[0.2.0]: https://example.org/v0.2.0
"""


def test_takes_the_section_up_to_the_next() -> None:
    assert release_notes.notes(CHANGELOG, "0.2.0") == "### Opgelost\n\n- Iets."
    assert release_notes.notes(CHANGELOG, "0.1.0") == "### Toegevoegd\n\n- Het thema."


def test_has_nothing_for_a_missing_or_empty_section() -> None:
    assert release_notes.notes(CHANGELOG, "9.9.9") is None
    assert release_notes.notes(CHANGELOG, "0.0.1") is None
