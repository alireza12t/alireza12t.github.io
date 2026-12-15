"""Checks for the version 2 pages: the freelance offer, booking, search details and house style."""

import html
import importlib.util
import json
import re
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://alireza12t.github.io/"
PAGES = [
    "index.html", "projects.html", "experience.html", "about.html", "contact.html",
    "booking.html", "404.html", "personal/index.html", "links/index.html",
]
FORWARDS = {"skills.html": "skills", "education.html": "education", "achievements.html": "recognition"}


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def visible_text(page):
    body = re.sub(r"<(script|style|svg)\b.*?</\1>", " ", read(page), flags=re.S)
    return html.unescape(re.sub(r"<[^>]+>", " ", body))


def graph():
    block = re.search(r'<script type="application/ld\+json">(.*?)</script>', read("index.html"), re.S)
    return {node["@type"]: node for node in json.loads(block[1])["@graph"]}


def test_top_of_home_offers_freelance_work_with_both_actions():
    hero = re.search(r'<section class="hero.*?</section>', read("index.html"), re.S)[0]
    for word in ("freelance", "apps", "websites", "automation workflows"):
        assert word in hero.lower()
    assert 'href="booking.html"' in hero
    assert 'href="mailto:alireza.toghiani@icloud.com' in hero


@pytest.mark.parametrize("page", PAGES)
def test_one_h1_and_a_main_landmark(page):
    assert len(re.findall(r"<h1\b", read(page))) == 1
    assert len(re.findall(r"<main\b", read(page))) == 1


@pytest.mark.parametrize("page", PAGES + ["llms.txt", "llms-full.txt", "README.md", "DESIGN.md"])
def test_no_dashes_in_the_writing(page):
    text = visible_text(page) if page.endswith(".html") else read(page)
    if page.endswith(".md"):
        text = re.sub(r"<!--.*?-->|```.*?```|`[^`]*`|^\|[ \-|]+\|$", "", text, flags=re.S | re.M)
    found = re.findall(r".{0,30}(?:[–—]|--).{0,30}", text)
    assert not found, found


@pytest.mark.parametrize("page", PAGES)
def test_shared_files_carry_the_same_version(page):
    tags = re.findall(r"(?:styles\.css|script\.js|booking\.js|races\.js)(\?v=\d+)?[\"']", read(page))
    assert tags and all(tags), "a stylesheet or script has no ?v= and can go stale"
    assert len(set(tags)) == 1


@pytest.mark.parametrize("page,section", FORWARDS.items())
def test_old_pages_forward_to_experience(page, section):
    assert f"experience.html#{section}" in read(page)
    assert f'id="{section}"' in read("experience.html")


def test_booking_page_has_what_the_script_needs():
    page = read("booking.html")
    for id_ in set(re.findall(r"\$\('([\w-]+)'\)", read("booking.js"))):
        assert f'id="{id_}"' in page or f'id="{id_}"' in read("booking.js"), id_


def test_structured_data_describes_the_person_and_the_offer():
    nodes = graph()
    assert nodes["Person"]["address"] == {"@type": "PostalAddress", "addressCountry": "CA"}
    service = nodes["ProfessionalService"]
    assert service["potentialAction"]["target"] == SITE + "booking.html"
    assert len(service["hasOfferCatalog"]["itemListElement"]) == 3


def test_ai_files_have_the_facts_and_links():
    for path in ("llms.txt", "llms-full.txt"):
        text = read(path)
        for fact in ("freelance", "Canada", SITE + "booking.html", "alireza.toghiani@icloud.com"):
            assert fact in text, f"{path}: {fact}"


def test_links_in_ai_files_and_sitemap_exist():
    urls = re.findall(r"https://alireza12t\.github\.io/([^\s)<#,]*)", read("llms.txt") + read("llms-full.txt") + read("sitemap.xml"))
    other_repos = ("seatsight/", "foldline/", "thinstream/")
    for url in set(urls):
        if url.startswith(other_repos):
            continue
        assert (ROOT / url / "index.html").is_file() if url.endswith("/") or not url else (ROOT / url).is_file(), url
    for page in FORWARDS:
        assert page not in read("sitemap.xml")


def test_readme_contents_script():
    spec = importlib.util.spec_from_file_location("readme_toc", ROOT / "scripts" / "readme_toc.py")
    toc = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(toc)
    built = toc.build(read("README.md"))
    assert toc.build(built) == built
    sample = "<!-- toc:start -->\nold\n<!-- toc:end -->\n## How it's built\n```\n## not a heading\n```\n### Text\n## Text\n"
    assert toc.build(sample).split("<!-- toc:end -->")[0] == (
        "<!-- toc:start -->\n- [How it's built](#how-its-built)\n  - [Text](#text)\n- [Text](#text-1)\n"
    )


def test_fonts_come_from_this_site():
    for page in PAGES + ["MonFrigo/index.html", "MonFrigo/privacy.html", "MonFrigo/support.html"]:
        assert "fonts.googleapis.com" not in read(page) and "fonts.gstatic.com" not in read(page), page
    for sheet in ("styles.css", "MonFrigo/assets/style.css"):
        fonts = re.findall(r"url\('([^']+\.woff2)'\)", read(sheet))
        assert fonts and all(((ROOT / sheet).parent / f).resolve().is_file() for f in fonts), sheet


def test_no_phone_number_on_the_site():
    """The phone number is private: no tel: links, no telephone in the structured data."""
    for path in ROOT.rglob("*.html"):
        if ".venv" in path.parts:
            continue
        text = path.read_text(encoding="utf-8")
        assert 'href="tel:' not in text and '"telephone"' not in text, path
