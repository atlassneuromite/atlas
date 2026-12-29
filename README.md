# Atlas

Portfolio + mini blog for **Henry de Castro** — a static site built with [Astro](https://astro.build), plain CSS, and Markdown. Hosted free on Cloudflare Pages at `atlassneuromite.pages.dev`.

- **Work** — case studies with images, YouTube video, and website showcases
- **Blog** — Markdown posts with RSS
- **Styleguide** (`/styleguide`) — internal, noindex visual reference

Everything is static HTML/CSS/JS. No server, no database, no hosting bill.

---

## Run it locally

```bash
pnpm install
pnpm dev
```

Open the URL it prints (usually <http://localhost:4321>). `pnpm build` makes the production site in `dist/`; `pnpm preview` serves the built site.

> Agents / background terminal: `pnpm exec astro dev --background`, then `astro dev status`, `astro dev logs`, `astro dev stop`.

---

## Write a blog post

Create a file in `src/content/blog/` — the filename becomes the URL.

```md
---
title: My new post
description: One sentence that shows up in the list, RSS, and search engines.
date: 2026-12-20
tags: [design, code]
draft: false
---

Markdown goes here. `draft: true` hides it everywhere until you flip it.
```

`src/content/blog/hello-direction.md` → `/blog/hello-direction/`.

## Add a project

Create a file in `src/content/projects/`.

```md
---
title: Project name
summary: One-line pitch shown on cards.
year: 2026
role: Design · Front-end
stack: [Astro, CSS]
cover: /media/cover-signal.svg      # 16:10 image
mediaType: image                     # image | video | site (badge on the card)
featured: true                       # shows on the home page
order: 1                             # sort order on /work
media:                               # gallery, any mix of the three types
  - type: image
    src: /media/poster-01.svg
    alt: Describe the image for screen readers
    caption: Optional caption
  - type: video
    youtubeId: M7lc1UVf-VE
    title: Video title
    poster: /media/video-poster.svg  # optional; without it YouTube's thumbnail is used
  - type: site
    url: https://example.com
    screenshot: /media/site-shot.svg
    title: Site name
---

Write the case study in Markdown.
```

---

## Before you publish — replace the placeholders

| What | Where | Note |
|---|---|---|
| **Project artwork** | `public/media/*.svg` | The SVGs are original placeholders. Replace with real work — or drop real images in `public/media/` and update paths. Resize to ~1600–2000px wide, compress (WebP/AVIF/JPG, ideally < 400 KB). |
| **YouTube video** | `fault-line.md` → `youtubeId` | `M7lc1UVf-VE` is a demo id. Swap in your own. Keep the video unlisted/public on YouTube; the page only loads a poster until clicked. |
| **Social share image** | `public/og.png` (source: `public/og.svg`) | A 1200×630 PNG is already exported from `og.svg` and wired into `Base.astro`. Replace it with your own share card if you like — keep it 1200×630 and re-export from the SVG source. |
| **Email** | `src/pages/about.astro` | The contact section currently points to GitHub. Add your email when ready. |
| **Social links** | `src/components/Footer.astro` | GitHub is linked; add whatever else you use. |
| **Sample copy** | projects + blog posts + about page | Written as believable examples. Rewrite in your own voice. |

## Design system

- All colors, type, spacing, and motion live in `src/styles/tokens.css`.
- Light mode is "Daylight Archive" (paper + cobalt); dark mode is "Dark Hour" (navy + cyan). The nav toggle persists the choice in `localStorage`; with no choice it follows the visitor's OS.
- Never hard-code a hex value in a component — use the token.
- `/styleguide` renders every token and media component in one place. Use it as visual QA after changes.

**Media rules**

- One frame component, three types: image (opens in lightbox), YouTube video (facade → click to load `youtube-nocookie`), website (browser-chrome frame + link out). No live iframes for sites.
- Images and covers use fixed aspect ratios so nothing jumps while loading.

---

## Publishing (git for beginners)

The whole site lives in git and auto-deploys on every push. The everyday loop:

```bash
git status                 # what changed?
git add -A                 # pick everything you changed
git commit -m "what I did" # save a snapshot with a message
git push                   # upload → Cloudflare rebuilds the live site
```

First time on a new machine: `gh auth login` (browser login) so `git push` works without passwords.

### One-time: Cloudflare Pages (free)

1. Sign up at <https://dash.cloudflare.com> (free, no card).
2. **Workers & Pages → Create → Pages → Connect to Git** → authorize GitHub → pick this repo.
3. Project name: **`atlassneuromite`** (this becomes `atlassneuromite.pages.dev`).
4. Build settings:
   - Framework preset: **Astro**
   - Build command: `pnpm build`
   - Output directory: `dist`
5. Add environment variable `NODE_VERSION` = `22` (or newer) if the build complains about Node.
6. **Save and Deploy.** The first build takes ~1 minute; you'll get `https://atlassneuromite.pages.dev`.

After that: `git push` → Cloudflare rebuilds automatically. Every branch/PR also gets its own preview URL for free. The `site` URL in `astro.config.mjs` powers canonical links, sitemap, and RSS — update it there if the URL ever changes.

### Free subdomain later (optional)

`atlassneuromite.pages.dev` costs nothing forever. If you want `atlassneuromite.is-a.dev` later, it's free via a GitHub pull request to the is-a.dev registry; add the CNAME in Cloudflare's DNS tab and add the new domain to the Pages project.

---

## Why this stays free

| Piece | Cost | Why |
|---|---|---|
| Astro build | $0 | Runs locally or on Cloudflare's build minutes (500/mo free) |
| Hosting | $0 | Cloudflare Pages: unlimited bandwidth & requests on the free tier |
| Domain | $0 | `*.pages.dev` subdomain, free TLS included |
| Blog CMS | $0 | Markdown in the repo — no SaaS subscription |
| Video | $0 | YouTube hosts the file and its bandwidth; page loads only a poster |
| Fonts | $0 | Open-source Archivo, Inter, JetBrains Mono self-hosted from npm |
| Search (later) | $0 | Pagefind builds a static index at deploy time — add when the post list gets long |
| Analytics (later) | $0 | Cloudflare Web Analytics, cookieless |
| Comments (later) | $0 | giscus via GitHub Discussions, if you ever want them |

**Guardrails:** keep the output static (no SSR/adapters), no paid plugins, no custom TLD. If the repo ever gets large, move big media to Cloudflare R2's free tier (10 GB).

---

## Structure

```
src/
  content/
    blog/            Markdown posts
    projects/        Markdown case studies
  content.config.ts  Schemas for both collections
  styles/
    tokens.css       All design tokens + theme palettes
    global.css       Base styles + components
  layouts/Base.astro HTML head, theme no-flash script, nav/footer
  components/        Nav, Footer, ProjectCard, ProjectMedia, Lightbox
  pages/             /, /work, /blog, /about, /styleguide, /rss.xml, 404
  lib/utils.ts       Date formatting, reading time
public/
  media/             Artwork + placeholder SVGs
  favicon.svg, og.png (source: og.svg)
astro.config.mjs     Site URL, sitemap, syntax theme
```

Built with Astro 7. Deployed from GitHub to Cloudflare Pages.
