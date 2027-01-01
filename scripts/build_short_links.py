#!/usr/bin/env python3
"""Build short share links for every Wire post."""

import json
import subprocess
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE_URL = "https://sir-shaedy.github.io/sage-updates"
SHORT_LINKS_JSON = ROOT / "short-links.json"
SHORT_LINKS_JS = ROOT / "short-links.js"


def load_data():
    raw = subprocess.check_output(
        [
            "node",
            "-e",
            "global.window={};require('./data.js');process.stdout.write(JSON.stringify(window.SAGE_UPDATES_DATA));",
        ],
        cwd=str(ROOT),
    )
    return json.loads(raw.decode("utf-8"))


def load_cache():
    try:
        raw = json.loads(SHORT_LINKS_JSON.read_text(encoding="utf-8"))
        return raw if isinstance(raw, dict) else {}
    except Exception:
        return {}


def shorten_url(target):
    api = "https://is.gd/create.php?format=simple&url=" + urllib.parse.quote(target, safe="")
    try:
        req = urllib.request.Request(api, headers={"User-Agent": "Mozilla/5.0"})
        short = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore").strip()
        if short.startswith("https://is.gd/"):
            return short
        print("Shortener returned an unexpected response:", short[:120])
    except Exception as exc:
        print("Shortener unavailable:", exc)
    return None


def main():
    data = load_data()
    posts = sorted(data.get("wire", []), key=lambda p: p.get("id", ""))
    cache = load_cache()
    mapping = {}
    created = 0
    for post in posts:
        post_id = post["id"]
        encoded_id = urllib.parse.quote(post_id, safe="")
        target = f"{SITE_URL}/#/wire/{encoded_id}"
        entry = cache.get(post_id)
        if not entry or entry.get("target") != target or not entry.get("short"):
            short = shorten_url(target)
            if short:
                entry = {"target": target, "short": short}
                cache[post_id] = entry
                created += 1
                time.sleep(0.25)
        if entry and entry.get("short"):
            mapping[post_id] = entry["short"]
    SHORT_LINKS_JSON.write_text(json.dumps(cache, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    SHORT_LINKS_JS.write_text(
        "window.SAGE_SHORT_LINKS = " + json.dumps(mapping, indent=2, sort_keys=True) + ";\n",
        encoding="utf-8",
    )
    print(f"Prepared {len(mapping)} short share links ({created} new).")


if __name__ == "__main__":
    main()
