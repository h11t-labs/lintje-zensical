"""Builds the example site in this repo with the theme and checks what lands in it."""

import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
LINTJE = ROOT / "src" / "lintje_zensical" / "theme" / "assets" / "lintje"
DOCS = sorted((ROOT / "docs").rglob("*.md"))


def page_path(site: Path, doc: Path) -> Path:
    relative = doc.relative_to(ROOT / "docs").with_suffix("")
    if relative.name == "index":
        return site / relative.parent / "index.html"
    return site / relative / "index.html"


def context_of(html: str) -> dict:
    match = re.search(
        r'<script type="application/json" id="lintje-zensical-context">(.*?)</script>',
        html,
        re.DOTALL,
    )
    assert match, "the page has no context for the script"
    return json.loads(match.group(1))


def need_lintje() -> None:
    """Skips without Lintje's files, except in CI, where their absence is the failure."""
    if (LINTJE / "VERSION").exists():
        return
    message = "no Lintje build in the theme; run scripts/sync-lintje.sh first"
    if os.environ.get("CI"):
        pytest.fail(message)
    pytest.skip(message)


def build(work: Path) -> Path:
    """Builds the site in `work` strictly and returns its output folder."""
    zensical = Path(sys.executable).parent / "zensical"
    result = subprocess.run(
        [str(zensical), "build", "--strict", "--clean"],
        cwd=work,
        capture_output=True,
        check=False,
        text=True,
    )
    assert result.returncode == 0, result.stdout + result.stderr
    return work / "site"


@pytest.fixture(scope="module")
def site(tmp_path_factory: pytest.TempPathFactory) -> Path:
    need_lintje()
    work = tmp_path_factory.mktemp("example")
    shutil.copytree(ROOT / "docs", work / "docs")
    shutil.copy(ROOT / "zensical.toml", work / "zensical.toml")
    # The revision-date plugin reads git, so the copy gets a history of its own.
    env = {
        **os.environ,
        "GIT_AUTHOR_NAME": "test",
        "GIT_AUTHOR_EMAIL": "test@example.org",
        "GIT_COMMITTER_NAME": "test",
        "GIT_COMMITTER_EMAIL": "test@example.org",
    }
    for command in (["init", "-q"], ["add", "."], ["commit", "-q", "-m", "docs"]):
        subprocess.run(["git", *command], cwd=work, env=env, check=True)
    return build(work)


@pytest.mark.parametrize(
    "doc", DOCS, ids=lambda doc: str(doc.relative_to(ROOT / "docs"))
)
def test_every_page_has_the_frame_and_its_context(site: Path, doc: Path) -> None:
    html = page_path(site, doc).read_text()
    assert "<lintje-shell" in html
    context = context_of(html)
    assert context["nav"], "the menu is empty"
    assert context["page"]["title"]
    assert context["page"]["meta"].get("git_revision_date_localized_raw_date")
    edit = context["page"]["editUrl"]
    assert edit.endswith(f"edit/main/docs/{doc.relative_to(ROOT / 'docs').as_posix()}")


@pytest.mark.parametrize(
    "doc", DOCS, ids=lambda doc: str(doc.relative_to(ROOT / "docs"))
)
def test_fallback_menu_marks_one_current_page(site: Path, doc: Path) -> None:
    html = page_path(site, doc).read_text()
    fallback = re.search(
        r'<nav class="lintje-zensical-fallback".*?</nav>', html, re.DOTALL
    )
    assert fallback, "the page has no menu for before the script"
    assert fallback.group(0).count('aria-current="page"') == 1


def test_no_python_files_in_the_site(site: Path) -> None:
    strays = [
        p
        for p in site.rglob("*")
        if p.suffix in {".py", ".pyc"} or p.name == "__pycache__"
    ]
    assert not strays


def test_script_imports_exist(site: Path) -> None:
    script = site / "assets" / "lintje-zensical" / "lintje-zensical.js"
    imports = re.findall(
        r"^import (?:.* from )?'(\.[^']+)'", script.read_text(), re.MULTILINE
    )
    assert imports
    for path in imports:
        assert (script.parent / path).resolve().is_file(), path


def test_every_lintje_tag_in_the_content_has_a_file(site: Path) -> None:
    tags = {
        name
        for page in site.rglob("*.html")
        for name in re.findall(r"<lintje-([a-z-]+)", page.read_text())
    }
    missing = [
        name
        for name in tags
        if not (site / "assets" / "lintje" / "tag" / f"{name}.js").is_file()
    ]
    assert not missing


def test_not_found_page_loads_its_files(site: Path) -> None:
    # The example lives in a folder on GitHub Pages; the page's links start there.
    html = (site / "404.html").read_text()
    paths = re.findall(
        r"""['"]/lintje-zensical/(assets/[^'"]+\.(?:js|css))['"]""", html
    )
    assert paths
    assert 'href: "/lintje-zensical/"' in html
    # In the site's frame, with the menu built from the root.
    assert "<lintje-shell" in html
    context = context_of(html)
    assert context["site"]["base"] == "/lintje-zensical"
    assert context["nav"]
    for path in paths:
        assert (site / path).is_file(), path


def test_search_index_covers_every_page(site: Path) -> None:
    index = json.loads((site / "search.json").read_text())
    locations = {item["location"].split("#")[0] for item in index["items"]}
    for doc in DOCS:
        url = page_path(site, doc).parent.relative_to(site).as_posix()
        assert ("" if url == "." else f"{url}/") in locations


def test_start_page_opens_with_the_hero(site: Path) -> None:
    html = (site / "index.html").read_text()
    assert '<lintje-hero slot="full"' in html
    assert "<lintje-page-header" not in html
    assert context_of(html)["page"]["meta"]["hero"]["href"] == "aan-de-slag/"
    other = (site / "aan-de-slag" / "index.html").read_text()
    assert "<lintje-hero" not in other
    assert "<lintje-page-header" in other


def test_frame_modules_are_preloaded(site: Path) -> None:
    html = (site / "index.html").read_text()
    preloads = re.findall(r'<link rel="modulepreload" href="([^"]+)"', html)
    assert preloads
    for href in preloads:
        assert (site / href).resolve().is_file(), href


def test_page_description_reaches_head_and_context(site: Path) -> None:
    html = (site / "aan-de-slag" / "installeren" / "index.html").read_text()
    text = "Het pakket toevoegen aan een Zensical-site."
    assert f'<meta name="description" content="{text}">' in html
    assert context_of(html)["page"]["meta"]["description"] == text


def test_a_site_without_settings_gets_lintjes_defaults(tmp_path: Path) -> None:
    need_lintje()
    (tmp_path / "docs").mkdir()
    (tmp_path / "docs" / "index.md").write_text(
        "# Welkom\n\nEen site zonder instellingen.\n"
    )
    (tmp_path / "zensical.toml").write_text(
        '[project]\nsite_name = "Kaal"\n\n[project.theme]\nname = "lintje"\nlanguage = "nl"\n'
    )
    site = build(tmp_path)
    html = (site / "index.html").read_text()
    assert 'data-theme="rijksoverheid" data-style-version="classic"' in html
    assert context_of(html)["site"]["lintjeTheme"] == "rijksoverheid"
    # Without `site_url` the page for a missing address starts at the domain's root.
    not_found = (site / "404.html").read_text()
    assert 'src="/assets/lintje-zensical/lintje-zensical.js"' in not_found
    assert context_of(not_found)["site"]["base"] == ""
    assert '<link rel="icon" href="./assets/lintje-zensical/favicon.svg">' in html


@pytest.mark.parametrize(
    ("settings", "icon"),
    [
        ('[project.extra.lintje]\ntheme = "marine"\n', None),
        ('favicon = "assets/eigen.svg"\n', "assets/eigen.svg"),
    ],
    ids=["theme-without-favicon", "own-favicon"],
)
def test_favicon(tmp_path: Path, settings: str, icon: str | None) -> None:
    need_lintje()
    (tmp_path / "docs" / "assets").mkdir(parents=True)
    (tmp_path / "docs" / "index.md").write_text("# Welkom\n")
    (tmp_path / "docs" / "assets" / "eigen.svg").write_text("<svg/>")
    theme = settings if settings.startswith("favicon") else ""
    extra = "" if theme else settings
    (tmp_path / "zensical.toml").write_text(
        f'[project]\nsite_name = "Icoon"\n\n[project.theme]\nname = "lintje"\n{theme}\n{extra}'
    )
    site = build(tmp_path)
    for page in (site / "index.html", site / "404.html"):
        links = re.findall(r'<link rel="icon" href="([^"]+)">', page.read_text())
        assert [link.lstrip("./") for link in links] == ([icon] if icon else [])


def test_own_primary_and_accent_override_the_theme(tmp_path: Path) -> None:
    need_lintje()
    (tmp_path / "docs").mkdir()
    (tmp_path / "docs" / "index.md").write_text("# Welkom\n")
    (tmp_path / "zensical.toml").write_text(
        '[project]\nsite_name = "Kleur"\n\n[project.theme]\nname = "lintje"\n\n'
        '[project.extra.lintje]\ntheme = "marine"\nprimary_color = "#39870c"\naccent_color = "#ffb612"\n'
    )
    site = build(tmp_path)
    for page in (site / "index.html", site / "404.html"):
        assert (
            'data-theme="marine" data-style-version="classic" style="--primary: #39870c; --accent: #ffb612;"'
            in page.read_text()
        )


def test_without_own_colours_the_page_has_no_style(site: Path) -> None:
    html = (site / "index.html").read_text()
    assert not re.search(r"<html[^>]* style=", html)


AWKWARD = """\
[project]
site_name = 'Docs "A&B" <test>'
site_description = 'Een "beschrijving" met <b>html</b> & tekens'
site_author = "Auteur"
site_url = "https://example.org/docs/"
extra_css = ["css/eigen.css"]
extra_javascript = ["js/eigen.js"]

[project.theme]
name = "lintje"
"""


@pytest.fixture(scope="module")
def awkward(tmp_path_factory: pytest.TempPathFactory) -> Path:
    """A site whose names carry the characters HTML reads as its own."""
    need_lintje()
    work = tmp_path_factory.mktemp("awkward")
    docs = work / "docs"
    for folder in ("css", "js", "deel"):
        (docs / folder).mkdir(parents=True)
    (docs / "css" / "eigen.css").write_text("body { margin: 0; }\n")
    (docs / "js" / "eigen.js").write_text("window.eigen = true\n")
    (docs / "index.md").write_text('# Start & "nu"\n\nTekst.\n')
    (docs / "titel.md").write_text(
        '---\ntitle: Titel met "tekens" & <meer>\ndescription: Een "regel" & <meer>\n'
        "icon: functioneel-home\n---\n\n# Kop\n\nTekst.\n"
    )
    (docs / "deel" / "pagina.md").write_text("# Pagina\n\nTekst.\n")
    (work / "zensical.toml").write_text(AWKWARD)
    return build(work)


def test_names_with_html_characters_stay_text(awkward: Path) -> None:
    for page in ("index.html", "titel/index.html", "404.html"):
        html = (awkward / page).read_text()
        assert 'label="Zoeken in Docs &quot;A&amp;B&quot; &lt;test&gt;"' in html
        assert "Docs &quot;A&amp;B&quot; &lt;test&gt;</title>" in html
        assert "&amp;amp;" not in html
        assert context_of(html)["site"]["siteName"] == 'Docs "A&B" <test>'
    home = (awkward / "index.html").read_text()
    assert (
        '<meta name="description" content="Een &quot;beschrijving&quot; met '
        '&lt;b&gt;html&lt;&#x2f;b&gt; &amp; tekens">' in home
    )
    titled = (awkward / "titel" / "index.html").read_text()
    assert (
        '<meta name="description" content="Een &quot;regel&quot; &amp; &lt;meer&gt;">'
        in titled
    )
    # A title from the front matter comes as written; no tag of it reaches the page.
    assert "<meer>" not in titled.split("<body>")[1].split("<script")[0]
    assert '<title>Titel met "tekens" & &lt;meer> — ' in titled


def test_own_styles_and_scripts_are_loaded(awkward: Path) -> None:
    home = (awkward / "index.html").read_text()
    deep = (awkward / "deel" / "pagina" / "index.html").read_text()
    assert '<link rel="stylesheet" href="./css/eigen.css">' in home
    assert '<script src="./js/eigen.js"></script>' in home
    assert '<link rel="stylesheet" href="../../css/eigen.css">' in deep
    assert '<script src="../../js/eigen.js"></script>' in deep
    # After the theme's own sheet, so the site's rules win.
    assert home.index("lintje-zensical.css") < home.index("css/eigen.css")
    assert (
        '<link rel="stylesheet" href="/docs/css/eigen.css">'
        in (awkward / "404.html").read_text()
    )


def test_author_and_address_reach_the_head(awkward: Path) -> None:
    html = (awkward / "titel" / "index.html").read_text()
    assert '<meta name="author" content="Auteur">' in html
    canonical = re.search(r'<link rel="canonical" href="([^"]+)">', html)
    assert canonical
    assert canonical.group(1).replace("&#x2f;", "/") == (
        "https://example.org/docs/titel/"
    )


def test_menu_in_the_context_carries_no_front_matter(awkward: Path) -> None:
    allowed = {"title", "url", "active", "is_index", "icon", "children"}

    def walk(items: list[dict]) -> list[dict]:
        return [
            entry for item in items for entry in (item, *walk(item.get("children", [])))
        ]

    entries = walk(context_of((awkward / "index.html").read_text())["nav"])
    assert len(entries) >= 4
    for entry in entries:
        assert set(entry) <= allowed, entry
    assert [e["icon"] for e in entries if "icon" in e] == ["functioneel-home"]


def test_a_site_without_a_start_page_starts_at_its_first_page(tmp_path: Path) -> None:
    need_lintje()
    (tmp_path / "docs").mkdir()
    (tmp_path / "docs" / "eerste.md").write_text("# Eerste\n")
    (tmp_path / "zensical.toml").write_text(
        '[project]\nsite_name = "Zonder start"\n\n[project.theme]\nname = "lintje"\n'
    )
    site = build(tmp_path)
    assert context_of((site / "eerste" / "index.html").read_text())["site"]["home"] == (
        "eerste/"
    )
    not_found = (site / "404.html").read_text()
    assert context_of(not_found)["site"]["home"] == "eerste/"
    assert 'href: "/eerste/"' in not_found


def test_host_script_parses() -> None:
    node = shutil.which("node")
    if not node:
        pytest.skip("no node to parse the script with")
    script = LINTJE.parent / "lintje-zensical" / "lintje-zensical.js"
    result = subprocess.run(
        [node, "--check", str(script)], capture_output=True, check=False, text=True
    )
    assert result.returncode == 0, result.stderr
