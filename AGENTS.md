# DeepEdge.ai — Agent Rules

## Project Overview

WordPress → Next.js 16 migration of 35-page B2B AI platform site.
Stack: Next.js 16 + TypeScript + Tailwind (minimal) + custom CSS.
Docker preview on `localhost:3102`.

## Session Startup

Before ANY work, read in this order:
1. `HANDOVER.md` — current state, rules, file map
2. `AGENTS.md` — this file
3. `docs/page-section-inventory.csv` — page inventory
4. `.agents/skills/ponytail/SKILL.md` — anti-over-engineering rules
5. Verify Docker: `docker ps | grep deepedge-web`

## Token Optimization (MANDATORY)

### Reading
- **Search first, read second.** Use `grep`/`glob` to find exact lines before reading files.
- **Read with offsets.** Never read entire 15–60KB files. Use `offset`/`limit`.
- **One sample rule.** Read ONE `*.data.ts` to understand pattern, not all 35.
- **Skip bulk data.** Never paste base64 blobs, full CSS, or large JSON into context.
- **Use Task tool for exploration.** Delegate multi-file searches to agents.

### Writing
- **Edit, don't rewrite.** Use `edit` tool with `oldString`/`newString`.
- **Batch operations.** Group related changes into single tool calls.
- **No speculative code.** Follow ponytail rules. Do exactly what's asked.
- **No emojis.** Use Font Awesome or SVG icons. See `.cursor/rules/no-emojis.mdc`.
- **Stop when done.** Don't refactor unrelated code or add features not requested.

### Verification
- **Build first.** `npm run build` catches errors before Docker.
- **One Docker container.** Never start second server on :3102.
- **Quick checks.** `curl | python3` markers/counts for verification.

## File Map (Key Files)

```
src/app/page.tsx                    # Home page orchestrator
src/app/<slug>/page.tsx             # 34 content routes
src/content/home_aug.data.ts        # Home widgets[] + scripts[]
src/content/home_aug.css            # Home section CSS
src/components/WidgetPage.tsx       # Widgets + initMigratedTabs
src/components/HeroSlider.tsx       # Hero slider (client component)
src/components/Header.tsx           # Header with mega menu
src/components/HashNav.tsx          # /#platform after inner-page navigations
src/lib/seo.ts                      # PAGE_SEO metadata
src/lib/scrollToHash.ts             # pending hash + snap-to-section
src/content/platform-rhythm.css     # Data-family section padding/gutters
design-tokens.css                   # CSS custom properties
```

## CSS Architecture

- `design-tokens.css` — CSS variables (colors, spacing, fonts)
- `globals.css` — base styles, Tailwind imports
- `home_aug.css` — ALL homepage section CSS (14K+ lines)
- Section-specific CSS in `src/content/<slug>.css`
- `platform-rhythm.css` — shared inner-page 1140/72px (import after page CSS)
- **No Tailwind utility classes in JSX** — use CSS classes

## Widget-Script Alignment

`home_aug.data.ts` structure:
- `widgets[]` — HTML strings for each section
- `scripts[]` — IIFE JavaScript strings
- `page.tsx` passes `home_aug` data to `WidgetPage` unchanged

**Rules:**
- Scripts run in array order; the Advantage widget has no script
- Customer success JS = `scripts[3]`, HTML = `widgets[4]`
- NEVER put `<script>` tags in widgets array
- Scripts must be self-executing IIFEs `(function(){...})()`
- NOT `DOMContentLoaded` listeners (they won't fire)

## Data File Escaping

`home_aug.data.ts` stores widgets as single-line strings:
- Actual newline bytes (0x0a) break the parser
- All line breaks = literal `\n` (two chars)
- HTML attribute quotes = `\"` (backslash-quote)
- Template literals inside widgets = `\`` (backslash-backtick)

## Responsive Breakpoints

Every CSS/component change MUST include:
- Desktop ≥1024px
- Tablet 768–1023px
- Mobile <768px

Test at: 1440px, 1024px, 768px, 375px

## Git Rules

- Stage changes, show diff + message for approval before EVERY commit
- Never push without explicit "push" command
- Repo: `pbandela-de/Deepedge-final-website-convert-wordpress-to-node-js`
- Branch: `main`

## Docker

- Container: `deepedge-web`, port `3102`
- Never start second server on same port
- Rebuild: `docker stop deepedge-web && docker rm deepedge-web && docker build -t deepedge-web . && docker run -d --name deepedge-web -p 3102:3102 --env-file .env deepedge-web`

## Common Tasks

### Add new homepage section
1. Add HTML to `widgets[]` in `home_aug.data.ts`
2. Add IIFE script to `scripts[]` at same index
3. Add CSS to `home_aug.css` with responsive breakpoints
4. Rebuild Docker

### Fix CSS alignment
1. Check `design-tokens.css` for container/spacing vars
2. Check section's parent div structure (WidgetPage wraps in `<div><div>`)
3. Use `deepedge-container` class for 1140px centering
4. Test at all breakpoints

### Edit content
1. Find file: `grep -r "content" src/content/`
2. Edit with `edit` tool (not rewrite)
3. Rebuild Docker
