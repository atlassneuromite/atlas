Dr. Unslopovich's diagnosis
Verdict: The phone overlap and the 200% text blowout are gone and the work filter remembers its place; the portfolio still shows sample case studies as if they were real.
Stack: Astro 7 static site, plain CSS + TypeScript, Markdown content collections; web (desktop and mobile, light and dark)
Reviewed: Home, Work, Blog, About, Styleguide, re-checked after treatment at 375, 768, 1280 and 1920 wide, light and dark, plus root 32px text at 375 and 320, 200% zoom equivalent (640×400 CSS), DOM probe, keyboard walk, detector and wiring check. Tasks: evaluate work and get in touch; read writing; check the visual system. Case read: formally heavy because Truth is 0, but that fix needs the owner's real content, so this pass kept the pinned direction and fixed only the agreed layout, accessibility, state and copy findings.
Score: 19/24 Outpatient  Task path 3 · Truth 0 · Native fit 4 · States 4 · Access 4 · Specificity 4
Performance: Local headless Chromium profile (unthrottled, 1280×800, production preview): LCP 44–56 ms, CLS 0, no long tasks; 7–11 requests, ~163 KB content-length, home document transfer 3.3 KB. No throttling, no Lighthouse, no field data.
Task path 2 -> 3
Truth 0 -> 0
Native fit 3 -> 4
States 4 -> 4
Access 1 -> 4
Specificity 4 -> 4

What changed
- Tokens, src/styles/tokens.css:39-47,59 `--text-2xs` raised from 0.6875rem to 0.75rem; `--text-2xl` capped at 13vw and `--text-3xl` / `--display` at 14vw so display type shrinks with the viewport when user text doubles; `--gutter` is now `clamp(20px, 4vw, 48px)` so margins keep their default size instead of doubling.
- Shared CSS, src/styles/global.css:97-100,290-386,424-428,457,477-489,942-965,1003-1006 Equal-height `.card` is scoped to `.grid .card`; nav links flex and wrap while the toggle keeps `flex: none` and its 44px box; `.nav-link` line-height is 1; under 360px the nav gap drops to `--sp-2`; `.post-item` uses `minmax(0, 1fr)` and `.post-date` no longer forces nowrap; `.article-title` has the 14vw cap.
- About: the Toolbox card no longer runs under Services. At 375 the stack is 1558–1858, both cards sit inside it (1558–1717, 1733–1858) and Services starts at 1930; at 768 stack 1337–1560 and Services starts at 1632; same at 1280 and at root 32px.
- Work: the active medium lives in the URL (`?medium=video`) through `history.replaceState`, is restored on load and after Back from a case study, announces through the existing status line, and falls back to All for an unknown value. Direct links `/work/?medium=site` open filtered. Empty-state copy shortened.
- Home, Blog, 404: short-copy em dashes replaced.
- Styleguide: the local `.sg-display` clamp is capped at 14vw.
- Context: `.unslop-anything/chart.md` and `.unslop-anything/config.json` written.

Verified after treatment
- DOM probe: 40/40 page × width × theme combinations clean: 0 horizontal overflow, 0 clipped text, 0 unnamed controls, 0 contrast failures, 0 text under 12px (was 11px on badges, captions, browser URL, swatch meta).
- Largest text: root 32px at 375 and 320 has 0 horizontal overflow and 0 clipped text on all five pages (was 129–225px of overflow at 375); the toggle stays 44×44 and on screen. The nav wraps into a three-row, 169px header at root 32px on 375.
- Default text: 0 overflow at 320, 375, 768, 1280, 1920 on all five pages; nav stays one 65px row at 320. 200% zoom equivalent (640×400) clean on all five.
- Keyboard walk unchanged: 20/19/14/13/22 stops, skip link first, every stop shows the 2px focus ring. Lightbox focus return, Escape close, video facade → youtube-nocookie, reduced motion all unchanged.

Critical
- src/content/projects/meridian.md:2-9, src/content/projects/fault-line.md:2-9, src/content/projects/signal-drift.md:2-9, src/content/projects/daylight-archive.md:2-9, src/content/blog/hello-direction.md:2-5, src/content/blog/the-chaos-budget.md:2-5, src/pages/about.astro:33-56, README.md:79-88 Sample case studies, two posts and services are still presented as real work; confirmed placeholder by the owner. Not changed in this pass because it needs real content. -> Replace with real work and writing, or visibly label each item as sample and keep the site out of public view until then.

Waived
- tracked-caps-label, template-punctuation arrows and middle dots, em-dash in titles/meta/prose voice, decorative-numbering, status-dot on `.browser-dot`, hover-scale lift on buttons/cards, duplicate header/footer link names: pinned Atlas brand or confirmed false positive, recorded under Accepted in `.unslop-anything/chart.md` and in `ignoreRules`. With config, the detector leaves 18 `em-dash` hits, all title separators, meta strings or prose voice, none in short interface copy.

Worth keeping
- The identity survives untouched: Archivo italic display, paper/cobalt against navy/cyan, halftone and hairline textures, cut-corner mark, numbered game-UI framing.
- Hero at 1280×800 shows headline, lede and both actions without scrolling; 1920 container holds.
- Real buttons and links throughout; filter state now lives in the URL and the back button works; every target is at least 44px.
- Contact CTA stays one Tab from the About copy; the page now reads cleanly on a phone.
- One CSS bundle, no framework JS, SVG artwork, self-hosted fonts with swap; CLS 0 and no long tasks locally.

Not checked
- No real screen reader pass (VoiceOver/NVDA); keyboard and ARIA were checked with the DOM probe only.
- Headless Chromium only; Firefox and Safari were not run.
- Detail routes (`/work/[slug]`, `/blog/[slug]`), `/404`, RSS and social-card rendering are outside this five-page pass; the 14vw cap was added to the shared article title but not re-tested there.
- Real iOS Dynamic Type / Android font boosting was not emulated; largest text is approximated by root font-size 32px.
- Performance is the same local unthrottled profile, not Lighthouse, throttled, real-device or field data.
- Truth and copy checks must be rerun once real content replaces the placeholders.

Self-check
1. Cover the logo. As a set, no: the name, first-person voice, "direction" thread and dual palette tie the pages to Atlas; stripped of the copy, the italic-caps headline plus mono eyebrow formula is a familiar portfolio kit (fresh look), kept because the owner pinned the identity.
2. Neighbor test. A competitor portfolio would not get the paper/cobalt + navy/cyan dual palette with halftone and cut-corner game-UI framing from the same request; no change made.
3. Count the containers. Unchanged; this pass fixed geometry and copy, it did not add containers.
4. Count the colors. Unchanged; every color comes from tokens and all 40 probe combinations pass contrast.
5. Find the dots. Only `.browser-dot` decoration in the browser-chrome bar, recorded in the chart; no status dots.
6. Find the task. "See the work" and the About contact button stay where they were; About is readable on phones and Work keeps its filter through Back.
7. Run the detector. With config, 18 `em-dash` hits remain (titles, meta, prose voice), recorded above; `record.js --check` reports 24/24 links, 3/3 ids, 19/19 files kept.
8. The fresh look. A fresh reviewer said the set cannot belong to an unrelated product, but the repeated eyebrow / italic-headline / deck / rule formula, balanced aphorisms, polished sample blurbs and abstract placeholder art read as generated. No further code changed: those are the placeholder content reserved for the owner and the pinned brand frame.
9. What was not checked. Screen reader, Firefox/Safari, detail routes, throttled or field performance, real-device text scaling; listed under Not checked.

Rewritten
- src/pages/about.astro:65 "One person from first sketch to production build — fewer hand-offs, fewer things lost in translation." -> "One person from first sketch to production build. Fewer hand-offs, fewer things lost in translation." (short-copy em-dash)
- src/pages/about.astro:109 "The fastest way to reach me is on GitHub. Email is on the way — I'll add it here once it's set up." -> "The fastest way to reach me is on GitHub." (setup note on a public page, short-copy em-dash)
- src/pages/work/index.astro:62 "Nothing in this medium yet — try another filter." -> "Nothing in this medium yet. Try another filter." (short-copy em-dash)
- src/pages/blog/index.astro:42 "No posts yet — the first one is on its way." -> "No posts yet. The first one is on its way." (short-copy em-dash)
- src/pages/index.astro:81 "No posts published yet — the first one is on its way." -> "No posts published yet. The first one is on its way." (short-copy em-dash)
- src/pages/404.astro:14 "This page doesn't exist — or it moved. No problem. Here's the way back." -> "This page doesn't exist, or it moved. No problem. Here's the way back." (short-copy em-dash)
