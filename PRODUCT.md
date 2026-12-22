# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A person already browsing `mangalib.me`, `v2.shlib.life` or `hentailib.me` in Chrome. They may have dozens of tabs open, may stop a long download halfway, and want a file they can file away or open in a CBZ reader. They care about chapter boundaries, not dashboard decoration.

## Product Purpose

Lib Downloader is a Chrome MV3 extension that turns publicly visible chapters from MangaLib, SlashLib and HentaiLib into one local archive. It is a task tool, not a marketing site: the visitor opens it from a title or reader tab, picks chapters, and waits for one download.

Primary job: select chapters and translations, then receive **one archive** at the end — or a clearly marked partial archive if they press Stop.

## Positioning

A three-site, one-archive bridge: it runs from a title or reader tab, uses each site's public JSON API and an existing session token where the site allows it, and writes one local CBZ/ZIP. No server, proxy or account bypass.

## Operating Context

- Started while the reader already has `mangalib.me`, `v2.shlib.life` or `hentailib.me` open in Chrome; the extension opens its own loader tab.
- The source site tab may close after start, but staying open helps the API fallback (`fetch` in the site tab for origin, Referer, cookies).
- A long download can be stopped halfway and still produces a clearly marked partial archive from what was already downloaded.
- All interface copy and error messages are Russian.
- This is an **Operate** surface. Important states: idle / no title yet; loading the title and chapter list; title loaded with chapter list visible; downloading with overall and per-page progress; stopped with a partial archive; error (404, restricted/18+, network, CDN); suggestions when the exact title is unavailable; the same flow on three sites that share one API and differ only by `Site-Id` (1 / 2 / 4).

## Capabilities and Constraints

- Three site profiles: MangaLib (`Site-Id: 1`), SlashLib (`Site-Id: 2`), HentaiLib (`Site-Id: 4`); each with its own origin, API bases, CDN fallbacks and auth hosts.
- Public API only: `/manga/{slug}/chapters`, `/manga/{slug}`, `/manga/{slug}/chapter?number=…&volume=…[&branch_id=…]`, `/constants?fields[]=imageServers`.
- Form formats: one CBZ with folders per chapter (default), one CBZ flat, one ZIP of CBZs, CBZ per chapter, images, CBZ + images. ZIP is STORED with UTF-8 names and ZIP32 limits (65,535 entries / 4 GiB).
- Bearer token is read from the site tab's `localStorage` and sent only to the profile's `authHosts`; never stored in files or logged.
- Partial archive on Stop reindexes pages, marks incomplete chapters and keeps the already-downloaded work.
- MV3 constraints: CSP `script-src 'self'; style-src 'self'; font-src 'self'`, no network fonts/scripts, self-hosted IBM Plex fonts, bundled site logos.
- Must remain untouched across visual work: all existing behaviour, IDs, Russian copy, download formats, `Site-Id`/Bearer handling, partial-archive logic and offline/CSP constraints.
- Out of scope: bypassing login, paid access, DRM, captcha or age gates.

## Brand Commitments

- Names and domain usage: Lib Downloader — MangaLib / SlashLib / HentaiLib.
- Official site marks (`logos/mangalib.png`, `logos/slashlib.png`, `logos/hentailib.png`) are used only as identifiers of the active site; they belong to their respective sites.
- Russian-language interface copy stays in the product's own plain voice.

## Evidence on Hand

- Public API behaviour of the three sites, live-checked in README on 2026-11-03 (MangaLib, SlashLib) and 2026-11-07 (HentaiLib); the extension drives the real endpoints.
- Real UI states: chapter rows, counts, Site-Id/API docket, status, progress and log. Demo captures use sample chapter data; the page itself renders real state.
- Official site palettes and logos fetched 2026-12-22 (MangaLib `#ff9100`, SlashLib `#d81b60`, HentaiLib `#f44336`; light neutrals `#f2f2f3` / `#ffffff` / `#212529`).
- No invented testimonials, metrics, user counts, quotes or benchmark claims; do not add any.

## Product Principles

1. One archive at the end is the job; chapter boundaries, translations and partial results must always be legible.
2. Public access only, through the same API and session the reader already has; never bypass gates or leak tokens.
3. The interface belongs to the site it reads from: active site palette and logo, and it must read as a manga downloader for that site.
4. Scanning chapter numbers, volume, translation and status is the primary interaction; decoration must never slow it down.
5. Stop is safe: already downloaded work is preserved and clearly marked as partial.

## Accessibility & Inclusion

- Keyboard focus is visible; controls are at least 40px tall with 44px chapter rows; touch targets stay usable at phone widths.
- `prefers-reduced-motion` disables transitions; motion conveys state only.
- Body text and controls meet contrast on the light palette; closed chapters are quieted by colour, never opacity alone.
