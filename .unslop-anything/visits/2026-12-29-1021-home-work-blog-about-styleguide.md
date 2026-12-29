Dr. Unslopovich's diagnosis
Verdict: A sharp, recognizable portfolio whose About page folds over itself on phones, whose headlines burst at large text, and whose every project is a placeholder wearing a real client's name tag.
Stack: Astro 7 static site, plain CSS + TypeScript, Markdown content collections; web (desktop and mobile, light and dark)
Reviewed: Home, Work, Blog, About, Styleguide from the production preview at 375, 768, 1280 and 1920 wide, light and dark, plus 200% zoom equivalent (640×400 CSS) and 200% text (root 32px at 375), DOM probe, keyboard walk, and detector. Tasks: evaluate work and get in touch; read writing; check the visual system.
Score: 14/24 Admitted  Task path 2 · Truth 0 · Native fit 3 · States 4 · Access 1 · Specificity 4
Performance: Profiled on local headless Chromium (unthrottled, 1280×800), production preview, with Playwright PerformanceObserver: LCP 44–68 ms, CLS 0, no long tasks; 7–11 requests, ~163 KB content-length (27 KB CSS, four font subsets, SVG artwork). No throttling, no Lighthouse, no field data.

Critical
- src/styles/global.css:467 `.card { height: 100% }` makes the two cards inside `.stack` (global.css:97) each take the full height of the stack when `.split` (global.css:107) is single-column. At 375 the stack ends at y=1856 while the second card ends at y=2169, and the Services section starts at y=1928, so the "SERVICES" eyebrow, "What I can point." heading and first service card paint on top of the Toolbox card (same at 768: stack ends 1559, card ends 1797, Services starts 1631). Every phone and tablet visitor reading About gets an unreadable Services section. -> Scope the equal-height rule to grid cards (`.grid .card { height: 100% }`) and let `.stack` keep natural heights; re-check 375 and 768 in both themes.
- src/pages/index.astro:20-24, src/pages/work/index.astro:29, src/pages/blog/index.astro:17, src/pages/about.astro:26, src/pages/styleguide.astro:78 with src/styles/tokens.css:46-47, src/styles/global.css:290-335, global.css:364-371 At 200% text (root font-size 32px at 375 wide) every page scrolls horizontally by 129–225px, the nav clips off the header (`.nav-links` right edge 466px, toggle 504px on a 375px viewport), and the forced-`<br>` display headlines clip at the right edge ("POINTING…", "DIRECTION…", "FIELD NOTES…") because `--text-3xl` and `--display` have rem-based minimums of 96px and 104px. Hurts low-vision readers who enlarge text. -> Cap display type against the viewport (for example `font-size: min(var(--display), 18vw)` and the same for `--text-3xl`), let `.nav-inner` wrap or tighten at narrow widths so the toggle stays on screen, and retest at root 32px on 375. (Standard 200% page zoom at 640×400 CSS passes cleanly.)
- src/content/projects/meridian.md:2-9, src/content/projects/fault-line.md:2-9, src/content/projects/signal-drift.md:2-9, src/content/projects/daylight-archive.md:2-9, src/content/blog/hello-direction.md:2-5, src/content/blog/the-chaos-budget.md:2-5, src/pages/about.astro:33-56, README.md:79-88 ("Sample copy … Written as believable examples"), confirmed by the owner that everything is placeholder. The site presents sample case studies with years, roles and client-like summaries, two "published" articles, and an "Atlas visual system" project as real work to hiring managers and clients. -> Replace with real work and writing before making the site public, or visibly mark each item as a sample/placeholder; never present placeholder case studies as evidence.

Noticeable
- src/pages/work/index.astro:71-100 Filter state exists only in JS: choosing "Video (1)", opening Fault Line and pressing Back returns to "All (4)" with 4 cards visible, and a filtered view cannot be linked. Returning visitors lose their place and shared links can't point at a medium. -> Put the active medium in the URL (`?medium=video`) with `history.replaceState` on click and read it on load; announce the restored state through the existing status line.

Minor
- src/styles/tokens.css:39 `--text-2xs: 0.6875rem` renders at 11px in `.badge`, `.media-caption`, `.browser-url` and `.swatch-meta` (global.css:242, 584, 678, 1074). It passes contrast, but it is the only text below 12px: 3 nodes on home, 4 on work, 10 on about, 41 on styleguide. -> Raise to 0.75rem (12px) and re-check the meta rows.
- src/pages/about.astro:110 "Email is on the way — I'll add it here once it's set up." is the owner's setup note on a public page. -> Drop the second sentence while GitHub is the contact path; add the line back only when an email exists.
- src/pages/work/index.astro:62, src/pages/blog/index.astro:42, src/pages/404.astro:14, src/pages/about.astro:65, src/pages/about.astro:110 Short-copy em dashes where a period or comma would do (detector `em-dash`, 23 hits total, the rest are title separators or prose voice). -> Clean these up when the placeholder copy is rewritten.

Ask first
- src/styles/global.css:129,145,166,200,244,341,548,707,913,946,1035 and headings across the five pages Tracked-caps mono eyebrows, uppercase labels and numbered section labels ("01 · Palette"), plus arrows glued to link labels ("View case →", "Read →", "All work →", "All posts →", "Reach me on GitHub ↗", "Visit ↗") and middle-dot meta strings (src/components/Footer.astro:7, src/components/ProjectCard.astro:32, src/pages/index.astro:48,63,76, src/pages/blog/index.astro:37, src/pages/about.astro:115, src/pages/styleguide.astro:125,140). These are listed generated-site tells (`tracked-caps-label`, `template-punctuation`) and also the incumbent visual system kept deliberately in the last polish pass. -> Keep as brand, or trim the arrow-on-every-link and middle-dot punctuation if you want less template flavour; no change without your call.

Waived
- `status-dot` on global.css:665 is `.browser-dot` in the browser-chrome illustration, decoration rather than a status indicator; kept.
- `hover-scale` on global.css:206 and global.css:475 is a 1px/3px `translateY` lift, not a card growth, and is disabled under `prefers-reduced-motion`; kept.
- `em-dash` in page titles and og strings ("About — Atlas") and in the prose voice; kept.
- Duplicate link names from the probe ("Work/Blog/About/RSS ×2") are standard header plus footer repetition; kept.
- Cream paper palette, cobalt/cyan accents and the coherent navy dark theme are the pinned "Daylight Archive" / "Dark Hour" brand.

Worth keeping
- The identity is unmistakably this site: Archivo italic display, paper/cobalt against navy/cyan, halftone and hairline textures, cut-corner mark and buttons, numbered game-UI framing. It does not read as a template.
- At 1280×800 the hero shows headline, lede and both actions without scrolling, with "See the work" as a clear primary action; at 1920 the 1144px container stays centered and readable.
- Keyboard walk: every stop on all five pages (20/19/14/13/22) shows a 2px palette focus ring; the skip link is the first stop; no unnamed controls, no positive tabindex, no clickable divs.
- Contrast probe: 0 failures across 40 page/width/theme runs; lightbox caption is rgb(242, 244, 248) on the backdrop, opens with focus on Close, closes on Escape and returns focus; the video facade loads only `youtube-nocookie` on click.
- Reduced motion removes the rise animation and leaves content at opacity 1.
- No horizontal overflow at 375, 768, 1280 or 1920 with default text; 200% page zoom equivalent passes with no overflow, clipping or contrast failures.
- Performance is light by construction: one CSS bundle, no framework JS, SVG artwork, self-hosted fonts with `font-display: swap`, CLS 0 and no long tasks in the local profile.

Not checked
- Performance not measured with Lighthouse, CPU/network throttling, a real phone or field data; only the local unthrottled Chromium profile above.
- Detail routes (`/work/[slug]`, `/blog/[slug]`), `/404`, RSS and social-card rendering are outside this five-page pass; outbound links from Work and Blog resolve and the media components were exercised on Styleguide.
- No real screen reader (VoiceOver/NVDA) pass, and only headless Chromium; Firefox and Safari were not run.
- Largest-text check approximated by root font-size 32px at 375 wide; real iOS Dynamic Type / Android font boosting was not emulated.
- Truth and copy checks must be rerun once real content replaces the placeholders.
