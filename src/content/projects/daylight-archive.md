---
title: Daylight Archive
summary: The light-mode twin of the Atlas visual system — same geometry, different lighting.
year: 2026
role: Identity · Design system
stack: [Figma, CSS tokens]
cover: /media/cover-daylight.svg
mediaType: image
featured: false
order: 4
media:
  - type: image
    src: /media/cover-daylight.svg
    alt: Daylight Archive cover — paper ground with a cobalt circle and magenta block
    caption: 'Daylight — paper, cobalt, magenta.'
  - type: image
    src: /media/poster-02.svg
    alt: Daylight Archive poster — magenta band with a cobalt circle on gridded paper
    caption: 'Poster study — grid, circle, band.'
---

Daylight Archive is what happens when a dark, game-menu-influenced visual system has to survive daylight. It's the same skeleton as the dark brand — diagonal cuts, halftone, one loud accent — but rebuilt on warm paper stock with darkened, print-safe colors.

## Why this exists

Most personal sites treat light mode as an afterthought: invert the background, hope for the best. That breaks contrast and flattens the personality. Everything on this site comes from one set of CSS tokens, so light mode is designed, not inverted.

## Rules

- **One accent per mode.** Cobalt takes the accent role on paper; cyan takes it on navy. Cyan on paper fails contrast — it becomes decoration only.
- **Same geometry everywhere.** The cut corner, the halftone, the mono labels never change. Only the lighting does.
- **No pure black or white.** Paper is `#F4F1EA`; ink is `#10131A`.
