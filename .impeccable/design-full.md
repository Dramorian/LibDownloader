---
name: Lib Downloader
description: Dark Tracking Entry operate screen for MangaLib, SlashLib and HentaiLib chapter downloads; the accent and logo follow the site being read.
colors:
  ground: "#0a0a0a"
  panel: "#1c1c1e"
  panel-2: "#252527"
  panel-3: "#303032"
  ink: "#f5f5f7"
  muted: "#8a8a8e"
  muted-2: "#a1a1a6"
  rule: "#2c2c2e"
  rule-2: "#3a3a3c"
  rule-hover: "#4a4a4f"
  accent: "#ff9100"
  accent-text: "#ff9100"
  accent-fill: "#ff9100"
  accent-deep: "#f57c00"
  accent-ink: "#1a1206"
  danger: "#ff6961"
typography:
  display:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
  mono:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.3
  stat:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
rounded:
  card: "10px"
  control: "6px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.accent-fill}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 14px"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.accent-ink}"
  button-secondary:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 14px"
  button-secondary-hover:
    backgroundColor: "{colors.panel-3}"
    textColor: "{colors.ink}"
  button-subtle:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    height: "40px"
  button-subtle-hover:
    textColor: "{colors.accent-text}"
  text-input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 11px"
  text-input-hover:
    backgroundColor: "{colors.panel-3}"
  chip:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
  topbar:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    height: "58px"
  status-error:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.danger}"
    rounded: "{rounded.control}"
---

# Design System: Lib Downloader

## Overview

**Creative North Star: "Tracking Entry"**

Lib Downloader is an Operate screen: a dark manga-tracking entry that a reader opens from the site they are already browsing. It uses the neutrals of the official lib.social dark theme and the accent and logo of the site being read (MangaLib orange, SlashLib pink, HentaiLib red), so the tool reads as part of that site rather than as a separate admin panel.

It is a working ledger, not a dashboard. The hero states which title and which site are active, how many chapters exist, and how many are open, closed and selected. The chapter table is the working centre. One accent-filled action produces the archive, and Stop sits apart behind a fixed gap so the destructive action is never next to the primary one by accident.

Rejected on purpose: the neutral grey admin table with a stock blue primary, retro print or stationery costume, fan-page decoration, and flashy or page-load motion.

**Key Characteristics:**
- Official dark neutrals (ground, panel, panel-2, panel-3) separated by hairlines; no shadows.
- One accent per site, applied only through tokens; surfaces, type and layout are identical across the three sites.
- Real data only: chapter rows, counts, Site-Id, API host, status and log.
- Tabular numerals; IBM Plex Sans for the interface, IBM Plex Mono for chapter numbers and the slug.
- State-only motion: 120ms colour and transform steps, none on load.

## Colors

Neutrals come from the official dark theme; accents come from each site's own primary. The default root is MangaLib. `:root[data-site="slash"]` and `:root[data-site="hentai"]` override only the five accent tokens. The `:root` block defines 16 colour tokens.

### Neutral
- **Ground** (`--ground`, #0a0a0a): the page background.
- **Panel** (`--panel`, #1c1c1e): panels, the top bar and the chapter list surface. Muted text on it is 4.95:1.
- **Panel 2** (`--panel-2`, #252527): inputs, secondary buttons, pills, the chapter badge and matrix cells.
- **Panel 3** (`--panel-3`, #303032): hover fills and the progress track.
- **Ink** (`--ink`, #f5f5f7): primary text (17.9:1 on ground).
- **Muted** (`--muted`, #8a8a8e): secondary text on ground and panel.
- **Muted 2** (`--muted-2`, #a1a1a6): secondary text on panel-2 (5.95:1), placeholders and field labels.
- **Rule** (`--rule`, #2c2c2e), **Rule 2** (`--rule-2`, #3a3a3c), **Rule hover** (`--rule-hover`, #4a4a4f): hairlines, control borders and hovered control borders.

### Accent (switched by site)
- **Accent** (`--accent`): brand-mark border, accent-pill border, selection tint. MangaLib #ff9100, SlashLib #d81b60, HentaiLib #f44336.
- **Accent Text** (`--accent-text`): links, focus rings, step numbers, success status and log lines. #ff9100, #f06292, #ff8a80 (7.54, 5.56, 7.45:1 on panel).
- **Accent Fill** (`--accent-fill`): the primary button, selected matrix cells, checkboxes and progress values. #ff9100, #d81b60, #d32f2f.
- **Accent Deep** (`--accent-deep`): primary hover. #f57c00, #c2185b, #b71c1c.
- **Accent Ink** (`--accent-ink`): text on the accent fill. #1a1206, #ffffff, #ffffff (8.21, 4.95, 4.98:1).

### Status
- **Danger** (`--danger`, #ff6961): error status and error log lines (6.03:1 on panel).

### Named Rules
**The Site Skin Rule.** Only the five accent tokens and the `#site-logo` image change between MangaLib, SlashLib and HentaiLib. `app.js` sets `document.documentElement.dataset.site` from the detected site and swaps the logo between `logos/mangalib.png`, `logos/slashlib.png` and `logos/hentailib.png`.

## Typography

**Display / Body / Label-Mono Fonts:** IBM Plex Sans (`--font-body`, fallback `system-ui, sans-serif`) for headings, body, labels and buttons; IBM Plex Mono (`--font-mono`, fallback `ui-monospace, monospace`) for chapter numbers, the title slug, suggestion metadata and the step counters, never for prose. Both are self-hosted from `fonts/fonts.css` under the OFL: 15 `@font-face` blocks, Cyrillic, Latin and latin-ext subsets only, covering five faces (Sans 400, 500, 600; Mono 400, 500).

### Hierarchy
- **Display** (`#title-name`; 30px, 600, 1.05, -0.02em): the title only.
- **Stat** (34px, 600, 1.05, -0.02em): the three hero counts.
- **Headline** (18px, 600, 1.2): section headings (`#source-heading`, `.workspace__head h2`); the suggestions heading is 14px, 600.
- **Body** (15px, 400, 1.5): page default and the notes summary.
- **Label** (12px, 500, 1.5): field labels, status text, table header, toolbar and branch controls; controls and table names use 13px.
- **Mono** (12px, 500, 1.3; slug 12px, 1.4): chapter numbers and the title slug.
- **Micro** (11px, 500 or 400): count labels (`.stat__l`), distribution labels and the `.ctx-label`. 11px is the smallest size in the build.

**The Tabular Figures Rule.** Every number that is counted or compared (chapter numbers, the hero counts, pills, distribution values and progress readouts) uses `font-variant-numeric: tabular-nums`, so columns hold their width while values change.

## Layout

- **Top bar:** sticky, 58px minimum height, `10px 28px` padding, content capped at 1360px. Static below 760px.
- **Page:** 1360px maximum width, `20px 28px 64px` padding, 16px gap between panels; `14px 16px 48px` below 860px.
- **Panels:** `--panel` fill, 1px `--rule` border, 10px radius. Hero padding `14px 20px`, workspace `14px 20px 18px`, sections `18px 22px`.
- **Hero:** title card on the left, chapter matrix and three counts on the right. Stacks below 860px with the matrix left-aligned.
- **Workspace:** `minmax(0, 1fr)` main column plus a 286px sidebar, 18px gap. One column at or below 1040px, with the sidebar in two columns; the sidebar becomes one column at or below 860px.
- **Chapter table:** header and rows share the grid `34px 112px minmax(0, 1fr) 150px 64px` with a 12px gap. Rows are 44px minimum; the list is capped at 264px and scrolls inside.
- **Matrix:** 22px cells, 3px gap, capped at 320px by 72px and scrolling. One cell per chapter.
- **Form:** input row `minmax(0, 1fr) 160px auto`, stacked at or below 860px. The steps block is three columns, one at or below 560px.
- **Action bar:** 10px gap; primary and Stop at least 172px wide; a fixed 28px `.action-gap` before Stop (removed at or below 760px).
- **Breakpoints in CSS (not tokens):** 1040px, 860px, 760px, 560px.

Below 760px chapter rows restack into `check num name` / `check num branch` / `check num badge`, the header hides its branch and badge labels, names wrap, the list flows with the page instead of scrolling inside it, and progress rows stack.

## Elevation & Depth

Flat. `app.css` contains no `box-shadow`, `text-shadow` or `drop-shadow`. Depth comes from tonal layering (ground, panel, panel-2, panel-3) and 1px hairlines (`--rule`, `--rule-2`). Hover, pressed (`translateY(1px)`) and selected states use tone, border and the accent wash, never shadow.

## Shapes

- Panels: 10px (`--radius-card`). Buttons, inputs and selects: 6px (`--radius-control`). Pills: `--radius-pill`, which is 999px. Write the variable; a test bans the literal `border-radius: 999px`.
- Literal radii outside the token set: brand mark 9px, site logo 8px, branch select 6px, matrix cell 4px, inline `code` 4px.
- Borders are 1px solid tokens. The one dashed divider is `.steps-block` (`--rule-2`). `border-left` stripes are not used.
- Checkboxes are native, tinted with `accent-color`.

## Components

**Buttons.** Quiet panel controls with exactly one accent-filled action per action bar. Minimum height 40px, 6px radius, 14px side padding, 13px/500 labels.
- **Primary** (`.button.primary`): `--accent-fill` with `--accent-ink` text at 600 weight; hover `--accent-deep`; 172px minimum width in the action bar.
- **Secondary** (`.button`): `--panel-2` with `--rule-2` border; hover `--panel-3` and `--rule-hover`. `.button.danger` currently has the same styling; the destructive role is carried by position and the 28px gap, not by colour (see drift).
- **Subtle** (`.button.subtle`): unboxed, muted text with an underline, accent text on hover. Used for `Обновить доступ`.
- **States:** active `translateY(1px)`; focus a 2px `--accent-text` outline offset 2px; disabled opacity 0.55, `cursor: not-allowed`, no transform.

**Inputs and selects.** Sunken `--panel-2` fields with a 1px `--rule-2` border and 6px radius. Height 40px; 36px in the chapter toolbar; the branch select is 32px, or 36px below 760px. Text 13px, placeholder `--muted-2`. Hover `--panel-3`. Focus: border `--accent`, inset 2px outline in `--accent-text`. Disabled: opacity 0.55.

**Pills.** `--panel-2` fill, `--rule-2` border, 12px/500 tabular ink. **Accent pill** (`.pill--accent`): accent text, accent-tinted border (45% mix) and a 14% accent wash. Closed chapters carry a pill too (`.chapter-badge` on unavailable rows: `--panel-2`, `--muted-2` text).

**The Closed Is Quiet Rule.** A closed chapter is shown by muted name and number plus the `закрыто` pill; it is never dimmed with `opacity`. Only the matrix cell for a closed chapter is struck through. Audit: no `opacity` on `.chapter-row.unavailable` (tested).

**Chapter matrix.** One 22px square per chapter, 4px radius, `--panel-2` with a `--rule-2` border and an 11px mono number. `.is-on` uses `--accent-fill` with `--accent-ink` text. `.is-closed` is transparent, muted and struck through.

**Chapter table.** The working centre. Header 12px/500 muted. Rows 44px minimum with 7px/12px padding and `--rule` separators; hover `--panel-2`; selected rows a 14% accent wash over `--panel`. Row checkboxes are 16px.

**The One Accent Action Rule.** Each action bar has one accent-filled primary. The destructive Stop sits after the fixed 28px `.action-gap` and never takes the accent fill. Audit: `.action-gap` is 28px wide, and `--accent-fill` is the background of `.button.primary` only.

**Progress.** Native `<progress>`, 6px tall (5px in the distribution card), `--panel-3` track, `--accent-fill` value. Width is never transitioned. The distribution card shows Доступно, Выбрано and Закрыто as proportional bars with tabular counts.

**Status.** `--panel-2` strip, 9px/12px padding, 6px radius, muted-2 text. `.ok` takes `--accent-text` text and a 40% accent border; `.error` takes `--danger` text and a 45% danger border.

**Log.** Plain list of 12px rows with `--rule` separators, capped at 180px and scrolling. `.ok` accent text, `.err` `--danger`, `.info` muted.

**Top bar.** `--panel` with a bottom `--rule`. Brand mark: a 36px tile with an accent-tinted fill and border around a 20px line glyph. Wordmark 18px/600. Site context: 30px site logo, `Сайт` label and Site-Id in 12px/500 ink. API host beside it. Source link in `--accent-text` with an underline.

**Notes.** A `<details class="notes">` disclosure at the foot of the page: 15px/600 summary, 12px muted list.

**Suggestions.** Full-width buttons with 11px/8px padding and `--rule` separators; hover `--panel-2`; 13px/500 name; mono 12px muted metadata.

## Motion

State only. Buttons, rows, suggestions and input backgrounds change over 120ms in colour, border, background or transform. There is no page-load choreography and no `@keyframes` on the app screen. `prefers-reduced-motion: reduce` collapses all transitions and animations to 0.01ms. Progress bars do not animate their width.

## Browser surfaces

`::selection` uses a 35% accent mix over transparent with ink text; `caret-color` is `--accent-text`; `scrollbar-color` is `--panel-3` on `--ground`; `:focus-visible` is a 2px `--accent-text` outline, offset 2px (inset for suggestions and inputs).

## Do's and Don'ts

### Do:
- **Do** take every colour from the `:root` tokens; raw hex, `rgb()` and `oklch()` belong only in the `:root` and `:root[data-site]` blocks (tested).
- **Do** use `--accent-fill` for the single primary action and `--accent-text` for links, focus rings and status text, so each site keeps its accent.
- **Do** keep chapter rows at 44px minimum on the grid `34px 112px minmax(0, 1fr) 150px 64px` (tested).
- **Do** name the properties in `transition` (colour, border, background, transform) at 120ms.
- **Do** keep Stop after the 28px `.action-gap`.
- **Do** use `var(--radius-pill)` for pills.

### Don't:
- **Don't** use gradients, `backdrop-filter`, `filter: blur()` or `text-transform: uppercase` (tested).
- **Don't** write `transition: all`, transition progress `width`, or add `@keyframes` to the app screen (tested).
- **Don't** dim closed chapter rows with `opacity`; use the muted colour and the pill.
- **Don't** add `border-left` accent stripes.
- **Don't** introduce a second accent hue or a blue primary.
- **Don't** use inline `style=` attributes or `on*` handlers; the CSP is `style-src 'self'` and `script-src 'self'`.
- **Don't** load network fonts, scripts or images.
- **Don't** add section numerals (`01 / 02`), arrows (`→`, `↗`) or middle dots (`·`) to markup or dynamic text (tested).

## Logo provenance

The three site marks are bundled locally (1024×1024 PNG, no network request at runtime) and are used only to identify the site currently selected in the context docket. They remain the marks of their respective sites.

| File | Source | Fetched | Use |
| --- | --- | --- | --- |
| `logos/mangalib.png` | `https://mangalib.me/static/images/logo/ml/icon.png` | 2026-12-22 | MangaLib (`data-site="manga"`). |
| `logos/slashlib.png` | `https://v2.shlib.life/static/images/logo/sl/icon.png` | 2026-12-22 | SlashLib (`data-site="slash"`). |
| `logos/hentailib.png` | `https://hentailib.me/static/images/logo/hl/icon.png` | 2026-12-22 | HentaiLib (`data-site="hentai"`). |

The toolbar icons `icons/icon16.png`, `icon32.png`, `icon48.png` and `icon128.png` (referenced by `manifest.json`) are also shipped rasters. They are not part of the logo table, and this repository does not record their source.

## Verification

Run from the project root in a POSIX shell (Git Bash on Windows), with Node.js 20.11 or newer, because the tests use `import.meta.dirname`. No network access or extra packages are needed:

```bash
node --test tests/*.test.mjs
```

The suite has 29 tests across four files and passes on Node v26.10.0 (2026-12-22).

Impeccable checks use the project engine, which is not part of the repository: `impeccable first-viewport app.html ... --capture .impeccable/review`, `impeccable detect --json` on the changed files, and a fresh-context finish review. Captures and the direction contract live under `.impeccable/`, not in the extension.

## Known drift

Recorded, not repaired:
- `.button.danger` is styled identically to the secondary button; the destructive role depends on position and the gap.
- The direction contract mentions an 8-cell matrix; the build renders one cell per chapter in a scrolling box.
- The brand mark uses a 20px line-glyph SVG. It is recorded as the product's own mark and is not a rule for future surfaces.
