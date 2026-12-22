# Lib Downloader — product truth

## What it is

A Chrome MV3 extension that turns publicly visible chapters from MangaLib, SlashLib and HentaiLib into one local archive. It is a task tool, not a marketing site: the visitor opens it from a title/reader tab, picks chapters, and waits for one download.

## Audience and real scene

A person already browsing `mangalib.me`, `v2.shlib.life` or `hentailib.me` in Chrome. They may have dozens of tabs open, may stop a long download halfway, and want a file they can file away or open in a CBZ reader. They care about chapter boundaries, not dashboard decoration.

## Primary job

Select chapters and translations, then receive **one archive** at the end — or a clearly marked partial archive if they press Stop.

## Modes and states

This is an **Operate** surface. Important states:

- idle / no title yet;
- loading the title and chapter list;
- title loaded, chapter list visible;
- downloading, with overall and per-page progress;
- stopped, with a partial archive;
- error: 404, restricted/18+, network, CDN;
- suggestions when the exact title is unavailable;
- the same flow on three sites that share one API and differ only by `Site-Id` (1 / 2 / 4).

## Must remain untouched

All existing behaviour, IDs, Russian copy, download formats, `Site-Id`/Bearer handling, partial-archive logic, and offline/CSP constraints. The redesign replaces only the visual world.

## Success looks like

A modern manga-tool screen that already feels like the site the visitor came from: official dark palette, the site's own accent colour and logo, a chapter matrix and real counts at a glance, and a dense chapter table that stays the working centre. No retro print costume, no generic SaaS admin, no fan-page decoration.

## What would feel wrong

A grey stock admin table with an unrelated blue primary, a retro print or stationery skin, a manga fan-page costume, flashy motion, or any redesign that slows down scanning chapter numbers, statuses and progress.
