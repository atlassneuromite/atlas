# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two equal primary audiences, both evaluating whether Henry de Castro can take a product from first direction through design and a shipped front-end build:

- **Hiring managers and recruiters** assessing fit for full-time roles where design and front-end meet.
- **Freelance clients** — founders, product teams, and small studios — deciding whether to start a project with him.

Blog readers are a secondary audience: the writing builds trust and supports SEO/GEO discoverability. The main action for both primary audiences is getting in touch; GitHub is the only live contact path today, with email and social links to be added later.

## Product Purpose

Atlas is Henry de Castro's portfolio and mini blog. It presents case studies of design and front-end work, publishes field notes, and gives visitors one clear sense of how Henry works so they can decide to reach out. Success means a visitor leaves knowing what he does, what he stands for, and how to contact him — and, once real work is published, sees enough proof to start that conversation.

## Positioning

One person takes a project from direction to done: deciding what it is for before designing anything ("direction before pixels"), then moving between interface design and front-end code through to the production build with fewer hand-offs. The work is meant to carry a point of view and human judgment — the reason to choose this over a generic AI website builder or a template.

## Operating Context

- Static site built with Astro, plain CSS, and TypeScript, deployed on Cloudflare Pages at `atlassneuromite.pages.dev`.
- Content is written in Markdown in the repository (content collections); there is no hosted CMS.
- Visitors arrive on desktop and mobile, from job applications, freelance referrals, search, and shared links.
- The owner edits content in-repo and checks visual changes against `/styleguide`.

## Capabilities and Constraints

- **Zero cost:** no paid hosting, domains, or services. Static output only — no SSR or server adapters.
- **Stack:** Astro with TypeScript strict, plain CSS (no Tailwind), self-hosted fonts, Markdown content collections.
- **Content model:** projects (with ordered media galleries of images, video, and website showcases) and blog posts (with drafts hidden everywhere, RSS feed, and sitemap).
- **Media rules:** images open in a lightbox; YouTube videos show a facade and only load a `youtube-nocookie` embed on click (poster or YouTube thumbnail); website showcases use a screenshot in a browser-chrome frame with an outbound link, never live iframes.
- **Theme:** light and dark modes. The choice persists in `localStorage`; with no stored choice the site follows the visitor's OS.
- **Internal pages:** `/styleguide` and the 404 page are `noindex`.
- **Contact:** GitHub (`atlassneuromite`) is the only confirmed contact channel. Email and social links are undecided and to be added later.
- **Content status:** all current site content is sample placeholder copy (see Evidence on Hand).

## Brand Commitments

- **Name:** Atlas. **Author:** Henry de Castro.
- **Voice:** "loud but not too loud, chill in the chaos" — confident and playful, never shouty or corporate.
- **Binding reference:** game-UI / Persona 3 Reload–inspired structure held at restrained volume, operating within one visual system and a strict limit on how much can be loud at once.
- **Design discipline:** all visual values live in `src/styles/tokens.css`; components do not hard-code colors. Visual direction is pinned by the existing site, not up for replacement during refinement work.

## Evidence on Hand

- **Everything is placeholder.** The four project case studies (`src/content/projects/`), the blog posts (`src/content/blog/`, including one draft), the about page bio and services, and all artwork in `public/media/*.svg` are sample content written or drawn to demonstrate the structure. None of it is real client work, real writing, or real proof.
- **Placeholder media:** project artwork SVGs, a demo YouTube id (`M7lc1UVf-VE`), and a share card (`public/og.png`, generated from `public/og.svg`).
- **Real facts:** the name Henry de Castro, the GitHub handle `atlassneuromite`, and the practice description (design × front-end, direction first).
- **Absent — do not invent:** real case studies, client names or logos, testimonials, quotes, metrics, press mentions, availability dates, pricing, or email/social handles.

## Product Principles

1. **Direction before pixels.** Decide what a project is for before designing or building it; that judgment should show in the work and the writing.
2. **One person, sketch to production.** Design and front-end live in the same pair of hands, so fewer things get lost in translation.
3. **Proof must be real.** Never present placeholder work, sample writing, or invented numbers as evidence. Show the work honestly, and mark what is sample.
4. **Static, fast, cheap to run.** Static output, tiny JavaScript, and zero running cost are design decisions, not afterthoughts.
5. **Own the point of view.** Make the site feel like a person with taste and judgment — the opposite of a generic AI-generated or template site.

## Accessibility & Inclusion

- Body text contrast at least 4.5:1; large text and UI at least 3:1 (verified on the styleguide).
- Keyboard-operable controls with visible focus; skip link; lightbox closes on Escape and restores focus.
- Touch targets at least 24px, with 44px for primary controls (nav links, theme toggle, filters, lightbox close).
- Respect `prefers-reduced-motion`: remove entrance and hover movement while keeping color and state feedback.
- Correct heading order on every page, and semantic markup for figures, status messages, and definitions.
