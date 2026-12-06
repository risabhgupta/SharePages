# SharePages

Public hub for shareable research pages: trip plans, flight comparisons, product and option research. The live site is a static GitHub Pages site served from the root of `main`. There is no build step.

**Live site:** https://risabhgupta.github.io/SharePages/

## Pages

The home page reads [`pages.json`](pages.json) and renders one card per entry. Current pages:

| Page | Path |
| --- | --- |
| Delhi ↔ Bangkok round trip, 11–18 Dec 2026 | [`flights/del-bkk-dec-2026/`](flights/del-bkk-dec-2026/) |
| Job search dashboard (generated; do not edit by hand) | [`job-search/`](job-search/) |

## Repository layout

```
index.html                         Home. Cards come from pages.json
pages.json                         Manifest of research pages
404.html                           Unknown-address page
robots.txt                         Crawler rules (template is disallowed)
.nojekyll                          Disables Jekyll so every file is served as-is
assets/css/style.css               Shared stylesheet
assets/js/home.js                  Renders home cards from pages.json
assets/js/sort-table.js            Click-to-sort for comparison tables
assets/favicon.svg                 Tab icon
templates/page-template.html       Starting point for a new research page
flights/del-bkk-dec-2026/          First research page
```

## Add a page

1. Copy `templates/page-template.html` to `category/short-slug/index.html`. The flight note lives two folders down (`flights/del-bkk-dec-2026/`), and the template uses the same depth (`../../` back to the repo root). If you place a page only one folder down, change each `../../` to `../`.
2. Replace the title, meta description, canonical URL, and Open Graph tags. Keep the shared header, footer, and stylesheet so the back-to-home link stays consistent.
3. Write the note. Use `templates/page-template.html` and `assets/js/sort-table.js` when the page needs a comparison table. Put a machine-sortable number in `data-sort` on numeric cells (for example `data-sort="35033"`).
4. Add an object to the `pages` array in `pages.json`:

   ```json
   {
     "title": "Short page title",
     "href": "category/short-slug/",
     "category": "Flights",
     "summary": "One or two sentences a reader can scan from the home card.",
     "updated": "2026-12-06",
     "tags": ["topic"]
   }
   ```

   `href` must be a relative path with no URL scheme. Home sorts cards by `updated`, newest first.
5. Commit to `main`. GitHub Pages publishes that branch. Do not commit passenger names, passport numbers, dates of birth, email addresses, or phone numbers. Refer to a traveller only as “1 adult” (or the count you actually compared).

See [CONTRIBUTING.md](CONTRIBUTING.md) for the same steps in shorter form.

## Privacy

This repository is public, including its history. Research pages may name airlines, flight numbers, sites, prices, and dates. They must not name a person or carry a passport number, date of birth, email address, or phone number.
