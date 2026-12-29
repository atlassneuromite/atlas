# Chart

Stack: Astro 7.5.2 static site, TypeScript, plain CSS + design tokens, Markdown content collections
Platforms: web (desktop and mobile, light and dark)
Visits: on

## Top tasks
1. Evaluate the work and get in touch (Home -> Work -> project -> About)
2. Read a blog post (Home or Blog -> post)
3. Check the visual system (Styleguide, internal QA)

## Users and context
Hiring managers and freelance clients, equally, mostly at a desk on desktop, some arriving from a shared link on a phone. Writing supports trust and search discoverability. Styleguide is internal, noindex.

## Brand
- Color: Daylight Archive (paper #f4f1ea, ink #10131a, cobalt #1b3fa0, magenta #c2185b) and Dark Hour (navy #0a1428, cyan #22e1ff, pink #ff2e88); every color lives in `src/styles/tokens.css`
- Type: Archivo Variable (display, italic 800), Inter Variable (body), JetBrains Mono Variable (labels/meta); self-hosted via `@fontsource-variable`
- Keep: cream paper / navy dark palettes, Archivo italic display, cut-corner mark and buttons, halftone dots + hairline rules, game-UI framing, "loud but not too loud, chill in the chaos"
- Style: none (incumbent visual system; refinement only, never a restyle)

## Accepted
- tracked-caps-label: mono uppercase nav, buttons, badges, dates and meta are the label system; eyebrows were removed at the owner's request, 2026-12-29
- template-punctuation: arrows on links ("View case ->", "Read ->", "All work ->") and middle-dot meta strings are the house style; pinned brand, owner, 2026-12-29
- em-dash in page titles, meta strings and prose voice: house voice; pinned brand, owner, 2026-12-29
- decorative-numbering: numbered badges on the service cards ("01"-"03") are brand framing; styleguide section numbering was removed with the eyebrows; owner, 2026-12-29
- status-dot on `.browser-dot`: decorative browser-chrome dots, not a status light; owner, 2026-12-29
- hover-scale on `.btn` / `.card`: a 1-3px translateY lift, not scaling, disabled under prefers-reduced-motion; owner, 2026-12-29
- Duplicate Work/Blog/About/RSS link names in header and footer: normal site repetition, not a defect; owner, 2026-12-29

## Off limits
- Navigation structure and controls (header links, brand link, theme toggle, skip link): keep as-is unless the owner asks
- Visual identity (palette, typefaces, textures, cut-corner shapes, game-UI framing): refinement only
- Site source during an unslop `review`: read-only
- All site copy, projects, posts, bio, services and artwork are placeholders until the owner supplies real content: do not present them as real work, do not polish them as if true
