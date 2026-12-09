"""Refresh the "Latest writing" lists from the Medium and Substack feeds.

Runs every day on GitHub (see .github/workflows/update-articles.yml).
It writes articles.json, which the page reads, and saves a small copy of
each article's cover image in images/articles/.

If a feed can't be reached, that list is left exactly as it was.
"""

import html
import io
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image, ImageOps

FEEDS = {
    "medium": "https://medium.com/feed/@patrickdavidcunliffe",
    "substack": "https://patrickdavidcunliffe.substack.com/feed",
}
HOW_MANY = 5
IMAGE_SIZE = (480, 360)  # 4:3, about 3x the size it's shown at

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "articles.json"
IMAGE_DIR = ROOT / "images" / "articles"
USER_AGENT = "Mozilla/5.0 (compatible; link-in-bio-updater)"


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read()


def clean(text):
    text = html.unescape(re.sub(r"<[^>]+>", "", text or ""))
    return re.sub(r"\s+", " ", text).strip()


def slug_from(url):
    path = url.split("?")[0].rstrip("/").rsplit("/", 1)[-1]
    return re.sub(r"[^a-z0-9-]", "", path.lower())[:80] or "article"


def medium_items(root):
    for item in root.iter("item"):
        description = item.findtext("description") or ""
        snippet = re.search(r'medium-feed-snippet">(.*?)</p>', description, re.S)
        image = re.search(r'<img[^>]+src="([^"]+)"', description)
        image_url = image.group(1) if image else None
        if image_url:
            # Ask Medium for a sensible size instead of the full original
            image_url = re.sub(r"/max/\d+/", "/max/960/", image_url)
        yield {
            "title": clean(item.findtext("title")),
            "description": clean(snippet.group(1)) if snippet else "",
            "href": (item.findtext("link") or "").split("?")[0],
            "image_source": image_url,
        }


def substack_items(root):
    for item in root.iter("item"):
        enclosure = item.find("enclosure")
        yield {
            "title": clean(item.findtext("title")),
            "description": clean(item.findtext("description")),
            "href": (item.findtext("link") or "").split("?")[0],
            "image_source": enclosure.get("url") if enclosure is not None else None,
        }


def save_image(source_url, name):
    """Download, crop to 4:3 and save as WebP. Returns the site path or None."""
    if not source_url:
        return None
    target = IMAGE_DIR / f"{name}.webp"
    if target.exists():
        return f"images/articles/{target.name}"
    try:
        picture = Image.open(io.BytesIO(fetch(source_url)))
        picture = ImageOps.exif_transpose(picture).convert("RGB")
        picture = ImageOps.fit(picture, IMAGE_SIZE, Image.LANCZOS)
        IMAGE_DIR.mkdir(parents=True, exist_ok=True)
        picture.save(target, "WEBP", quality=82, method=6)
        return f"images/articles/{target.name}"
    except Exception as error:  # a broken image shouldn't stop the update
        print(f"  could not save image for {name}: {error}")
        return None


def main():
    current = json.loads(DATA_FILE.read_text()) if DATA_FILE.exists() else {}
    updated = dict(current)
    parsers = {"medium": medium_items, "substack": substack_items}

    for platform, url in FEEDS.items():
        print(f"{platform}: {url}")
        try:
            root = ET.fromstring(fetch(url))
            items = [i for i in parsers[platform](root) if i["title"] and i["href"]][:HOW_MANY]
        except Exception as error:
            print(f"  feed unavailable, keeping the current list ({error})")
            continue
        if not items:
            print("  feed had no articles, keeping the current list")
            continue

        articles = []
        for item in items:
            name = f"{platform}-{slug_from(item['href'])}"
            articles.append({
                "title": item["title"],
                "description": item["description"],
                "href": item["href"],
                "image": save_image(item["image_source"], name),
            })
            print(f"  - {item['title']}")
        updated[platform] = articles

    # Remove cover images that are no longer used
    in_use = {a["image"] for lst in updated.values() for a in lst if a.get("image")}
    if IMAGE_DIR.exists():
        for file in IMAGE_DIR.glob("*.webp"):
            if f"images/articles/{file.name}" not in in_use:
                file.unlink()
                print(f"removed old image {file.name}")

    DATA_FILE.write_text(json.dumps(updated, indent=2, ensure_ascii=False) + "\n")
    print("articles.json is up to date")


if __name__ == "__main__":
    sys.exit(main())
