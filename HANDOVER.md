# DeepEdge.ai — WordPress → Next.js Migration (Agent Handover)

> Progress: ~88%. Site live in Docker on :3102. Owner reviews each change.
> **SESSION STARTUP:** Every new session MUST read this file, `AGENTS.md`, `docs/INVENTORY.md`,
> `design-tokens.json`, and scan `.agents/skills/` before making any changes.
> Single source for agents: this file → `docs/INVENTORY.md` → `design-tokens.json` → specific files.

## 1. Objective
Rebuild the 35-page WordPress/Elementor site as a pixel-faithful Next.js 16 +
TypeScript app (`deepedge-react/`), zero runtime dependence on WordPress/Hostinger.
Developer edits code after migration (no Elementor). Work one-by-one.

## 2. Design rules (BINDING — every section/page)
1. **Font:** Montserrat only (300–800; IBM Plex Mono for code contexts).
2. **Container:** content max-width **1140px**, centered, 24px gutters
   (`width: min(1140px, 100% - 48px)`). Header bar is 1188px outer (1140 + gutters).
   Narrower blocks (forms 760px, articles 780px) sit inside the grid.
3. **Page background:** `#F7F9FB` unless a section defines its own.
4. **Alignment:** content left edge = logo left edge; right edge = CONNECT
   right edge (single 1140 grid; verified 150/1290px @1440w). Hero rail docks
   to container right (`right: max(24px, 50% - 570px)`).
5. **Logo:** `/deepedge-logo.png` (local, 36px header height). No remote logos.
6. **Buttons:** CONNECT-blue `#316FF7`, white text, hover darken + lift.
7. **Horizontal sliders** for hero/strips; vertical tab rails only as 1px indicators.

## 3. Current state (verified: build clean, 41/41 routes HTTP 200, Docker HTTP 200)
- **34 content routes + `/` + 6 blog posts** (`trailingSlash: true`; `/home-aug`→`/`;
  dead links redirected: `/construction/`→`/construction-2/`,
  `/contact/`→`/#contact-form`, `/solutions/`→`/#industry-showcase`,
  root post slugs→`/blog/<slug>/`).
- **Header** (`Header.tsx`+`header.css`): local logo (36px), 80/75/70px, centered
  uppercase 500 nav, full Solutions mega menu (verbatim CSS + `megaPanel.ts`),
  Resource/About dropdowns, CONNECT, hamburger ≤900px. FA via npm, fonts local.
- **Home**: custom 7-slide horizontal `HeroSlider` (owner copy verbatim; intro +
  Vision/Audio/TimeSeries/Agentic/Pre-Built/Tailored) → PartnersStrip (logos
  72px desktop/56px mobile) → Platform intro → Platform Slider → Industry
  Showcase (working carousel with tab switching) → Process Management →
  Advantage → CTA → **Customer Success** (testimonials, new) → Blog Carousel →
  ContactSection → Footer. Supplement section removed (was redundant).
- **HeroSlider details**: 1px right rail w/ 8s progress, no arrows, no keyboard,
  swipe + tab clicks, 8s **always-advance** autoplay (hover-pause removed — it
  desynced the CSS progress from slides), local `public/hero/` videos (intro
  720p+poster, rest preload-none), readability pass (scrim, eyebrow,
  text-shadow, blue CTAs). Snapshots for revert were in `/tmp` (volatile —
  treat as expired).
- **Industry Showcase carousel**: fully functional — Script 2 uses self-executing
  IIFE (not DOMContentLoaded), Widget 2 HTML clean (no `<html>/<body>` wrapper).
  4 tabs (Vision 5 cards, Audio 2, Time 1, Agentic 1), arrow nav, dot nav,
  5s autoplay, touch swipe. All images local (`/images/unsplash/`). Responsive
  padding (24px tablet, 20px mobile, 16px small), tab heights scaled (120px
  desktop → 85px small), dots 16px below carousel, description left-aligned
  at container edge (commit `4b74780`).
- **Customer Success**: testimonials carousel (4 case studies) with tab switching,
  auto-slide (5s), hover pause, touch swipe, keyboard nav. CSS in `home_aug.css`
  (`.deepedge-customer-success`). Script injected via WidgetPage scripts array.
- **WidgetScript alignment**: page.tsx slices both `widgets[0]` and `scripts[0]`
  (hero is replaced by HeroSlider). Widget N → Script N mapping must stay aligned.
  Customer success JS MUST be in `scripts` array, NOT as a widget entry.
- **Backend** (`/api/contact/`, `/api/application/`): Zod, Nodemailer SMTP w/
  dev-log fallback, rate limits, JSON logs, `.env.example`. UI: form bridge +
  contact section. SMTP creds NOT yet set (dev mode).
- **SEO/blog**: rebranded titles, extracted descriptions, OG images, canonicals,
  `sitemap.ts` (40 URLs) + `robots.ts`; Markdown blog (`content/blog/*.md`, 6 posts).
- **Media**: all local (`public/` 37MB after 720p diet); YouTube → watch links;
  outbound hrefs only (deepedge.ai, drive files). Zero remote refs verified.
- **Docker**: `Dockerfile` + `.dockerignore`, standalone, :3102, verified.
- Reference folders changed: `deepedge-journey---3rd version/` is GONE; current
  assets live in workspace `dist/` (videos, `deepedge-logo.png`).

## 4. Sources (read-only; never edit)
- `DeepEdge_Client_Handover_Package/DeepEdge_Page_Source_Code_Extracted/`
  (35 pages, `page_inventory.csv`).
- Live WP reference may be offline — treat handover + this repo as truth.

## 5. Files (hand-editable; content files edited directly)
```
deepedge-react/
  src/app/page.tsx               # home: HeroSlider → PartnersStrip → WidgetPage → ContactSection
  src/app/<slug>/page.tsx        # 34 routes (metadata via PAGE_SEO)
  src/app/blog/[slug]/page.tsx   # markdown posts
  src/app/api/{contact,application}/route.ts
  src/app/layout.tsx             # local fonts, FA, SiteHeader/Header, footer
  src/components/HeroSlider.tsx (+Client) / hero-slider.css
  src/components/Header.tsx / header.css / mega-menu.css / megaPanel.ts
  src/components/PartnersStrip(.tsx/Client) / WidgetPage.tsx / ContactSection.tsx
  src/components/ApplicationFormBridge.tsx / supplement.css / contact-section.css
  src/content/home_aug.data.ts   # HOME: widgets[], scripts[], supplement (see structure note)
  src/content/home_aug.css       # HOME: all section CSS including customer success
  src/content/<slug>.css + .data.ts (35) | src/lib/{seo,blog,validation,mailer,rate-limit,logger}.ts
  src/types/swiper.d.ts | scripts/{localize.py,download_media.py,media-mapping.json}
  content/blog/*.md | design-tokens.{json,css} | Dockerfile | .env(.example)
```
- **Home data file structure** (`home_aug.data.ts`):
  - `widgets[]`: HTML strings for each section. Top-level `<section>` tags only.
  - `scripts[]`: IIFE JavaScript strings. Each must target a specific widget's DOM.
  - `supplement`: empty string (removed — was redundant content).
  - **page.tsx does `slice(1)`** on both arrays (skips hero widget/script).
  - **Widget N ↔ Script N alignment**: adding a widget means adding a script (or
    placeholder) in the SAME position. Customer success HTML is widget[6], its JS
    is scripts[6]. NEVER put `<script>` tags in the widgets array.
- **Script patterns in `.data.ts`**: All scripts must be self-executing IIFEs
  `(function(){...})()` — NOT wrapped in `document.addEventListener("DOMContentLoaded")`.
  WidgetPage injects scripts via `useEffect` (after DOMContentLoaded), so
  DOMContentLoaded listeners never fire.
- Deleted/retired: `megaMenuJs.ts`, `home-hero-tweak.css`, `home-hero-fullscreen.css`,
  `SiteHeader.tsx`, `public/journey/`. `home_aug` route skipped (redirect).
- `scripts/localize.py` encodes all bulk rules (URL localize, title strip, YT→links,
  modal guard, video preload/poster/preview-thumb). Re-runnable + idempotent.

## 6. Verify (cheap)
```bash
npm run build                                  # must be clean
docker build -t deepedge-web . && docker run -d -p 3102:3102 --env-file .env --name deepedge-web deepedge-web
curl -s http://localhost:3102/ | grep -c deepedgeHero  # expect 0 (new hero)
# 41-route check: / + 34 slugs + 6 /blog/<slug>/ (script in shell history / HANDOVER git log)
```

## 7. Remaining ~12%
1. **SMTP creds** → real form email (currently dev-log mode).
2. `train`/`label` 2MB base64 blobs → extract to files.
3. `case-study-new-design` placeholder (empty in handover).
4. Mobile QA pass on newest hero readability changes (screenshots pending owner).
5. Production domain: set `NEXT_PUBLIC_SITE_URL`, DNS cutover plan, WP retirement.
6. Widget 3/4/5 HTML wrappers (`<html>/<body>`) still present — clean up like Widget 2.
7. Verify all scripts execute in browser (industry cards, process tabs, customer success carousel).

## 8. Installed agent skills (`skills/`, `.agents/skills/`)
- **vercel-react-best-practices** — active on all React/Next work. Applied:
  dead-code removal, Swiper client-only split (hydration #418), FA/local fonts.
  Ruled out with reasons: `content-visibility` on widgets (breaks anchors),
  barrel/dynamic Swiper (SEO + SSR need).
- **web-design-guidelines** — fetch fresh rules before any UI audit; not yet run.
- **frontend-design** — NEW designs only; pixel-faithful brief wins for migrated
  pages. Use for future net-new chrome.
- **find-skills** — discover more as needed.

## 9. Token discipline (agents — follow this)
- Read order: this file → `docs/INVENTORY.md` → one `*.data.ts` sample → target file.
  Never paste 2MB `train`/`label` files or full CSS into context.
- Search (`grep`/regex/offsets), don't full-read 15–60KB widget files.
- Bulk content changes → extend `scripts/localize.py`, re-run, rebuild (single
  expensive step per change set — group edits).
- Verify with bytes (`curl | python3` markers/counts), screenshots via Playwright
  (`/tmp/opencode/qatools/qa.js`); owner supplies marked screenshots for taste calls.
- Never leave two servers on one port; Docker is the canonical preview (`:3102`).
- Fix HANDOVER numbering when inserting sections (headers get eaten by blind edits
  — always re-check `grep ^##`).

## 10. Standing owner rules (always in force)
- **Git:** stage changes and show diff + message for approval before EVERY commit;
  never push without explicit "push". Repo: pbandela-de/Deepedge-final-website-convert-wordpress-to-node-js, branch main.
- **Skills:** apply all installed skills on every task (react-best-practices,
  web-design-guidelines, frontend-design for net-new, find-skills as needed)
  and state which lens was used.
- **Responsive:** every CSS/component change MUST include responsive styles for
  all breakpoints (desktop ≥1024px, tablet 768–1023px, mobile <768px). Test at
  1440px, 1024px, 768px, 375px before marking done. No section ships
  desktop-only.
- **Data file escaping:** `home_aug.data.ts` stores widgets as single-line strings;
  actual newline bytes (0x0a) break the parser. All line breaks must be literal
  `\n` (two chars). HTML quotes must be `\"` (backslash-quote).

## 11. Session startup checklist
Every new agent session MUST execute this before any work:
1. Read `HANDOVER.md` (this file) — get current state, rules, file map.
2. Read `AGENTS.md` — get Next.js agent rules and auto-generated guidelines.
3. Read `docs/INVENTORY.md` — get page inventory and SEO data.
4. Read `design-tokens.json` — get design tokens.
5. Scan `.agents/skills/` — load all installed skills (vercel-react-best-practices,
   web-design-guidelines, frontend-design, find-skills, impeccable, etc.).
6. Verify Docker is running: `docker ps | grep deepedge-web` (port 3102).
7. Check git status: `git -C /tmp/deepedge-repo status` (working tree should be clean).
