# The Sage Updates

A light, mobile-friendly Web3 intelligence interface from Sage.

- **The Wire** (`#/wire`, default view): plain-English posts in four categories:
  PQC Updates, Bug Bounty Updates, Research, and X Updates. Posts have priority
  badges (`critical`, `important`, `standard`), upload and original posting
  dates, a priority filter, full article pages, and source buttons. Sorting is
  latest first, then priority.
- **Hacks ledger** (`#/hacks`): hand-curated incidents from 2027 onward. SVG
  chart (cumulative losses, monthly losses, incidents), KPIs, filters (search,
  sector, cause, audit status, chain, sort), year selector, table, and detail
  modal with source and report links.
- **Top ticker**: scrolling update bar above the header on every view.
- **Likes**: each post has a Like button. Counts are stored with the free Abacus counter API (`abacus.jasoncameron.dev`), so they are shared across visitors; a browser remembers its own like in `localStorage` so one visitor cannot like the same post twice.
- Theme: cool light stone background with copper accents and a recolored Sage
  owl logo.

## Run

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Files

- `index.html`: shell, ticker, header, footer, modal container
- `styles.css`: theme, responsive layouts
- `app.js`: router, SVG chart, filters, modal, Wire list/post views
- `data.js`: curated hacks, Wire posts, categories, ticker
- `sage-updates-logo.png`: recolored Sage owl logo

## Adding a curated hack (2027+)

Edit `data.js` and add an object to `hacks`:

```js
{
  date: "2027-01-02",           // YYYY-MM-DD, GMT+1
  project: "Project name",
  chain: ["Ethereum"],          // or "Ethereum"
  amount: 2500000,              // USD
  sector: "DeFi",               // CEX | DeFi | Mainnet | Bridge | Wallet
  cause: "Reentrancy",
  technique: "Callback before state update",
  audited: "yes",               // "yes" | "no" | "partial" | "unknown"
  auditor: "Trail of Bits",
  report: "https://link-to-report-or-postmortem",
  source: "SlowMist",
  sourceUrl: "https://hacked.slowmist.io/",
  notes: "Short plain-English summary."
}
```

Hacks before 2027 are ignored by `MIN_YEAR` in `app.js`. The year selector
supports multiple years for future 2026 comparisons.

## Adding a Wire post

Add an object to `wire` in `data.js` with `id`, `date` (upload date),
`published` (original posting date), `priority` (`critical` | `important` |
`standard`), `category`, `title`, `summary`, `sources` (array of
`{label, url}`; empty `url` falls back to a Google search), and `body` (HTML).
Categories live in `wireCategories`.

## Short share links

After adding or editing Wire posts, rebuild the short link map:

```bash
python3 scripts/build_short_links.py
```

This uses Node to read `data.js`, creates short `is.gd` links to each post's
`#/wire/<id>` URL, caches mappings in `short-links.json`, and writes
`short-links.js`. The Share button uses those short links and falls back to the
direct hash URL if a mapping is missing. Commit the generated files with the
post.

## GitHub Pages

The site is static. Publish the repository root with GitHub Pages from the
`main` branch.
