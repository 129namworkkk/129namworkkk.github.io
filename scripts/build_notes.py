"""Build notes/index.json from the Markdown posts in notes/posts/.

Each post starts with a block like this, then the text of the post:

---
title: Paper title
authors: Author A, Author B
journal: Journal name
year: 2026
date: 2026-12-03          (the date you wrote the note; newest is shown first)
doi: 10.xxxx/xxxxx        (or leave empty)
link:                     (any other URL to the paper, or leave empty)
tags: Spatial, Cancer
summary: Two or three sentences shown on the homepage card.
---

Runs on GitHub Actions after every change in notes/posts (see .github/workflows/build-notes.yml).
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
POSTS = ROOT / "notes" / "posts"


def front_matter(text):
    lines = text.lstrip("﻿").splitlines()
    if not lines or lines[0].strip() != "---":
        return {}
    meta = {}
    for line in lines[1:]:
        if line.strip() == "---":
            break
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip().lower()] = v.strip()
    return meta


def main():
    notes = []
    for f in sorted(POSTS.glob("*.md")):
        m = front_matter(f.read_text(encoding="utf-8"))
        if not m.get("title"):
            print(f"skipped {f.name}: no 'title:' line at the top")
            continue
        notes.append({
            "slug": f.stem, "title": m["title"], "authors": m.get("authors", ""),
            "journal": m.get("journal", ""), "year": m.get("year", ""), "date": m.get("date", ""),
            "doi": m.get("doi", ""), "link": m.get("link", ""),
            "tags": [t.strip() for t in m.get("tags", "").split(",") if t.strip()],
            "summary": m.get("summary", ""),
        })
    notes.sort(key=lambda n: n["date"], reverse=True)
    out = ROOT / "notes" / "index.json"
    out.write_text(json.dumps(notes, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{len(notes)} notes written to notes/index.json")


if __name__ == "__main__":
    main()
