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
- **Open decisions**: none; the user picked Site Catalog (light and calm, unmistakably a manga downloader for the site, with the active site's palette and logo).

## Direction contract

- **THESIS:** The downloader is the catalog page of the site the reader came from: a light, calm official-theme screen whose accent, tinted hero wash and logo switch to MangaLib, SlashLib or HentaiLib, and whose manga book mark, "Манга" label and volume/chapter/translation table make it unmistakably a manga downloader. It refuses the dark tracking dashboard, the retro print costume and the generic grey admin table with a blue primary.
- **OWN-WORLD:** Official lib.social light theme — `#f2f2f3` ground, white `#ffffff` panels, `#212529` ink, `#e5e5e5` hairlines, IBM Plex Sans 400/500/600 and Plex Mono 400/500 — plus one active-site accent (`#ff9100` MangaLib, `#d81b60` SlashLib, `#f44336` HentaiLib) with its official tinted wash (`#fff3e0`, `#ffe0ee`, `#ffcccc`) on the hero band and selected rows, and the site's bundled logo in the top docket.
- **STORY:** The reader sees their site's logo and colour first, recognizes a manga chapter catalog (book mark, "Манга", volume/chapter codes, translation teams), sees real chapter counts, picks rows, and presses the single accent action to receive one archive; Stop and refresh stay quiet beside it.
- **FIRST VIEWPORT:** A white 1180px top bar card with the LD mark, wordmark, subtitle, active site logo, `Сайт / Site-Id` and source link. Below, a white hero panel whose tinted wash holds the book mark, title "Санда", slug, the `Манга` chip and three 24px facts on the right (глав, доступно, закрыто), the source form row and the status line. Below it the workspace: chapters panel with the chapter toolbar, shared-grid table (48px rows, translation chips, accent-wash selected rows) and accent primary action on the left; settings, explanation and API host cards on the right. The primary action sits above the fold at 1280x800.
- **FORM:** Site Catalog, IMPECCABLE'S PICK (grounded candidate 1 of 7, chosen over the roll-assigned candidate 6 Chapter Table because the user said the roll direction was "too generic; the user should tell and understand that it's manga downloader for the website"; they asked for "Light and calm"), seed:6e23ae72727e7b3a; code-led, no comp.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
