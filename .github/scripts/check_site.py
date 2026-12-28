"""Check public entry pages for missing local assets and malformed JSON.

Run from any directory: python .github/scripts/check_site.py
This is a static check, not a browser test or a backend security audit.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import sys

ROOT = Path(__file__).resolve().parents[2]
PAGES = (
    "index.html", "lab/index.html", "lab.html", "research.html",
    "cognitive-science.html", "perception-science.html", "vision-science.html",
    "preview.html", "imagine-preview.html", "seem-guide.html", "vision-experiments.html",
    "future.html", "essays.html", "essay-admin.html",
    "about-chaewon.html", "app-map.html",
)
# A deployment-specific configuration can be absent in the repository.
# Public essays have fallback content; remote administration requires it.
OPTIONAL = {"essay-config.js"}
ATTRS = {
    "a": ("href",), "link": ("href",), "script": ("src",),
    "img": ("src",), "source": ("src",), "audio": ("src",),
    "video": ("src", "poster"), "iframe": ("src",),
}

class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        for name in ATTRS.get(tag, ()):
            value = values.get(name)
            if value:
                self.links.append((self.getpos()[0], value))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

def main():
    errors, warnings = [], []
    checked = 0
    for name in PAGES:
        page = ROOT / name
        if not page.is_file():
            errors.append(f"Missing entry page: {name}")
            continue
        parser = Links()
        parser.feed(page.read_text(encoding="utf-8-sig"))
        parser.close()
        for line, value in parser.links:
            if any(c in value for c in ("$", "{", "}", "<", ">")):
                continue
            try:
                url = urlsplit(value)
            except ValueError:
                errors.append(f"{name}:{line}: malformed URL {value}")
                continue
            if url.scheme or url.netloc or not url.path:
                continue
            path = unquote(url.path)
            target = ((ROOT / path.lstrip("/")) if path.startswith("/")
                      else (page.parent / path)).resolve()
            checked += 1
            try:
                relative = target.relative_to(ROOT).as_posix()
            except ValueError:
                errors.append(f"{name}:{line}: path outside site: {value}")
                continue
            if target.is_file() or (target / "index.html").is_file():
                continue
            message = f"{name}:{line}: missing local target {value}"
            if relative in OPTIONAL:
                warnings.append(message + " (deployment configuration)")
            else:
                errors.append(message)
    for name in ("taxonomy.json", "concepts.json"):
        try:
            json.loads((ROOT / name).read_text(encoding="utf-8-sig"))
        except (OSError, ValueError) as exc:
            errors.append(f"{name}: {exc}")
    for message in sorted(set(warnings)):
        print("WARNING:", message)
    for message in sorted(set(errors)):
        print("ERROR:", message)
    print(f"Checked {len(PAGES)} entry pages, {checked} local references and 2 JSON files.")
    print(f"{len(set(errors))} errors; {len(set(warnings))} warnings.")
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(main())
