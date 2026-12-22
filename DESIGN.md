---
name: Lib Downloader
description: Light Site Catalog operate screen for MangaLib, SlashLib and HentaiLib chapter downloads; the accent, wash and logo follow the active site.
colors:
  ground: "#f2f2f3"
  panel: "#ffffff"
  panel-2: "#f7f7f8"
  ink: "#212529"
  ink-2: "#4a4f54"
  muted: "#5f6468"
  muted-2: "#6b7075"
  rule: "#e5e5e5"
  rule-2: "#dcdee2"
  rule-hover: "#c4c8cc"
  accent: "#ff9100"
  accent-text: "#a65a00"
  accent-fill: "#ff9100"
  accent-deep: "#f57c00"
  accent-ink: "#1a1206"
  accent-wash: "#fff3e0"
  danger: "#b3261e"
typography:
  display:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "14px"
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
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1
rounded:
  card: "12px"
  control: "8px"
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
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 14px"
  button-secondary-hover:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
  button-subtle:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    height: "40px"
  button-subtle-hover:
    textColor: "{colors.accent-text}"
  text-input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 11px"
  text-input-hover:
    backgroundColor: "{colors.panel-2}"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
  hero:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px 20px"
  topbar:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
  status-error:
    textColor: "{colors.danger}"
---

# Design System: Lib Downloader

## Overview

**Creative North Star: "Site Catalog"**

Lib Downloader is a light, calm **Operate** screen that looks like the catalog page of the site the reader is already browsing. It uses the official light theme of MangaLib, SlashLib and HentaiLib (`#f2f2f3` ground, white panels, `#212529` ink) and switches its accent, tinted hero wash and logo with the active site (`:root[data-site]`). The word "Манга", the chapter/volume/translation vocabulary, the cover-like book mark and the site logo make it read as a manga downloader for that site at first glance, not as a generic admin table.

Rejected on purpose: the dark tracking dashboard, retro print and stationery costumes, fan-page decoration, generic grey admin tables with an unrelated blue primary, and flashy motion.

**Key Characteristics:**
- Official light neutrals with one site accent per profile: MangaLib orange `#ff9100`, SlashLib pink `#d81b60`, HentaiLib red `#f44336` (its accent fill is the darker `#d32f2f`, see Colors).
- Quiet white panels, 1px hairlines, 12px cards, no shadows, calm spacing.
- Real data only: chapter rows, counts, Site-Id, API host, status and log.
- IBM Plex Sans for the interface; IBM Plex Mono for chapter codes, slug, selection count, suggestion metadata, step numerals and the API host.
- State-only motion at 120ms; none on load.

## Colors

The `:root` block defines 17 colour tokens. `:root[data-site="slash"]` and `:root[data-site="hentai"]` override six accent tokens (`--accent`, `--accent-text`, `--accent-fill`, `--accent-deep`, `--accent-ink`, `--accent-wash`). MangaLib (`data-site="manga"`, the default on `<html>`) has no override block and renders the `:root` values.

### Neutrals
- **Ground** (`--ground`, `#f2f2f3`): page background behind the top bar, hero, workspace and cards; also the scrollbar track.
- **Panel** (`--panel`, `#ffffff`): top bar, hero panel, workspace and side cards, buttons, inputs and chips.
- **Panel 2** (`--panel-2`, `#f7f7f8`): hover fill for buttons, inputs, suggestions and chapter rows; the chapter toolbar band; the closed-row pill.
- **Ink** (`--ink`, `#212529`): primary text, chapter names and values.
- **Ink 2** (`--ink-2`, `#4a4f54`): secondary text on the hero wash: slug, fact labels, step text.
- **Muted** (`--muted`, `#5f6468`): secondary text on white: subtitles, branch names, table head, notes, closed rows, info log lines.
- **Muted 2** (`--muted-2`, `#6b7075`): input placeholders only.
- **Rule** (`--rule`, `#e5e5e5`): hairline dividers and card borders.
- **Rule 2** (`--rule-2`, `#dcdee2`): control borders on inputs and buttons.
- **Rule hover** (`--rule-hover`, `#c4c8cc`): hover border on secondary buttons and the scrollbar thumb.

### Accent (per site)
- **Accent** (`--accent`): hero band and cover borders, input focus border, the `Манга` chip border (45% mix), and the selection highlight (30% mix). MangaLib `#ff9100`, SlashLib `#d81b60`, HentaiLib `#f44336`.
- **Accent Text** (`--accent-text`): links, the source link, the status line, focus outlines, step numerals, the selection count, `ok` log lines, the `Манга` chip text and the subtle button hover. `#a65a00`, `#c2185b`, `#b71c1c`. Measured contrast on white is 5.14, 5.87 and 6.57; on each site's wash it is 4.69, 4.80 and 4.62.
- **Accent Fill** (`--accent-fill`): primary button fill, brand mark, checkbox fill and progress value. `#ff9100`, `#d81b60`, `#d32f2f` (HentaiLib takes the darker red so the white label stays readable).
- **Accent Deep** (`--accent-deep`): primary button hover fill and border. `#f57c00`, `#c2185b`, `#b71c1c`.
- **Accent Ink** (`--accent-ink`): text on the accent fill. `#1a1206` on MangaLib (8.21:1), `#ffffff` on SlashLib (4.95:1) and HentaiLib (4.98:1).
- **Accent Wash** (`--accent-wash`): hero band and selected chapter rows. `#fff3e0`, `#ffe0ee`, `#ffcccc`.
- **Danger** (`--danger`, `#b3261e`): error status and `err` log lines; 6.54:1 on white.

**The Site Skin Rule.** Only the six accent tokens and the `#site-logo` image change between sites; layout, type and surfaces stay identical. `updateSiteBadge()` in `app.js` is the single site-change function: it sets the site badge text, `document.documentElement.dataset.site`, the logo `src` and `alt` (`logos/mangalib.png`, `logos/slashlib.png`, `logos/hentailib.png`) and the source link `href` and text. `applySite()`, `loadTitle()`, `readPageContext()` and `init()` all route through it.

## Typography

**Display / Body / Label-Mono Fonts:** Self-hosted IBM Plex Sans (`--font-body`, weights 400, 500, 600) and IBM Plex Mono (`--font-mono`, weights 400, 500), both under the SIL Open Font License. `fonts/fonts.css` carries 15 `@font-face` blocks: five faces across three subsets (cyrillic, latin, latin-ext). Unbounded and the Greek subsets are not shipped. Plex Sans carries the interface; Plex Mono marks codes, slugs and counts that are read as data.

### Hierarchy
- **Display** (28px, 600, line-height 1.05 to 1.08, -0.02em): `#title-name`; `.hero__heading` ("Тайтл") while no title is loaded.
- **Headline** (16px, 600, 1.2): `#chapters-heading` and `.panel-head h2`. Card headings (`.side-card h3`, `.notes summary`, `#suggestions .section-title`) are 14px, 600.
- **Stat** (24px, 600, line-height 1, tabular): the three hero facts (`.fact strong`).
- **Body** (14px, 400, 1.5): page default. Inputs set 13px/400, buttons 13px/500, chapter names 13px/500; status, branch names and notes are 12px.
- **Label** (11px to 12px, 500): form field labels and chips (11px), progress labels and table head (12px).
- **Mono** (11px to 12px): chapter codes (`.chapter-num`, 12px/500), slug (`.title-slug`, 12px/500), selection count (12px/500), suggestion metadata (11px/400), API host (`.side-api strong`, 12px/500), inline `code` (11px/400) and step numerals (11px/500).

**The Tabular Figures Rule.** Every counted number set in Plex Sans (chips, hero facts, progress labels, chapter codes, step numerals) uses `font-variant-numeric: tabular-nums`. The selection count and suggestion metadata are Plex Mono, which is fixed-width, and do not set the property explicitly.

## Layout

- **Container**: the top bar and `.page` share one width, `min(1180px, 100% - 40px)`, centred; `100% - 24px` at 760px and below. Body padding is 18px top and 48px bottom (12px and 40px at 760px and below).
- **Stack**: the top bar (12px bottom margin) sits above `.page`, a 12px grid of: hero panel, `#suggestions` (hidden until a search returns), `#workspace` (hidden until a title loads), then the `Как это работает и ограничения` notes.
- **Hero panel**: 14px 16px 0 padding around the tinted `.hero` band (16px 20px). The band holds the title block with the three facts on the right, the source form row and the status line. `Порядок работы` steps sit under the band and hide once chapters load.
- **Source row**: `minmax(0, 1fr) 150px auto`, 8px gap; one column at 760px and below.
- **Workspace**: `minmax(0, 1fr) 264px` columns, 12px gap, top-aligned. At 920px and below the side cards move under the chapters in two columns; at 760px and below they stack in one.
- **Chapter table**: the header and rows share `34px 112px minmax(0, 1fr) 160px 64px` (checkbox, number, name, translation, status). Head at least 32px; rows at least 48px with 6px 16px padding; the list scrolls inside 240px on desktop. At 760px and below the grid becomes `32px 108px minmax(0, 1fr)`, the head's translation and status labels hide, each row restacks into three lines (name, translation, status), and the list flows with the page.
- **Chapter toolbar**: `minmax(0, 1fr) minmax(0, 1fr) auto auto auto`, 8px gap, on a `--panel-2` band; two columns at 760px and below with the filter full width.
- **Action bar**: 12px 16px padding; the primary and Stop buttons are at least 164px wide; the subtle refresh sits beside them and the hint is pushed right (full width at 760px and below).
- **Progress and log**: progress rows use `minmax(170px, 210px) minmax(0, 1fr)` and stack at 760px and below; the log scrolls inside 180px.
- **Breakpoints**: 920px and 760px. Observed spacing: paddings of 10, 12, 14, 16 and 20px; gaps of 8, 9, 10, 12, 14 and 18px.

## Elevation & Depth

Flat. The stylesheet has no `box-shadow`, `text-shadow` or `drop-shadow`. Depth comes from the `#f2f2f3` ground, white panels, the tinted hero band and 1px hairlines. Focus is shown by outline, not glow.

## Shapes

- Cards and panels 12px (`--radius-card`); controls and inputs 8px (`--radius-control`); pills 999px (`--radius-pill`) for chips, the closed-row badge and the progress bars.
- Smaller literal radii: hero cover 6px, brand mark 9px, site logo 8px, branch select 6px, inline code 4px.
- Borders are 1px solid tokens (`--rule`, `--rule-2`, `--accent`), with one dashed `--rule` divider above the steps block. No side stripes (`border-left` is not used).
- The chapters panel clips to its radius; the chapter list and log scroll inside their own boxes.

## Components

**Buttons** are quiet white controls with one accent-filled primary per action bar. Shape: 40px minimum height, 8px radius, `0 14px` padding, 13px/500 label. The chapter toolbar buttons are 34px with 12px labels.
- **Primary** (`.button.primary`): fill `--accent-fill`, label `--accent-ink`, weight 600; hover fill and border `--accent-deep`. The only accent-filled control.
- **Secondary** (`.button`): `--panel` fill, `--rule-2` border, `--ink` label; hover `--panel-2` fill and `--rule-hover` border.
- **Stop** (`.button.danger`): carries the secondary treatment. The class name adds no danger colour.
- **Subtle** (`.button.subtle`): transparent, `--muted` underlined label ("Обновить доступ"); hover `--accent-text`.
- **States**: active `translateY(1px)`; focus-visible 2px `--accent-text` outline with 2px offset; disabled opacity 0.55, `cursor: not-allowed`, no transform.

**Inputs and selects** are plain white fields with the 8px radius, a 1px `--rule-2` border and 11px horizontal padding. Heights follow their row: 40px in the source row, 34px in the chapter toolbar, 36px in the settings card, and 32px for the translation select in each chapter row (36px at 760px and below). Placeholders use `--muted-2`; hover fills `--panel-2`; focus-visible draws a 2px inset `--accent-text` outline and an `--accent` border; disabled opacity is 0.55.

**Chips** are white `--panel` pills with a 1px `--rule` border, 11px/500 ink and tabular numerals. `.chip--main` (`Манга`) uses `--accent-text`, weight 600, and a border mixed 45% from `--accent`. The chapter and closed counts are `.sr-only` text in the same group; the visible counts are the hero facts only.

**Hero** is the tinted band. Its cover is a 52 by 66px `--panel` tile with a 1px `--accent` border holding a 26px line-drawn book mark in `--accent-text`, as the direction contract specifies. The title is 28px display type, the slug 12px mono in `--ink-2`, and the `Манга` chip sits under the slug. The three facts (глав, доступно, закрыто) sit on the right: 24px stat numerals over 11px `--ink-2` labels, hidden until the chapter list loads. Without a title the "Тайтл" heading shows instead of the title card.

**Chapter rows** are 48px rows on the shared grid with 1px `--rule` separators and no card of their own. Hover fills `--panel-2`. A selected row fills `--accent-wash` (via `:has(.chapter-check:checked)`) and its status text turns `--accent-text`. Checkboxes are 17px with `--accent-fill`. A translation select appears only when a chapter has more than one open translation; otherwise the translation shows as text, and the status column reads `N пер.` for chapters with several branches. Closed rows are not clickable: their number and translation use `--muted`, their name is struck through at 1px, and a `закрыто` pill (`--panel-2` fill, `--rule` border) marks them. They are never dimmed with opacity. The table head is 12px/500 muted with a `--rule` bottom border.

**Suggestions** form a panel section, hidden until a search returns: a 14px heading, a muted note, then full-width rows separated by `--rule` lines, each a 13px/500 name over 11px mono metadata (site, age label, slug). Hover fills `--panel-2`; focus-visible draws a 2px inset outline. Rows for unsupported sites are disabled at opacity 0.55.

**Status** is a plain 12px `--accent-text` line under the source row, announced politely (`role="status"`). Errors use `--danger`. Success text, such as "Список глав загружен.", uses the same accent-text style.

**Progress** is a native `<progress>` 6px high with a `--rule` track and an `--accent-fill` value, pill-ended. Its width is set, never animated. Its two labels (overall and per page) are 12px tabular Plex Sans in `--muted`.

**Log** is a list of 12px rows with `--rule` separators: `.ok` in `--accent-text`, `.err` in `--danger`, `.info` in `--muted`.

**Top bar** is a white card: brand mark (`LD` on `--accent-fill`), 17px/600 wordmark and 12px muted subtitle on the left (subtitle hidden at 760px and below); on the right, the 32px site logo, the 12px/500 site badge and the underlined source link in `--accent-text`.

**Side cards** are white `--panel` cards with a 1px `--rule` border, 12px radius and 14px 16px padding, each with a 14px/600 heading. Settings are three stacked fields with 11px/500 muted labels above their controls. The API card shows the host in Plex Mono; it reads "не определён" until a request succeeds.

**Notes** are a `details` block under the workspace: 14px/600 summary, a `--rule` top border, a 12px muted list at 1.55 line height, and inline `code` on `--panel` with a 1px `--rule` border.

## Motion

State only: 120ms `ease-out` transitions on `background-color`, `border-color` and `transform` for buttons; `background-color` for inputs, suggestions and chapter rows. No page-load animation and no `@keyframes`. `prefers-reduced-motion: reduce` collapses transition and animation durations to 0.01ms and sets `scroll-behavior: auto`.

## Browser surfaces

`::selection` is `--accent` at 30% mixed into transparent, with `--ink` text; `caret-color` is `--accent-text`; `scrollbar-color` is `--rule-hover` on `--ground`; `:focus-visible` draws a 2px `--accent-text` outline, inset for inputs.

## Do's and Don'ts

### Do:
- **Do** take every colour from the `:root` tokens; raw colour values appear only in the `:root` and `:root[data-site]` blocks (tested).
- **Do** use `--accent-fill` for the single primary action and `--accent-text` for links, status and focus.
- **Do** keep chapter rows at least 48px on the shared grid (tested).
- **Do** keep `Манга`, volume/chapter codes, translation teams and the site logo visible so the screen reads as a manga downloader for that site.
- **Do** keep the primary and secondary buttons and the source-row inputs at 40px; the denser heights (34px chapter toolbar, 36px settings fields, 32px translation select) belong only to their dense rows.
- **Do** use `var(--radius-pill)` for pills.

### Don't:
- **Don't** use gradients, `backdrop-filter`, `filter: blur()` or `text-transform: uppercase` (tested).
- **Don't** write `transition: all`, transition the progress `width`, or add `@keyframes` (tested).
- **Don't** dim closed chapter rows with `opacity`; use the muted colour, the strike-through and the pill. Opacity 0.55 is reserved for disabled controls.
- **Don't** add `border-left` accent stripes.
- **Don't** introduce a second accent hue or a blue primary.
- **Don't** use inline `style=` attributes or `on*` handlers; the CSP is `style-src 'self'` and `script-src 'self'`.
- **Don't** load network fonts, scripts or images.
- **Don't** add section numerals (`01 / 02`), arrows (`→`, `↗`) or middle dots (`·`) to markup or dynamic text (tested). The 1 to 3 counters in `Порядок работы` are ordered-step numbers generated by CSS, not section numerals.
- **Don't** show a second set of hero counts; the chapter and closed counts stay `.sr-only`.

## Logo provenance

The three site marks are bundled locally (1024×1024 PNG) and used only to identify the selected site. They remain the marks of their respective sites.

| File | Source | Fetched | Use |
| --- | --- | --- | --- |
| `logos/mangalib.png` | `https://mangalib.me/static/images/logo/ml/icon.png` | 2026-12-22 | MangaLib (`data-site="manga"`). |
| `logos/slashlib.png` | `https://v2.shlib.life/static/images/logo/sl/icon.png` | 2026-12-22 | SlashLib (`data-site="slash"`). |
| `logos/hentailib.png` | `https://hentailib.me/static/images/logo/hl/icon.png` | 2026-12-22 | HentaiLib (`data-site="hentai"`). |

The extension toolbar icons `icons/icon16.png`, `icon32.png`, `icon48.png`, `icon128.png` are shipped via `manifest.json`; their source is not recorded in this repository.

## Verification

Run from the project root with Node.js 20.11 or newer (tests use `import.meta.dirname`), no network or extra packages:

```bash
node --test tests/*.test.mjs
```

`tests/design.test.mjs` checks the tokens, the self-hosted Plex faces, the site logos, banned CSS defaults, inline-style and handler bans, and the design docs. Impeccable checks use the project engine outside the repository: `impeccable first-viewport app.html ... --capture .impeccable/review`, `impeccable detect --json`, and a fresh-context finish review.
