## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Skills workflow

Global skills live in `~/.config/opencode/skills/`. Use one primary skill per phase — don't stack competing style prompts in the same pass.

- **UI design & visual polish — `impeccable`:** Start with `impeccable init` if there's no `DESIGN.md` yet. Use `shape` for a new page/section, `layout`/`typeset` for reading views, `adapt`/`harden` for responsive and edge states, `critique`/`polish` after content lands. Respect `src/styles/tokens.css` — no hard-coded hex outside tokens. Check `/styleguide` after visual changes.
- **Platform correctness — `modern-web-guidance`:** Before implementing HTML/CSS/client-side JS (theme toggle, mobile nav, lightbox, forms, dialogs, view transitions, scroll/animation), follow the skill — it searches current platform guidance via `npx modern-web-guidance`.
- **AI-look audit — `unslop-anything`:** Run as a separate pass after Impeccable, reviewing screenshots of the home, work, blog, about, and styleguide pages. Use `review` to assess, `treat` to fix findings.
- **Lean code — `ponytail` and `karpathy-guidelines`:** Keep changes surgical; avoid new dependencies or abstractions unless clearly needed. Use `ponytail-review` on a diff and `ponytail-audit` for the whole repo.
- **Feature flow — mstack:** `grill-with-docs` → `to-spec` → `tdd` → `implement` → `code-review`. Skip `/setup-matt-pocock-skills` unless we want its issue-tracker/triage setup. Matt's plain `tdd` and `teach` live alongside pstack's renamed `pstack-tdd` and `pstack-teach`.
- **Hard bugs & refactors — pstack:** Start with `poteto-mode`; use `architect`, `interrogate`, `pstack-tdd`, or `pstack-teach` as needed. Avoid `/setup-pstack` in OpenCode — its Cursor model routing doesn't map.
- **Before push/PR — gstack:** `/gstack-review` on a diff, `/gstack-ship` when ready to open a PR, `/gstack-office-hours` for a new product/page idea. Only the core pack is installed; browser skills need `~/gstack/setup --host opencode` first.

Project guardrails: keep the site static on Cloudflare Pages (no SSR/adapters), use the existing design tokens, keep fonts self-hosted, and run `pnpm build` before treating a change as done.
