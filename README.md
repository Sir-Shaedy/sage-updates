# The Sage Updates

A lightweight, mobile-friendly Web3 intelligence site covering post-quantum
cryptography, bug bounty and incident response news, security research, and a
curated ledger of 2027 hacks.

Live site: https://sir-shaedy.github.io/sage-updates/

## Features

### The Wire

- Plain-English posts in four categories: **PQC Updates**, **Bug Bounty
  Updates**, **Research**, and **X Updates**.
- Priority badges (`critical`, `important`, `standard`) with category and
  priority filters.
- Search box matching post titles, summaries, categories, sources, and article
  text.
- Latest-first sorting, full article pages, source links, and previous/next
  navigation.
- Read tracking stored in `localStorage`: opened posts are marked as read with
  a muted card treatment and a **Read** badge.
- Shared like counts through the Abacus counter API, with a local guard so a
  browser can like a post once.
- Share button copying a short link to the clipboard for pasting into social
  platforms and chats.

### Hacks ledger

- Hand-curated incidents from 2027 onward.
- Summary KPIs, SVG charts for cumulative losses, monthly losses, and incident
  counts.
- Filters for search, sector, root cause, audit status, chain, and sort order,
  plus a year selector.
- Incident table with detail modal, audit details, source links, and report
  links.

### Interface

- Scrolling update ticker above the header.
- Light stone theme with copper accents and a recolored Sage owl logo.
- Responsive navigation, mobile menu, and mobile footer layout.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page shell, header, ticker, footer, and modal container |
| `styles.css` | Theme and responsive styles |
| `app.js` | Router, Wire views, Hacks ledger, charts, filters, modal, likes, read state, and sharing |
| `data.js` | Wire posts, curated hacks, categories, sectors, and ticker items |
| `sage-updates-logo.png` | Site logo and favicon |
| `scripts/build_share.py` | Generates static share pages, preview images, and short links |
| `share/` | Generated per-post share pages with Open Graph and Twitter metadata |
| `assets/social/` | Generated 1200x630 preview images |
| `short-links.js` | Generated post ID to short URL mapping |
| `short-links.json` | Generated short link cache |
| `robots.txt` | Generated crawler policy and sitemap reference |
| `sitemap.xml` | Generated sitemap for the home page and Wire share pages |
| `README.md` | Project documentation |

## Local development

Serve the repository root with any static file server:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

The site has no build step for normal rendering. All content is loaded from
`data.js` in the browser.

## Content maintenance

### Adding a Wire post

Add an object to the `wire` array in `data.js`:

```js
{
  id: "unique-post-id",
  priority: "important",        // "critical" | "important" | "standard"
  date: "2027-01-01",           // upload date, YYYY-MM-DD
  published: "2026-12-31",      // original publication date, YYYY-MM-DD
  updated: "2027-01-01T20:45:00Z", // optional update timestamp; puts the post at the top
  category: "Research",         // must match an entry in wireCategories
  title: "Post title",
  summary: "Short plain-English summary for cards and previews.",
  sources: [
    { label: "Source name", url: "https://example.com/source" }
  ],
  related: ["related-post-id"],   // optional IDs of related Wire posts
  body: `
    <p>Article HTML goes here.</p>
  `
}
```

A source without a `url` falls back to a Google search link. The
`wireCategories` array controls the category filter. Posts are sorted by
`updated` when present, otherwise by `date`; posts sharing the same date fall
back to their order in `wire`, with later entries first. Append new posts so
the latest update appears at the top, then original publication date and
priority break any remaining ties. Use `related` to link
follow-ups and earlier coverage in both directions, and add a short update
paragraph to the older post when a new development arrives.

### Adding a hack

Add an object to the `hacks` array in `data.js`:

```js
{
  date: "2027-01-02",           // YYYY-MM-DD, GMT+1
  project: "Project name",
  chain: ["Ethereum"],          // or a single chain string
  amount: 2500000,              // USD
  sector: "DeFi",               // CEX | DeFi | Mainnet | Bridge | Wallet
  cause: "Reentrancy",
  technique: "Callback before state update",
  audited: "yes",               // "yes" | "no" | "partial" | "unknown"
  auditor: "Audit firm",
  report: "https://link-to-report-or-postmortem",
  source: "Source name",
  sourceUrl: "https://source.example/incident",
  notes: "Short plain-English summary."
}
```

Entries before 2027 are ignored by `MIN_YEAR` in `app.js`. The year selector
can include additional years when ledger data is available for them.

### Rebuilding share assets

After adding or editing Wire posts, regenerate the static share pages, preview
images, and short links:

```bash
python3 scripts/build_share.py
```

The script uses Node to read `data.js` and Pillow to generate:

- Branded 1200x630 Open Graph and Twitter preview cards under `assets/social/`.
- Static share pages under `share/<post-id>/` with per-post metadata and a
  redirect to the matching `#/wire/<post-id>` route.
- Short `is.gd` links cached in `short-links.json` and exposed through
  `short-links.js`.
- `sitemap.xml` and `robots.txt` for search engines.

Each static share page also includes the full article HTML for crawlers,
NewsArticle JSON-LD, canonical metadata, and a script redirect to the in-app
`#/wire/<post-id>` view. The Share button copies the short link when available
and falls back to the static share page URL. Commit the generated files together
with the content change.

## Deployment

The site is fully static and published with GitHub Pages from the `main` branch
at the repository root. Push changes to `main`; no separate build command is
required beyond regenerating share assets when Wire posts change.
