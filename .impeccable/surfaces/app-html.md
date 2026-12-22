---
version: 1
slug: "app-html"
primary_target: "app.html"
related_targets: []
---

# Surface brief — app.html

- **Scope**: Chrome MV3 extension options/loader screen `app.html` + `app.css`; replacement visual world, same product.
- **Mode**: Operate.
- **Audience**: a Chrome user already reading MangaLib / SlashLib / HentaiLib who wants selected chapters in one archive.
- **Job**: paste or detect a title, select chapters and translations, start, stop if needed, receive one archive.
- **Proof / content**: real chapter rows, counts, Site-Id/API, status, progress and log. No invented data.
- **Constraints**: MV3 CSP, no network fonts/scripts, all existing IDs, behaviour, Russian copy, download formats, Site-Id/Bearer handling, partial-archive logic and offline preview preserved.
- **Open decisions**: none; the user chose Tracking Entry on the decision page and steered to the active site's palette plus a logo.

## Direction contract

- **THESIS:** The downloader wears the skin of the site it is reading from: a dark tracking entry whose accent and logo switch to MangaLib orange, SlashLib pink or HentaiLib red. The category default it refuses is the neutral grey admin table with a stock blue primary.
- **OWN-WORLD:** Official lib.social dark neutrals (#0a0a0a ground, #1c1c1e and #252527 panels, #2c2c2e hairlines, #f5f5f7 ink, #8a8a8e muted) plus one active-site accent (#ff9100 / #d81b60 / #f44336); bright IBM Plex Sans and tabular Plex Mono; rounded 10px panels, filled matrix cells, proportional count bars, pill facts, and the site's own logo in the context docket.
- **STORY:** The reader sees which site they are pulling from before anything else, sees how many chapters exist, are open, closed and selected, then scans the chapter table, picks rows, and presses the single accent action to get one archive; Stop stands apart by a fixed gap.
- **FIRST VIEWPORT:** A 58px top bar with the Lib Downloader mark and wordmark, the site logo and Site-Id, API host and source link. Below, a full-width dark hero panel: title, slug and three fact pills on the left; an 8-cell chapter matrix and three large real counts on the right. The chapter table panel starts directly under it; the primary action is the accent-filled button at the bottom of that panel, above the fold at 1280x800.
- **FORM:** Tracking entry, 6th of 7 grounded directions, seed:6766e1573f5bd929; raised by the five declined challengers (inverted selected cells, isolated destructive action, shared baseline, struck-through closed rows, proportional count bars).
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
