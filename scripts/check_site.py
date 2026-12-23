"""Fails when a page in the built site points to a local file that isn't in it.

Usage: python3 scripts/check_site.py _site
"""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

HOST = "parentrecap.com"
# The page shows a picture instead while this video doesn't exist
OPTIONAL = {"homework-sidekick/media/promo.mp4"}


def missing(site: Path) -> list[str]:
    found = set()
    for page in sorted(site.rglob("*.html")):
        here = f"https://{HOST}/{page.relative_to(site).as_posix()}"
        for link in re.findall(r"""\b(?:src|href)=["']([^"'<>${}\\]+)["']""", page.read_text(encoding="utf-8")):
            url = urlsplit(urljoin(here, link))
            if url.scheme not in ("http", "https") or url.hostname != HOST:
                continue
            target = site / unquote(url.path).lstrip("/")
            if unquote(url.path).lstrip("/") in OPTIONAL:
                continue
            if not (target.is_file() or (target / "index.html").is_file()):
                found.add(f"{page.relative_to(site)}: {link}")
    return sorted(found)


if __name__ == "__main__":
    gone = missing(Path(sys.argv[1]))
    print("\n".join(gone) if gone else "every local link and file is in the site")
    sys.exit(bool(gone))
