# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Static HTML website for GarageTech Moldova — a B2B equipment catalog selling Hunter, MAHA, and CEEGOS automotive workshop equipment. No build system, no package manager, no framework.

## Deployment

Deployed via cPanel Git integration (`.cpanel.yml`). The deploy copies files directly to `/home3/garagete/public_html/`. Push to `main` triggers deployment.

## Site structure

- `/index.html`, `/hunter.html`, `/maha.html`, `/ceegos.html` — main pages in Russian
- `/ro/` — Romanian mirror of all pages (same structure, `lang="ro"`, asset paths prefixed with `../`)
- `/hunter/` — individual Hunter product pages
- `/maha/` — individual MAHA product pages
- `/assets/` — shared CSS and JS

## Bilingual approach

The site is bilingual (Russian / Romanian). Two strategies are used together:

1. **Separate pages**: root pages (`lang="ru"`) and `/ro/` pages (`lang="ro"`) are independent HTML files. The language switcher (`<div class="gt-switch">`) links between them.
2. **Inline `data-ru` / `data-ro` attributes**: some elements carry both translations; `app.js:updateLanguage()` swaps text at runtime when the toggle is used on single-page sections.

Product pages under `/hunter/` and `/maha/` are Russian-only (no `/ro/` counterparts).

## Key JavaScript files

| File | Role |
|---|---|
| `assets/site-config.js` | Exports `window.GT_CONFIG` — contact info, EUR→MDL rate, GA ID |
| `assets/app.js` | i18n toggle, ROI calculator, WhatsApp lead generation, contact form |
| `assets/analytics.js` | Google Analytics with GDPR consent banner; fires only if `GT_CONFIG.gaId` matches `/^G-[A-Z0-9]+$/` |
| `assets/graphite/search.js` | Homepage search widget; reads `window.gtCatalog` |
| `assets/graphite/search-ru.js` / `search-ro.js` | Catalog data arrays for homepage search |
| `assets/hunter-catalog.js` | In-page search for `hunter.html` |
| `assets/maha-catalog.js` | In-page search for `maha.html` |
| `assets/ceegos-catalog.js` | In-page search for `ceegos.html` |

## Configuration

All contact info and site settings live in `assets/site-config.js`. To enable Google Analytics, set a valid `gaId` (format `G-XXXXXXXXXX`). The `eurToMdl` rate is used by the ROI calculator in `app.js`.

## Sitemap and SEO

`sitemap.xml` and `robots.txt` are maintained manually. When adding or removing product pages, update `sitemap.xml` accordingly. Each page includes `<link rel="canonical">` and `hreflang` alternates for RU/RO.

## Security headers

`_headers` (Cloudflare/Netlify format) defines CSP and other security headers. If adding new external scripts or fonts, update the `Content-Security-Policy` in `_headers` to allow the new source.
