"""Prints the section of CHANGELOG.md for one version, as the notes of its GitHub release.

`python scripts/release_notes.py v0.2.0`. Exits with 1 when the changelog has no such section, so a
tag without its entry fails before anything is published.
"""

import re
import sys
from pathlib import Path


def notes(changelog: str, version: str) -> str | None:
    """The body of `## [version]`, up to the next section or the link list; None when absent or empty."""
    lines = changelog.splitlines()
    start = next(
        (i for i, line in enumerate(lines) if line.startswith(f"## [{version}]")), None
    )
    if start is None:
        return None
    body: list[str] = []
    for line in lines[start + 1 :]:
        if line.startswith("## ") or re.match(r"^\[[^\]]+\]:", line):
            break
        body.append(line)
    text = "\n".join(body).strip()
    return text or None


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python scripts/release_notes.py <version>", file=sys.stderr)
        return 2
    version = sys.argv[1].removeprefix("v")
    text = notes(Path("CHANGELOG.md").read_text(), version)
    if text is None:
        print(
            f'CHANGELOG.md has no section "## [{version}]" with text', file=sys.stderr
        )
        return 1
    print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
