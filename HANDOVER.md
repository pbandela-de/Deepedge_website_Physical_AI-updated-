# DeepEdge.ai — WordPress → Next.js Migration (Agent Handover)

> Progress: ~88%. Site live in Docker on :3102. Owner reviews each change.
> **SESSION STARTUP:** Every new session MUST read this file, `AGENTS.md`, `docs/page-section-inventory.csv`,
> and scan `.agents/skills/` before making any changes.

## 1. Objective

Rebuild the 35-page WordPress/Elementor site as a pixel-faithful Next.js 16 +
TypeScript app (`deepedge-react/`), zero runtime dependence on WordPress/Hostinger.
Developer edits code after migration (no Elementor). Work one page at a time.

**End state:** All 35 pages migrated, all 43 widgets functional, Docker preview
working, SMTP configured, production domain deployed, WP retired.

---

## 2. Design Rules (BINDING — every section/page)

1. **Font:** Montserrat only (300–800; IBM Plex Mono for code contexts).
2. **Container:** content max-width **1140px**, centered, 24px gutters
   (`width: min(1140px, 100% - 48px)`). Header bar is 1188px outer (1140 + gutters).
3. **Page background:** `#F7F9FB` unless a section defines its own.
4. **Alignment:** content left edge = logo left edge; right edge = CONNECT
   right edge (single 1140 grid; verified 150/1290px @1440w).
5. **Logo:** `/deepedge-logo.png` (local, 36px header height). No remote logos.
6. **Buttons:** CONNECT-blue `#316FF7`, white text, hover darken + lift.
7. **Horizontal sliders** for hero/strips; vertical tab rails only as 1px indicators.

---

## 3. Current State (verified: build clean, 41/41 routes HTTP 200, Docker HTTP 200)

### Routes
- **34 content routes + `/` + 6 blog posts** (`trailingSlash: true`)
- `/home-aug` → `/` (redirect)
- Dead links redirected: `/construction/` → `/construction-2/`, `/contact/` → `/#contact-form`, `/solutions/` → `/#industry-showcase`
- Root post slugs → `/blog/<slug>/`

### Header
- `Header.tsx` + `header.css`: local logo (36px), 80/75/70px height breakpoints
- Uppercase 500 nav, full Solutions mega menu, Resource/About dropdowns
- CONNECT CTA, hamburger ≤900px
- **PLATFORM** (header, footer, in-page “Back to Platform”) uses `HashNav` + `src/lib/scrollToHash.ts`: remembers `#platform`, waits until the node exists, then **instant-snaps** (fights App Router scroll-to-top). Do not `preventDefault` only on home and hope the hash survives. Logo click clears a pending hash.
- CONNECT still scrolls to layout `#contact-form` on the current page.

### Global chrome
- **ContactSection** + **Footer** live in `layout.tsx` (every route). Homepage `page.tsx` must not render a second footer or contact block.
- **RouteFade** — short opacity animation on pathname change (`prefers-reduced-motion` respected).
- **No emojis** — Font Awesome / SVG only (`.cursor/rules/no-emojis.mdc`).

### Platform inner pages (Data, Label, Train, Evaluate, Deploy, Device Farm, Market)
- Shared **1140px + 24px gutters + 72px section padding** via `src/content/platform-rhythm.css` (imported after each page CSS). Match Market `.mp-container` / `.mp-section`.
- **Tabs:** `WidgetPage` runs `initMigratedTabs` after mount. Do not rely on migrated IIFEs that call `document.currentScript.closest(...)` (scripts are injected on the page root). Right-hand preview height tracks the tab column.

### Homepage Sections (10 on-page + global chrome)
1. **HeroSlider** — 7-slide horizontal slider (intro + Vision/Audio/TimeSeries/Agentic/Pre-Built/Tailored)
2. **PartnersStrip** — logos 72px desktop / 56px mobile
3. **Platform Intro** — `.de-platform-intro` section, `deepedge-container`, `id="platform"`
4. **Platform Slider** — tab slider (DATA/ANALYZE/INTEGRATE/AUTOMATE)
5. **Industry Showcase** — working carousel, 4 tabs (Vision 5 cards, Audio 2, Time 1, Agentic 1)
6. **Process Management** — process tabs
7. **Advantage** — advantage section
8. **CTA** — call to action
9. **Customer Success** — testimonials carousel (4 case studies), auto-slide, touch swipe, keyboard nav
10. **Blog Carousel** — latest posts

Contact + Footer are **not** homepage-only; they come from `layout.tsx`.

### Widget-Script Alignment
- `page.tsx` does `slice(1)` on both `widgets[]` and `scripts[]` (skips hero)
- Widget N ↔ Script N must stay aligned
- Customer success HTML = widget[6], JS = scripts[6]
- NEVER put `<script>` tags in widgets array
- Scripts must be self-executing IIFEs, NOT `DOMContentLoaded` listeners

### Backend
- `/api/contact/` + `/api/application/`: Zod validation, Nodemailer SMTP (dev-log fallback)
- Rate limits, JSON logs, `.env.example`
- SMTP creds NOT yet set (dev mode)

### SEO/Blog
- Rebranded titles, extracted descriptions, OG images, canonicals
- `sitemap.ts` (40 URLs) + `robots.ts`
- Markdown blog (`content/blog/*.md`, 6 posts)

### Media
- All local (`public/` 37MB after 720p diet)
- YouTube → watch links; outbound hrefs only
- Zero remote refs verified

### Docker
- `Dockerfile` + `.dockerignore`, standalone, :3102
- Container: `deepedge-web`

---

## 4. Project Structure

```
deepedge-react/
  src/app/page.tsx               # home: HeroSlider → PartnersStrip → WidgetPage
  src/app/<slug>/page.tsx        # 34 routes (metadata via PAGE_SEO)
  src/app/blog/[slug]/page.tsx   # markdown posts
  src/app/api/{contact,application}/route.ts
  src/app/layout.tsx             # fonts, Header, HashNav, RouteFade, ContactSection, Footer
  src/app/site-chrome.css        # 1140 grid, hash-pending hide, route fade
  src/components/
    HeroSlider.tsx (+Client) / hero-slider.css
    Header.tsx / header.css / mega-menu.css / megaPanel.ts
    HashNav.tsx / RouteFade.tsx
    PartnersStrip(.tsx/Client) / WidgetPage.tsx / ContactSection.tsx
    ApplicationFormBridge.tsx / supplement.css / contact-section.css
    Footer.tsx / footer.css
  src/content/
    home_aug.data.ts             # HOME: widgets[], scripts[]
    home_aug.css                 # HOME: all section CSS including customer success
    platform-rhythm.css          # Data-family + Device Farm + Market section rhythm
    <slug>.css + .data.ts (35)
  src/lib/{seo,blog,validation,mailer,rate-limit,logger,unwrapHtml,scrollToHash,initMigratedTabs}.ts
  src/types/swiper.d.ts
  scripts/{localize.py,download_media.py,media-mapping.json}
  content/blog/*.md
  design-tokens.{json,css}
  Dockerfile
  .env(.example)
  .agents/skills/ponytail/SKILL.md  # anti-over-engineering rules
```

---

## 5. Remaining Work (~12%)

| # | Task | Target | Status |
|---|------|--------|--------|
| 1 | SMTP credentials | Real form email delivery | Dev-log mode |
| 2 | `train`/`label` base64 blobs | Extract to separate files | ~2MB wasted in data |
| 3 | `case-study-new-design` placeholder | Fill with real content | Empty in handover |
| 4 | Mobile QA pass | Screenshot verification | Hero readability pending |
| 5 | Production domain | `NEXT_PUBLIC_SITE_URL`, DNS, WP retirement | Not started |
| 6 | Widget 3/4/5 HTML wrappers | Clean `<html>/<body>` tags | Like Widget 2 cleanup |
| 7 | Script execution verification | FAQ IIFEs still use `currentScript`; platform tabs use `initMigratedTabs` | Spot-check FAQ |

---

## 6. Source References (read-only)

- `DeepEdge_Client_Handover_Package/DeepEdge_Page_Source_Code_Extracted/`
  (35 pages, `page_inventory.csv`)
- Live WP reference may be offline — treat handover + this repo as truth
- `docs/page-section-inventory.csv` — full 35-page inventory with sections, widgets, scripts

---

## 7. Installed Skills

| Skill | Purpose | When |
|-------|---------|------|
| `ponytail` | Prevent over-engineering, YAGNI, token discipline | Always active |
| `vercel-react-best-practices` | React/Next.js performance | All React work |
| `web-design-guidelines` | UI audit compliance | Before UI audits |
| `frontend-design` | New design direction | Net-new chrome only |
| `find-skills` | Discover more skills | As needed |
| `impeccable` | Polish UI/UX | When polishing |
| `token-optimizer` | Context window efficiency | When context tight |

---

## 8. Token Optimization Rules

### Reading Strategy
1. **Read HANDOVER first** — get state, rules, file map. Never re-read files you already know.
2. **Search before reading** — use `grep`/`glob` to find exact lines, not full-file reads.
3. **Read with offsets** — never read 15–60KB widget files whole. Use `offset`/`limit`.
4. **One sample** — read one `*.data.ts` to understand pattern, not all 35.
5. **Skip bulk data** — never paste `train`/`label` base64 blobs or full CSS into context.

### Writing Strategy
1. **Edit, don't rewrite** — use `edit` tool with `oldString`/`newString`, not full file rewrites.
2. **Batch edits** — group related changes into single operations.
3. **Extend scripts** — bulk content changes → `scripts/localize.py`, re-run, rebuild.
4. **No speculative code** — follow ponytail rules. Do exactly what's asked, stop when done.

### Verification Strategy
1. **Build first** — `npm run build` catches type errors before Docker.
2. **Docker for preview** — never start second server on :3102.
3. **curl checks** — `curl | python3` markers/counts for quick verification.
4. **Screenshots** — owner supplies marked screenshots for taste calls.

---

## 9. Standing Owner Rules (always in force)

- **Git:** commit/push only when the owner asks. This session: commit + push requested. Repo: `pbandela-de/Deepedge-final-website-convert-wordpress-to-node-js`, branch `main`. Never force-push.
- **Skills:** apply all installed skills on every task and state which lens was used.
- **Responsive:** every CSS/component change MUST include responsive styles for
  all breakpoints (desktop ≥1024px, tablet 768–1023px, mobile <768px). Test at
  1440px, 1024px, 768px, 375px before marking done.
- **Data file escaping:** `home_aug.data.ts` stores widgets as single-line strings;
  actual newline bytes (0x0a) break the parser. All line breaks must be literal
  `\n` (two chars). HTML quotes must be `\"` (backslash-quote).
- **Widget-script alignment:** page.tsx does `slice(1)` on both arrays. Widget N ↔ Script N
  must stay aligned. Customer success JS MUST be in `scripts` array, NEVER as a widget entry.

---

## 10. Session Startup Checklist

Every new agent session MUST execute this before any work:

1. Read `HANDOVER.md` (this file) — get current state, rules, file map.
2. Read `AGENTS.md` — get Next.js agent rules.
3. Read `docs/page-section-inventory.csv` — get page inventory.
4. Scan `.agents/skills/` — load all installed skills.
5. Verify Docker: `docker ps | grep deepedge-web` (port 3102).
6. Check git: `git -C /tmp/deepedge-repo status` (should be clean).

---

## 11. Verify Commands

```bash
npm run build                                  # must be clean
docker build -t deepedge-web . && docker run -d -p 3102:3102 --env-file .env --name deepedge-web deepedge-web
curl -s http://localhost:3102/ | grep -c deepedgeHero  # expect 0 (new hero)
# 41-route check: / + 34 slugs + 6 /blog/<slug>/
```
