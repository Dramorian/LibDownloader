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

<!-- impeccable:design-map -->
Name: Lib Downloader
Colors: surface: ground #0a0a0a; accent: accent #ff9100; text: ink #f5f5f7; border: rule #2c2c2e; status: danger #ff6961; surface: panel #1c1c1e; surface: panel-2 #252527; surface: panel-3 #303032 (+8 more in the sidecar)
Fonts: IBM Plex Sans (display, headline, body, label, stat); IBM Plex Mono (mono)
Type sizes: display 30px, headline 18px, body 15px, label 12px, mono 12px, stat 34px
Radius: card 10px, control 6px, pill 999px
North Star: "Tracking Entry"
Rules:
- The Site Skin Rule. Only the five accent tokens and the `#site-logo` image change between MangaLib, SlashLib and HentaiLib.
- The Tabular Figures Rule. Every number that is counted or compared (chapter numbers, the hero counts, pills, distribution values and progress readouts) uses `font-variant-numeric: tabular-nums`, so columns hold their width while values change.
- The Closed Is Quiet Rule. A closed chapter is shown by muted name and number plus the `закрыто` pill; it is never dimmed with `opacity`.
- The One Accent Action Rule. Each action bar has one accent-filled primary.
Don't:
- Don't use gradients, `backdrop-filter`, `filter: blur()` or `text-transform: uppercase` (tested).
- Don't write `transition: all`, transition progress `width`, or add `@keyframes` to the app screen (tested).
- Don't dim closed chapter rows with `opacity`; use the muted colour and the pill.
- Don't add `border-left` accent stripes.
- Don't introduce a second accent hue or a blue primary.
- Don't use inline `style=` attributes or `on*` handlers; the CSP is `style-src 'self'` and `script-src 'self'`.
- Don't load network fonts, scripts or images.
- Don't add section numerals (`01 / 02`), arrows (`→`, `↗`) or middle dots (`·`) to markup or dynamic text (tested).
Do:
- Do take every colour from the `:root` tokens; raw hex, `rgb()` and `oklch()` belong only in the `:root` and `:root[data-site]` blocks (tested).
- Do use `--accent-fill` for the single primary action and `--accent-text` for links, focus rings and status text, so each site keeps its accent.
- Do keep chapter rows at 44px minimum on the grid `34px 112px minmax(0, 1fr) 150px 64px` (tested).
- Do name the properties in `transition` (colour, border, background, transform) at 120ms.
- Do keep Stop after the 28px `.action-gap`.
- Do use `var(--radius-pill)` for pills.
Components (14): Primary, Secondary, Subtle, States, Primary Button, Secondary Button, Subtle Button, Text Input, Pill, Accent Pill, Chapter Row, Matrix Cell, Progress Bar, Status Strip
Map: app.js
Map: logos/mangalib.png
Map: logos/slashlib.png
Map: logos/hentailib.png
Map: fonts/fonts.css
Map: app.css
Map: icons/icon16.png
Map: manifest.json
Full: .impeccable/design-full.md (read a section when you need its detail)
Verification: node --test tests/*.test.mjs (29 tests, Node 20.11+)
