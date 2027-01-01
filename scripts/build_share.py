#!/usr/bin/env python3
"""Build static share pages and Open Graph preview images for every Wire post."""

import hashlib
import html
import json
import re
import subprocess
import time
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SITE_URL = "https://sir-shaedy.github.io/sage-updates"
OG_DIR = ROOT / "assets" / "social"
POSTS_DIR = ROOT / "share"
SHORT_LINKS_JSON = ROOT / "short-links.json"
SHORT_LINKS_JS = ROOT / "short-links.js"

FONT_SERIF = "/usr/share/fonts/opentype/urw-base35/P052-Roman.otf"
FONT_SERIF_FALLBACK = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
FONT_SANS = "/usr/share/fonts/truetype/lato/Lato-Regular.ttf"
FONT_SANS_FALLBACK = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_MONO = "/usr/share/fonts/opentype/urw-base35/NimbusMonoPS-Regular.otf"
FONT_MONO_FALLBACK = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

INK = "#181a1d"
BODY = "#34383d"
MUTED = "#4f545b"
DIM = "#6d737a"
COPPER = "#a8552f"
COPPER_DEEP = "#7d3c20"
BACKGROUND = "#e9ebee"
LINE = "#b7bcc3"

W, H = 1200, 630
MARGIN = 76


def font(path, fallback, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.truetype(fallback, size)


def serif(size):
    return font(FONT_SERIF, FONT_SERIF_FALLBACK, size)


def sans(size):
    return font(FONT_SANS, FONT_SANS_FALLBACK, size)


def mono(size):
    return font(FONT_MONO, FONT_MONO_FALLBACK, size)


def plain(value):
    text = re.sub(r"<[^>]+>", " ", value or "")
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def wrap(draw, text, fnt, max_width):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = (current + " " + word).strip()
        if draw.textlength(candidate, font=fnt) <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit_lines(draw, text, fnt, max_width, max_lines):
    lines = wrap(draw, text, fnt, max_width)
    if len(lines) <= max_lines:
        return lines
    kept = lines[:max_lines]
    last = kept[-1]
    while last and draw.textlength(last + "...", font=fnt) > max_width:
        last = last.rsplit(" ", 1)[0] if " " in last else last[:-1]
    kept[-1] = last.rstrip() + "..."
    return kept


def format_date(value):
    try:
        return date.fromisoformat(value).strftime("%-d %b %Y")
    except Exception:
        return value or ""


def make_og(title, summary, category, published, out_path):
    img = Image.new("RGB", (W, H), BACKGROUND)
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse((790, -250, 1360, 320), fill=(168, 85, 47, 18))
    od.ellipse((930, 390, 1280, 740), fill=(24, 26, 29, 9))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(img)

    draw.rectangle((0, 0, 14, H), fill=COPPER)
    draw.line((MARGIN, 102, W - MARGIN, 102), fill=LINE, width=2)

    brand_font = mono(20)
    draw.rectangle((MARGIN, 55, MARGIN + 12, 67), fill=COPPER)
    draw.text((MARGIN + 23, 52), "THE SAGE UPDATES", font=brand_font, fill=COPPER_DEEP)

    tag_font = mono(18)
    tag = category.upper()
    tag_w = draw.textlength(tag, font=tag_font)
    tag_x0 = W - MARGIN - tag_w - 30
    draw.rounded_rectangle((tag_x0, 44, W - MARGIN, 80), radius=18, outline=LINE, width=2)
    draw.text((tag_x0 + 15, 52), tag, font=tag_font, fill=MUTED)

    usable = W - MARGIN * 2
    title_lines = []
    title_font = None
    for size in (78, 72, 66, 60, 54, 48):
        fnt = serif(size)
        lines = wrap(draw, title, fnt, usable)
        if len(lines) <= 4:
            title_lines, title_font = lines, fnt
            break
    if not title_lines:
        title_font = serif(44)
        title_lines = fit_lines(draw, title, title_font, usable, 4)

    y = 138
    line_height = int(title_font.size * 1.06)
    for line in title_lines:
        draw.text((MARGIN, y), line, font=title_font, fill=INK)
        y += line_height

    summary_font = sans(26)
    max_summary_lines = 3 if len(title_lines) <= 3 else 2
    summary_lines = fit_lines(draw, summary, summary_font, usable, max_summary_lines) if summary else []
    y += 22
    for line in summary_lines:
        draw.text((MARGIN, y), line, font=summary_font, fill=MUTED)
        y += 35

    draw.line((MARGIN, 548, W - MARGIN, 548), fill=LINE, width=2)
    foot_font = mono(19)
    draw.text((MARGIN, 570), "sir-shaedy.github.io/sage-updates", font=foot_font, fill=DIM)
    date_text = format_date(published)
    if date_text:
        date_w = draw.textlength(date_text, font=foot_font)
        draw.text((W - MARGIN - date_w, 570), date_text, font=foot_font, fill=DIM)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "PNG", optimize=True)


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


def esc(value):
    return html.escape(value or "", quote=True)


def build_share_page(post, posts_by_id):
    post_id = post["id"]
    title = post.get("title", "The Sage Updates")
    summary = plain(post.get("summary", ""))
    category = post.get("category", "The Wire")
    published = post.get("published") or post.get("date", "")
    updated = post.get("date") or published
    encoded_id = urllib.parse.quote(post_id, safe="")
    share_url = f"{SITE_URL}/share/{encoded_id}/"
    canonical = share_url
    image_url = f"{SITE_URL}/assets/social/{encoded_id}.png"
    redirect = f"../../#/wire/{encoded_id}"
    body_html = post.get("body", "")

    source_items = []
    for src in post.get("sources", []) or []:
        label = src.get("label") or "Source"
        href = src.get("url")
        if not href:
            href = "https://www.google.com/search?q=" + urllib.parse.quote(label + " " + title)
            label = label + " (web search)"
        source_items.append(
            f'<li><a href="{esc(href)}" target="_blank" rel="noopener">{esc(label)}</a></li>'
        )
    sources_html = (
        '<section><h2>Read more</h2><ul>' + "".join(source_items) + "</ul></section>"
        if source_items else ""
    )

    related_urls = []
    related_items = []
    for rid in post.get("related", []) or []:
        rel = posts_by_id.get(rid)
        if not rel:
            continue
        rel_url = f"{SITE_URL}/share/{urllib.parse.quote(rid, safe='')}/"
        related_urls.append(rel_url)
        related_items.append(
            f'<li><a href="{esc(rel_url)}">{esc(rel.get("title", rid))}</a></li>'
        )
    related_html = (
        '<section><h2>Related posts</h2><ul>' + "".join(related_items) + "</ul></section>"
        if related_items else ""
    )

    schema = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": title,
        "description": summary,
        "image": [image_url],
        "datePublished": published,
        "dateModified": updated,
        "mainEntityOfPage": {"@type": "WebPage", "@id": share_url},
        "articleSection": category,
        "relatedLink": related_urls or None,
        "author": {"@type": "Organization", "name": "The Sage Updates"},
        "publisher": {
            "@type": "Organization",
            "name": "The Sage Updates",
            "logo": {"@type": "ImageObject", "url": f"{SITE_URL}/sage-updates-logo.png"},
        },
    }
    if not related_urls:
        schema.pop("relatedLink", None)
    schema_json = json.dumps(schema, ensure_ascii=False).replace("</", "<\\/")

    doc = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)} | The Sage Updates</title>
  <meta name="description" content="{esc(summary)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="{esc(canonical)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="The Sage Updates">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(summary)}">
  <meta property="og:url" content="{esc(share_url)}">
  <meta property="og:image" content="{esc(image_url)}">
  <meta property="og:image:secure_url" content="{esc(image_url)}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{esc(title)}">
  <meta property="article:published_time" content="{esc(published)}">
  <meta property="article:modified_time" content="{esc(updated)}">
  <meta property="article:section" content="{esc(category)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{esc(title)}">
  <meta name="twitter:description" content="{esc(summary)}">
  <meta name="twitter:image" content="{esc(image_url)}">
  <meta name="twitter:image:src" content="{esc(image_url)}">
  <meta name="twitter:image:alt" content="{esc(title)}">
  <script type="application/ld+json">{schema_json}</script>
  <script>location.replace({json.dumps(redirect)});</script>
</head>
<body>
  <main style="max-width:760px;margin:0 auto;padding:32px 20px;font-family:Georgia,serif;line-height:1.65;color:#181a1d;">
    <article>
      <p style="font-family:monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7d3c20;">{esc(category)} &middot; {esc(format_date(published))}</p>
      <h1 style="font-size:2.4rem;line-height:1.08;margin:12px 0 16px;">{esc(title)}</h1>
      <p style="font-size:1.1rem;color:#4f545b;">{esc(summary)}</p>
      {body_html}
      {related_html}
      {sources_html}
      <p><a href="../..{esc(redirect[5:])}">Open this post on The Sage Updates</a></p>
    </article>
  </main>
</body>
</html>
"""
    out_dir = POSTS_DIR / post_id
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "index.html").write_text(doc, encoding="utf-8")


def write_sitemap(posts):
    today = date.today().isoformat()
    entries = [(f"{SITE_URL}/", today, "weekly", "1.0")]
    for post in posts:
        post_id = urllib.parse.quote(post["id"], safe="")
        lastmod = post.get("date") or post.get("published") or today
        entries.append((f"{SITE_URL}/share/{post_id}/", lastmod, "monthly", "0.8"))
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for loc, lastmod, changefreq, priority in entries:
        lines.append("  <url>")
        lines.append(f"    <loc>{xml_escape(loc)}</loc>")
        lines.append(f"    <lastmod>{xml_escape(lastmod)}</lastmod>")
        lines.append(f"    <changefreq>{changefreq}</changefreq>")
        lines.append(f"    <priority>{priority}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")


def update_asset_versions():
    index_path = ROOT / "index.html"
    doc = index_path.read_text(encoding="utf-8")
    for name in ("short-links.js", "data.js"):
        digest = hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:10]
        doc = re.sub(re.escape(name) + r'\?v=[^"]*', f"{name}?v={digest}", doc)
    index_path.write_text(doc, encoding="utf-8")


def write_robots():
    (ROOT / "robots.txt").write_text(
        "User-agent: *\nAllow: /\n\nSitemap: " + SITE_URL + "/sitemap.xml\n",
        encoding="utf-8",
    )


def load_short_cache():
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


def write_short_links(posts):
    cache = load_short_cache()
    mapping = {}
    for post in posts:
        post_id = post["id"]
        encoded_id = urllib.parse.quote(post_id, safe="")
        target = f"{SITE_URL}/share/{encoded_id}/"
        entry = cache.get(post_id)
        if not entry or entry.get("target") != target or not entry.get("short"):
            short = shorten_url(target)
            if short:
                entry = {"target": target, "short": short}
                cache[post_id] = entry
                time.sleep(0.25)
        if entry and entry.get("short"):
            mapping[post_id] = entry["short"]
    SHORT_LINKS_JSON.write_text(json.dumps(cache, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    SHORT_LINKS_JS.write_text(
        "window.SAGE_SHORT_LINKS = " + json.dumps(mapping, indent=2, sort_keys=True) + ";\n",
        encoding="utf-8",
    )
    print(f"Prepared {len(mapping)} short share links.")


def main():
    data = load_data()
    posts = sorted(data.get("wire", []), key=lambda p: p.get("id", ""))

    make_og(
        "Signals, not noise.",
        "Plain-English updates on post-quantum cryptography, Web3 hacks, bug bounties, and security research.",
        "THE WIRE",
        "2027-01-01",
        OG_DIR / "default.png",
    )

    posts_by_id = {p["id"]: p for p in posts}
    for post in posts:
        post_id = post["id"]
        make_og(
            plain(post.get("title", "")),
            plain(post.get("summary", "")),
            post.get("category", "The Wire"),
            post.get("published") or post.get("date", ""),
            OG_DIR / f"{post_id}.png",
        )
        build_share_page(post, posts_by_id)

    write_short_links(posts)
    write_sitemap(posts)
    write_robots()
    update_asset_versions()
    print(f"Built {len(posts)} share pages, {len(posts) + 1} OG images, sitemap.xml, and robots.txt.")


if __name__ == "__main__":
    main()
