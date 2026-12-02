"""Pull the paper-note posts from Google Docs into the site.

Each entry in notes/sources.json points at a Google Doc. The doc starts with lines such as
"Title: ...", "Authors: ...", "Journal: ...", "Year: ...", "DOI: ...", "Link: ...", "Tags: ...",
"Summary: ...", then a line "---", then the post itself.

The docs must be shared as "Anyone with the link can view". If a doc cannot be read, its previous
version on the site is kept. Writes notes/index.json and notes/posts/<slug>.md.
Runs on GitHub Actions (see .github/workflows/sync-notes.yml); needs only the Python standard library.
"""
import datetime, hashlib, html, json, pathlib, re, sys, urllib.request
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
NOTES = ROOT / "notes"
FIELDS = ["title", "authors", "journal", "year", "doi", "link", "tags", "summary"]
ESC = re.compile(r"\\([\\`*_{}\[\]()#+\-.!>~|])")


def fetch(doc_id, fmt):
    url = f"https://docs.google.com/document/d/{doc_id}/export?format={fmt}"
    req = urllib.request.Request(url, headers={"User-Agent": "portfolio-sync"})
    with urllib.request.urlopen(req, timeout=60) as r:
        ctype = r.headers.get("Content-Type", "")
        text = r.read().decode("utf-8", "replace")
    # A doc that is not shared publicly answers with a Google sign-in page.
    if "accounts.google.com" in text[:5000] and "<html" in text[:500].lower():
        raise PermissionError("doc is not shared as 'Anyone with the link'")
    return text, ctype


class HtmlToMd(HTMLParser):
    """Small fallback converter used only if the Markdown export is unavailable."""
    def __init__(self):
        super().__init__(); self.out = []; self.buf = ""; self.prefix = ""; self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in ("style", "script", "title"): self.skip += 1
        elif tag in ("h1", "h2", "h3"): self.flush(); self.prefix = "#" * int(tag[1]) + " "
        elif tag in ("p", "li", "div"): self.flush(); self.prefix = "- " if tag == "li" else ""
        elif tag == "br": self.buf += "\n"
    def handle_endtag(self, tag):
        if tag in ("style", "script", "title"): self.skip -= 1
        elif tag in ("h1", "h2", "h3", "p", "li", "div"): self.flush()
    def handle_data(self, data):
        if not self.skip: self.buf += data
    def flush(self):
        t = " ".join(self.buf.split())
        if t: self.out.append(self.prefix + t)
        self.buf = ""; self.prefix = ""


def parse(md):
    lines = md.replace("\r\n", "\n").split("\n")
    meta, body_start = {}, None
    for i, raw in enumerate(lines):
        line = ESC.sub(r"\1", raw).replace("**", "").replace("__", "").strip()
        if re.fullmatch(r"-{3,}|\*{3,}|_{3,}", line):
            body_start = i + 1
            break
        m = re.match(r"^(%s)\s*:\s*(.*)$" % "|".join(FIELDS), line, re.I)
        if m:
            meta[m.group(1).lower()] = m.group(2).strip()
    if body_start is None or not meta.get("title"):
        raise ValueError("could not find the 'Title:' lines and the '---' separator")
    body = "\n".join(lines[body_start:]).strip()
    # Docs exports headings as "## **Heading**"; keep them plain.
    body = re.sub(r"^(#{1,6})\s*\*\*(.+?)\*\*\s*$", r"\1 \2", body, flags=re.M)
    return meta, body + "\n"


def main():
    sources = json.loads((NOTES / "sources.json").read_text())
    index_path = NOTES / "index.json"
    old = {p["slug"]: p for p in json.loads(index_path.read_text())} if index_path.exists() else {}
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
    out, problems = [], []
    for src in sources:
        slug = src["slug"]
        try:
            try:
                text, _ = fetch(src["doc"], "md")
            except PermissionError:
                raise
            except Exception:
                raw, _ = fetch(src["doc"], "html")
                conv = HtmlToMd(); conv.feed(raw); conv.flush(); text = "\n\n".join(conv.out)
            meta, body = parse(text)
        except Exception as e:  # keep the old copy and carry on
            problems.append(f"{slug}: {e}")
            if slug in old:
                out.append(old[slug])
            continue
        tags = [t.strip() for t in meta.get("tags", "").split(",") if t.strip()]
        entry = {"slug": slug, "doc": src["doc"], "title": meta.get("title", ""), "authors": meta.get("authors", ""),
                 "journal": meta.get("journal", ""), "year": meta.get("year", ""), "doi": meta.get("doi", ""),
                 "link": meta.get("link", ""), "tags": tags, "summary": meta.get("summary", "")}
        digest = hashlib.sha256((json.dumps(entry, sort_keys=True) + body).encode()).hexdigest()[:16]
        prev = old.get(slug, {})
        entry["hash"] = digest
        entry["updated"] = prev.get("updated", now) if prev.get("hash") == digest else now
        (NOTES / "posts" / f"{slug}.md").write_text(body)
        out.append(entry)
    index_path.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    for p in problems:
        print("WARNING", p, file=sys.stderr)
    print(f"synced {len(out) - len(problems)} of {len(sources)} notes")


if __name__ == "__main__":
    main()
