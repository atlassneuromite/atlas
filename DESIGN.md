---
name: Atlass
description: "Portfolio and field notes of Henry de Castro: loud but not too loud, chill in the chaos."
colors:
  paper: "#f4f1ea"
  paper-shade: "#ece8de"
  card: "#ffffff"
  paper-deep: "#f0ece3"
  ink: "#10131a"
  graphite: "#5c5f6b"
  hairline: "#d8d3c6"
  hairline-strong: "#b9b2a1"
  cobalt: "#1b3fa0"
  magenta: "#c2185b"
  on-cobalt: "#ffffff"
  navy: "#0a1428"
  navy-raised: "#0e1b33"
  navy-card: "#101d38"
  navy-inset: "#16264a"
  moonlight: "#f2f4f8"
  slate: "#9aa6bf"
  navy-hairline: "#23365c"
  navy-hairline-strong: "#34507f"
  cyan: "#22e1ff"
  pink: "#ff2e88"
  on-cyan: "#06101f"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "min(clamp(3.25rem, 9vw, 8.5rem), 14vw)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "min(clamp(2rem, 1.5rem + 2.4vw, 3.25rem), 13vw)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  article-title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "min(clamp(2.25rem, 5vw, 4rem), 14vw)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Space Grotesk Variable, Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Space Grotesk Variable, Space Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  dot: "50%"
spacing:
  sp-1: "0.25rem"
  sp-2: "0.5rem"
  sp-3: "0.75rem"
  sp-4: "1rem"
  sp-5: "1.5rem"
  sp-6: "2rem"
  sp-7: "3rem"
  sp-8: "4.5rem"
  sp-9: "7rem"
  gutter: "clamp(20px, 4vw, 48px)"
  measure: "65ch"
  max: "1240px"
  tap: "44px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.on-cobalt}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.25rem"
  button-secondary-hover:
    textColor: "{colors.cobalt}"
  badge:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.55rem"
  badge-accent:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.8rem"
    height: "44px"
  filter-pressed:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1rem"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "44px"
    height: "44px"
---

# Design System: Atlas

## Overview

**Creative North Star: "Chill in the Chaos"**

Atlas plays the energy of a game menu at low volume. Cut corners, numbered entries, high-contrast ink and one electric accent borrow the structure of Persona 3 Reload–style UI, then hold it at a relaxed volume: calm paper or deep navy fields, hairline rules, one heavy italic headline, and a single accent that never covers more than a tenth of the screen. "Loud but not too loud" is a budget, not a mood: the loud parts work because the quiet parts hold still.

One semantic token set runs two modes. **Daylight Archive** is warm paper, ink and cobalt with magenta as the alternate; **Dark Hour** is deep navy, moonlight text and cyan with hot pink as the alternate. The choice persists in `localStorage` and otherwise follows the OS. Type does most of the talking: Archivo Variable in heavy italic uppercase for display, quiet Space Grotesk Variable for reading, and 12px JetBrains Mono for the tracked label system on navigation, buttons, badges, dates and meta (eyebrows above headings were removed). Surfaces are square, flat and hairline-ruled; the only shapes that break the grid are the 18px cut corners on media and the halftone dot texture.

Confirmed anti-references, off-limits in every pass: the **generic AI portfolio kit** (white cards, thin gray borders, one blue accent, purple/blue gradients, glow, sparkles, rounded pills), the **neo-brutalist shout** (hard offset shadows, clashing neon blocks, rotated body text, raw comic energy), and **corporate consultancy** (stock photography, navy-and-gold trust signals, rounded buttons, testimonial walls).

**Key Characteristics:**
- Two-mode palette: Daylight Archive (paper + cobalt/magenta) and Dark Hour (navy + cyan/pink)
- Heavy Archivo italic uppercase display against quiet Space Grotesk text and a 12px JetBrains Mono label system
- Square geometry, 1px hairlines, and 18px cut corners reserved for media, brand mark and play button
- Halftone dots and hairline rules as the only textures; accent coverage at or under 10% of a viewport
- Flat surfaces at rest with a single hover lift; snappy 120–260ms motion and one rise-in entrance
- 65ch reading measure inside a 1240px container; 44px minimum primary targets

## Colors

One token set, two palettes: warm paper and cobalt by day, deep navy and cyan after dark. Every color lives in `src/styles/tokens.css`; components never hard-code hex.

### Primary
- **Cobalt** (#1b3fa0): Light-mode accent — primary buttons, links, active underlines, focus rings, the brand mark, accent badges, pressed filters and the play button.
- **Cyan** (#22e1ff): Dark-mode accent for the same roles on navy. Decoration only when it appears on paper.

### Secondary
- **Magenta** (#c2185b): Light-mode alternate accent — hover state for primary buttons and links, and the second color in artwork and loud display moments.
- **Pink** (#ff2e88): Dark-mode alternate accent for the same roles.

### Neutral
- **Paper** (#f4f1ea): Daylight Archive page background (`--bg`).
- **Paper Shade** (#ece8de): Light raised background (`--bg-elev`).
- **Card** (#ffffff): Light card and panel surface (`--surface`).
- **Paper Deep** (#f0ece3): Light inset surface (`--surface-2`) — badges, browser bar, code chips, swatch surfaces.
- **Ink** (#10131a): Light primary text.
- **Graphite** (#5c5f6b): Light secondary text — ledes, meta, captions, labels.
- **Hairline** (#d8d3c6): Light structural border (`--line`).
- **Hairline Strong** (#b9b2a1): Light interactive border (`--line-strong`) — secondary buttons, browser dots, lightbox close, dashed empty-state border.
- **On Cobalt** (#ffffff): Text and icons on cobalt and magenta fills.
- **Navy** (#0a1428): Dark Hour page background (`--bg`).
- **Navy Raised** (#0e1b33): Dark raised background (`--bg-elev`).
- **Navy Card** (#101d38): Dark card and panel surface (`--surface`).
- **Navy Inset** (#16264a): Dark inset surface (`--surface-2`) — badges, browser bar, code chips, swatch surfaces.
- **Moonlight** (#f2f4f8): Dark primary text; also light text on the lightbox backdrop.
- **Slate** (#9aa6bf): Dark secondary text (`--muted`).
- **Navy Hairline** (#23365c): Dark structural border (`--line`).
- **Navy Hairline Strong** (#34507f): Dark interactive border (`--line-strong`).
- **On Cyan** (#06101f): Text and icons on cyan and pink fills.

Shared across both modes: media wells and video embeds are pure black (`--media-bg: #000000`), the lightbox scrim is `rgb(4 8 18 / 0.82)`, and code blocks use a night-blue well (`--code-bg: #0b1020`), off-white text (`--code-text: #e6eaf2`) and a navy hairline (`--code-line: #1d2a4a`). Halftone dots are ink at 10% on paper and moonlight at 12% on navy (`--halftone`).

### Named Rules
**The Daylight Archive / Dark Hour Rule.** One semantic token set, two palettes: Daylight Archive is the default, Dark Hour replaces it via `data-theme='dark'` or the OS preference. Palettes switch only in `src/styles/tokens.css`, never per component.

**The Ten Percent Rule.** Accent coverage stays at or under roughly 10% of a viewport; the loudest accent belongs to one element at a time, and the rest of the screen is paper, navy, ink and hairlines.

**The Decoration-Only Cyan Rule.** Cobalt is the accent on paper; cyan is the accent on navy and only decoration on paper. Text and controls on paper never use cyan as a text or interactive color.

## Typography

**Display / Body / Label-Mono Fonts:** Archivo Variable (roman and italic, self-hosted via `@fontsource-variable/archivo`) for display and headings; Space Grotesk Variable for body text and ledes; JetBrains Mono Variable for labels, metadata, buttons, filters and navigation. Archivo's heavy italic uppercase carries the game-UI voice, Space Grotesk keeps reading quiet, and JetBrains Mono supplies the tracked uppercase label system that replaced the removed eyebrows.

### Hierarchy
- **Display** (Archivo Variable italic 800, `min(clamp(3.25rem, 9vw, 8.5rem), 14vw)`, line-height 0.84, tracking -0.035em, uppercase): one per page — hero and page titles such as "Pointing the right direction." and "Selected work." The hero is capped at 15ch; the styleguide sample uses `min(clamp(2.75rem, 6vw, 5rem), 14vw)`.
- **Headline** (Archivo Variable 700, `min(clamp(2rem, 1.5rem + 2.4vw, 3.25rem), 13vw)`, line-height 1.05, tracking -0.02em): section titles such as "Things pointed somewhere." and "Field notes." All `h1`–`h4` default to Archivo 700 and balanced wrapping.
- **Article title** (Archivo Variable 700, `min(clamp(2.25rem, 5vw, 4rem), 14vw)`, line-height 1.05, tracking -0.02em): blog post titles.
- **Title** (Archivo Variable 700, 1.35rem, line-height 1.05): project and service card titles. Post-list rows and `.prose h2` use `--text-xl` (`clamp(1.5rem, 1.3rem + 1vw, 2rem)`); blog tags and metadata use the label style.
- **Lede** (Space Grotesk Variable 400, `clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)`, line-height 1.6, `--muted`, max-width 65ch): one per page head or intro block, kept to a couple of lines.
- **Body** (Space Grotesk Variable 400, 1.0625rem / 17px, line-height 1.6; long-form `.prose` line-height 1.72, max-width 65ch; list items wrap pretty): paragraphs, lists and article copy.
- **Label / Mono** (JetBrains Mono Variable 400, 0.75rem / 12px minimum, uppercase, line-height 1): nav links, buttons, badges, filters, dates, project facts, captions and browser URL. Tracking is 0.08em on `.mono`, 0.12em on buttons, nav, badges, project facts and link arrows, 0.1em on filters, 0.06em on media captions and 0.04em on swatch metadata.

### Named Rules
**The Italic Headline Rule.** Only `.display` is italic and uppercase, ending in a period and broken across two or three lines where it helps. Section titles, article titles and card titles stay roman sentence case.

**The 65ch Rule.** Ledes and long-form prose stop at `--measure: 65ch`; no reading view stretches line length wider than its measure.

**The 12px Floor Rule.** Nothing renders below 12px (`--text-2xs` and `--text-xs` are both 0.75rem). Display sizes carry a 13–14vw viewport cap on `--text-2xl`, `--text-3xl`, `--display` and `.article-title` so 200% user text still fits.

## Layout

Atlas is a single-column container system: every page runs inside `.container` with `max-width: 1240px` and one fluid gutter, `clamp(20px, 4vw, 48px)`. Spacing follows a 4px-based nine-step rhythm: `--sp-1` 4px, `--sp-2` 8px, `--sp-3` 12px, `--sp-4` 16px, `--sp-5` 24px, `--sp-6` 32px, `--sp-7` 48px, `--sp-8` 72px, `--sp-9` 112px. Sections use `padding-block: 4.5rem` (`--sp-8`), and consecutive sections are divided by a 1px `--line` top border, never shadows or gaps.

- **Page heads:** `.page-head` pads 72px top and 32px bottom with a 1px bottom hairline; detail views add a mono "← All work" / "← All posts" back link above the title. `.article-head` pads 48px / 24px and carries the meta row.
- **Project grid:** auto-fill grid, `minmax(min(100%, 280px), 1fr)`, 1.5rem gap and 24px row gap; equal-height cards apply only to `.grid .card`, so standalone cards size to content.
- **Post list:** hairline-separated rows, one column below 760px; from 760px a 236px date column, a flexible title column and an auto "Read →" arrow, baseline-aligned with 1.5rem gaps.
- **Project facts:** auto-fit definition grid, `minmax(160px, 1fr)`, 1rem gap, 1px hairlines above and below.
- **Reading views:** 65ch measure token. About is one continuous prose column at 65ch with no sidebar or split; articles and blog prose use the same measure inside the container.
- **Breakpoints:** three content breakpoints only — 760px (post rows), 560px (hide the brand word, tighten nav gap to 12px), 360px (tighten nav gap to 8px). Everything else scales fluidly with `clamp()` capped by viewport units. Colors follow `prefers-color-scheme` unless `data-theme` is set.
- **Targets:** `--tap: 44px` minimum for nav links, theme toggle, filters and lightbox close; buttons render at about 48px tall; inline links extend their hit area with vertical padding.

### Named Rules
**The Single-Column Reading Rule.** Reading views (About, articles, blog prose) stay one column at 65ch with no sidebars or split info cards; metadata lives in mono labels, hairline-bounded facts rows or inline badges.

**The Four-Unit Rule.** Every pad, gap and margin draws from the `--sp-*` scale on a 4px base; new spacing values go into `src/styles/tokens.css` first.

## Elevation & Depth

Flat at rest, one lift on hover. No component rests with a shadow: cards, buttons, badges, filters, swatches and panels are separated by 1px hairlines and surface steps (paper → paper-shade → card → paper-deep in light; navy → navy-raised → navy-card → navy-inset in dark). Depth appears only as feedback: a hovered card rises 3px and picks up `--shadow`, a hovered button rises 1px, and media zooms 1.5–2.5% inside its frame.

**Shadow Vocabulary**
- `--shadow` — light `0 1px 0 rgb(16 19 26 / 0.06), 0 18px 40px -28px rgb(16 19 26 / 0.45)`; dark `0 1px 0 rgb(0 0 0 / 0.35), 0 24px 56px -28px rgb(0 0 0 / 0.85)`. Used only on `.card:hover`.

No other box-shadows exist. Blur is used as material, not shadow: the sticky nav is `color-mix(in srgb, var(--bg) 86%, transparent)` with `backdrop-filter: blur(10px)`; a media badge over artwork adds `blur(6px)`; the lightbox backdrop is `--backdrop` with `blur(6px)`.

**The One Lift Rule.** Surfaces rest flat; hover may lift a card 3px or a button 1px with the single `--shadow`. Under `prefers-reduced-motion: reduce`, the lift and every entrance animation are removed while color, border and opacity feedback stay.

## Shapes

Everything is square. There are no radius tokens for panels or controls — buttons, badges, filters, cards, swatches and the theme toggle are 0px corners with 1px borders. The only circles are the three 8px browser dots (`50%` radius).

The signature form is the cut corner: an 18px diagonal clip (`--cut: 18px`) defined by `clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)` on `.media-frame img` and `.lightbox-img`. The 30px brand mark cuts its top-right at 30% (`polygon(0 0, 70% 0, 100% 30%, 100% 100%, 0 100%)`), and the 68px video play button cuts at 24% (`polygon(0 0, 76% 0, 100% 24%, 100% 100%, 0 100%)`).

Two textures exist site-wide: **halftone dots** (`radial-gradient` dots at 1px on a 12px grid via `--halftone`; the hero uses 1.1px dots on a 13px grid, rotated 12° and masked) and **hairline rules** (1px `--line` dividers between sections, list rows, facts, swatches and media). Rotation is decorative only; readable text never rotates. The active nav underline is a 2px accent bar inset 0.6rem from the link edges. Focus is a 2px solid `--accent` outline with a 3px offset on every focusable element.

### Named Rules
**The Cut Corner Rule.** Only media frames, the brand mark, the video play button and the lightbox image take a cut corner; panels, cards, buttons and chips stay square.

**The Two Textures Rule.** Halftone dots and hairline rules are the only textures. No gradient fills, grain, noise, glows or extra pattern fills.

## Components

### Navigation
Character: a quiet instrument bar that stays out of the way until needed. `.nav` is sticky at the top with a translucent `--bg` fill (86%) and `blur(10px)`, a 1px bottom `--line`, and a 64px inner min-height. The brand mark is a 30px accent square with the 30% stepped cut and an italic Archivo "A"; the "ATLAS" wordmark is italic Archivo 800 at 1.05rem and hides below 560px. Nav links are JetBrains Mono 12px uppercase, 0.12em tracking, `--muted`, 44px min-height and 0.5rem/0.6rem padding; the active link turns primary text color and gains a 2px accent underline; hover turns primary text color. The theme toggle is a 44×44px square with a 1px `--line` border, transparent fill and 16px inline sun/moon SVG (moon shown when dark); hover turns border and icon accent; `aria-pressed` reflects dark mode. Nav links flex and wrap at large text; gap tightens to 12px under 560px and 8px under 360px. Focus uses the global 2px accent ring; there is no disabled or error state.

### Buttons
Character: square mono commands that answer immediately. Two variants share inline-flex layout, 0.85rem 1.25rem padding, 0.6em gap, 12px mono uppercase with 0.12em tracking, 0px radius and no resting shadow. **Primary** (`.btn-primary`) fills accent (cobalt/cyan) with `--on-accent` text and border; hover swaps fill and border to magenta/pink while text stays on-accent. **Secondary** (`.btn`) is transparent with a 1px `--line-strong` border and primary text; hover turns border and text accent. Both lift `translateY(-1px)` on hover; `:active` keeps the hover colors; focus is the global 2px accent ring at 3px offset. No disabled or error styling is defined; buttons are only rendered enabled. `.btn-row` wraps with 12px gaps and 24px top margin.

### Filters
Character: square toggle chips that remember where they were. `.filter` is 44px min-height with 0.5rem 0.8rem padding, 1px `--line`, transparent fill and muted mono 12px uppercase at 0.1em tracking. Hover turns border and text accent. `aria-pressed="true"` fills accent with on-accent text. The Work page mirrors the active medium to `?medium=` via `history.replaceState` so Back restores the filter; an unknown value falls back to All. Focus uses the global ring; no disabled or error state.

### Badges and tags
Character: small stamped labels. `.badge` is inline-flex, self-starting, 0.3rem 0.55rem padding, 1px `--line`, `--surface-2` fill, muted mono 12px uppercase at 0.12em tracking with line-height 1; `.badge-accent` fills accent with on-accent text. Badges mark media type on card covers (absolute bottom-left 12px, with 6px backdrop blur), service indices "01"–"03" and blog tags (`#META`, `#DESIGN`). `.tag-list` is a flex-wrap list with 8px gaps and no markers. Badges are static labels with no hover, focus or error state.

### Cards
Character: flat paper tiles that lift once when hovered. `.card` is a flex column with `--surface`, 1px `--line`, square corners and no resting shadow; when it is an anchor the whole tile is clickable. `.card-media` is 16:10 with a bottom hairline and the type badge; `.card-body` pads 16px with an 8px column gap; `.card-title` is Archivo 700 at 1.35rem; `.card-summary` is Space Grotesk 14px muted; `.card-meta` and `.card-arrow` are mono 12px with the arrow in accent pushed to the bottom. Hover turns the border accent, lifts `translateY(-3px)`, applies `--shadow` and scales the cover image 1.025. Focus uses the global ring. Equal heights apply only inside `.grid`; About service cards reuse `.card` without media. No disabled or error state.

### Post list
Character: a hairline archive of writing. `.post-list` carries a 1px top hairline; `.post-item` is a full-row link with a 1px bottom hairline, 24px vertical padding and CSS grid layout. Below 760px it is a single column with an 8px gap; from 760px it becomes `236px minmax(0, 1fr) auto`, baseline-aligned with 24px gaps. `.post-date` is mono 12px uppercase at 0.08em tracking in `--muted`; `.post-title` is Archivo 700 at `--text-xl`; `.post-desc` is Space Grotesk 14px muted; the trailing `.link-arrow` is mono 12px accent ("Read →"). Hover turns the title accent; focus uses the global ring.

### Media frames
Three signature media types share one hairline frame language.

- **Image frame + lightbox.** `.media-frame` is 4:3 (cards 16:10) with a 1px `--line` and `--surface-2` fill; the image clips the top-right 18px corner. Images are buttons (`.media-zoom`, cursor zoom-in) that open the native `<dialog class="lightbox">`: full-viewport and transparent, `::backdrop` uses `--backdrop` with `blur(6px)`, image max-height 76vh with the same cut corner and a `--line-strong` border, mono caption in `--on-backdrop`, and a top-right "Close ✕" button at 44px min-height with `--bg` fill and 1px `--line-strong` border. It closes via button, backdrop click or Escape. Hover zooms the image 1.015 inside `.media-zoom`; focus uses the global ring.
- **Video facade.** `.video-embed` is a 16:9 black well; `.video-facade` fills it with a poster at 0.9 opacity and a centered 68px play block in accent with the 24% cut corner. Hover raises poster opacity to 1 and scales it 1.02, and scales the play block 1.08 with `--ease-snap`. Click replaces the facade with a `youtube-nocookie.com` iframe (`autoplay=1&rel=0`) titled from the media entry; no third-party script loads before the click.
- **Browser frame.** `.browser-frame` is a `--surface` panel with a 1px `--line`; `.browser-bar` uses `--surface-2`, 0.55rem 0.75rem padding, a bottom hairline, three 8px `--line-strong` dots (the only round elements) and a mono 12px muted URL truncated with ellipsis. The screenshot is 16:10, `object-fit: cover; object-position: top center`, opens the lightbox on click, and sits above a caption row pairing "↳ Website · {title}" with an accent mono "Visit ↗" link. No live iframes.

### Footer and supporting patterns
Character: quiet closing rule. `.footer` sits above a 112px top margin, carries a 1px top hairline and 32px vertical padding, and pairs a mono 12px "Atlas · Henry de Castro · {year}" line with Work / Blog / About / RSS / GitHub links; links hover to accent. `.empty` states are centered muted text inside a 32px-padded 1px dashed `--line-strong` box. `.swatch` tiles on the internal styleguide are square `--surface` panels with a 72px color chip and mono 12px metadata. `.project-facts` pairs mono 12px uppercase labels with 14px values between 1px hairlines. `.section-head` puts a section title and a mono accent arrow link on one baseline with flex-wrap.

### Named Rules
**The One Loud Element Rule.** One loud element per viewport — a heavy italic headline, cut-corner media or one accent block. Rotation is for decoration only, readable text stays on the grid, and the rise-in entrance (480ms, 0/90/180ms stagger) is the single signature motion move.

## Do's and Don'ts

### Do:
- **Do** keep every color, size, spacing, shape and motion value in `src/styles/tokens.css`; nothing downstream hard-codes hex.
- **Do** run one semantic token set in two modes: Daylight Archive (paper/cobalt) for light and Dark Hour (navy/cyan) for dark, swapping only in tokens.
- **Do** keep the mono label system (nav, buttons, badges, filters, dates, project facts, captions) at 12px minimum, uppercase, tracked 0.08–0.12em; eyebrows above headings were removed and stay out.
- **Do** keep reading text at the 65ch measure (`--measure`) and page width at 1240px with the fluid gutter `clamp(20px, 4vw, 48px)`.
- **Do** set display titles in Archivo italic 800 uppercase with the 14vw cap, and section, article and card headings in roman Archivo 700.
- **Do** keep the Chaos Budget: one loud element per viewport, accent coverage under roughly 10% of pixels, textures limited to halftone dots and hairline rules, and rotation on decoration only.
- **Do** reserve cut corners (`--cut: 18px`, brand mark 30%, play button 24%) for media, mark and play; keep every panel and control square.
- **Do** use the single hover lift (card 3px + `--shadow`, button 1px, media zoom 1.5–2.5%) and remove movement under `prefers-reduced-motion`.
- **Do** keep 44px tap targets on nav links, theme toggle, filters, buttons and lightbox close, and the 2px accent focus ring with 3px offset.
- **Do** keep contrast at 4.5:1 body and 3:1 large text/UI; check `/styleguide` after visual changes and run `pnpm build`.

### Don't:
- **Don't** add generic AI portfolio kit elements: white-card grids with thin gray borders and one blue accent, purple/blue gradients, glow, sparkles or soft rounded pills.
- **Don't** go neo-brutalist: no hard offset shadows, clashing neon blocks, rotated body text or raw comic energy.
- **Don't** drift toward corporate consultancy: no stock photography, navy-and-gold trust signals, rounded buttons or testimonial walls.
- **Don't** add sidebars, split panels or right-hand info cards to reading views; About and articles stay single-column at 65ch.
- **Don't** use cyan as a text or control color on paper; it is decoration only there.
- **Don't** add a third texture, gradient fills, noise, grain or extra shadows; `--shadow` appears only on `.card:hover`.
- **Don't** round the corners of controls or panels; only the 8px browser dots are circles.
- **Don't** rotate readable text, set display type in roman, set section titles in italic, or render any label below 12px.
- **Don't** load third-party embeds before a click: video goes facade → `youtube-nocookie`, websites stay screenshots in a browser frame, never live iframes.
