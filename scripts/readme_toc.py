#!/usr/bin/env python3
"""Rewrite the table of contents in README.md from its headings.

    python3 scripts/readme_toc.py          update README.md
    python3 scripts/readme_toc.py --check  exit 1 if it is out of date

GitHub runs this after every push that touches README.md, so editing a heading
is enough. The list goes between the two toc comments.
"""
import re
import sys
from pathlib import Path

README = Path(__file__).resolve().parent.parent / "README.md"
BLOCK = re.compile(r"(<!-- toc:start[^>]*-->\n).*?(<!-- toc:end -->)", re.S)


def slug(title, seen):
    """The anchor GitHub gives a heading, with -1, -2 for repeats."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", title).replace("`", "")
    base = re.sub(r"[^\w\- ]", "", text.lower()).replace(" ", "-")
    count = seen.get(base, 0)
    seen[base] = count + 1
    return f"{base}-{count}" if count else base


def build(markdown):
    if not BLOCK.search(markdown):
        raise SystemExit("README.md has no toc:start and toc:end comments")
    seen, items, fenced = {}, [], False
    for line in markdown.splitlines():
        if line.startswith("```"):
            fenced = not fenced
        heading = None if fenced else re.match(r"(#{1,6}) +(.+?) *$", line)
        if not heading:
            continue
        level, title = len(heading[1]), heading[2]
        anchor = slug(title, seen)
        if level in (2, 3) and title != "Contents":
            items.append(f"{'  ' * (level - 2)}- [{title.replace('`', '')}](#{anchor})")
    body = "\n".join(items) + "\n"
    return BLOCK.sub(lambda m: m[1] + body + m[2], markdown)


if __name__ == "__main__":
    current = README.read_text(encoding="utf-8")
    updated = build(current)
    if "--check" in sys.argv:
        sys.exit(0 if updated == current else "README.md contents are out of date. Run: python3 scripts/readme_toc.py")
    if updated != current:
        README.write_text(updated, encoding="utf-8")
        print("README.md contents updated")
