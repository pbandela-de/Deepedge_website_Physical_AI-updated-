# DeepEdge.ai — WordPress → Next.js Migration (Agent Handover)

> Progress: ~88%. Site live in Docker on :3102. Owner reviews each change.
> **SESSION STARTUP:** Every new session MUST read this file, `AGENTS.md`, `docs/ARCHITECTURE.md`,
> `docs/page-section-inventory.csv`, and scan `.agents/skills/` before making any changes.
>
> Humans: `README.md` is the runbook (dev, Docker, env, health). `docs/ARCHITECTURE.md` is the data flow.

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
- Solutions mega menu = Industry Showcase (9 items). Default: Computer Vision open; Audio, Time Series, Agentic closed. Group headers toggle independently (click on `.deepedge-mm-category-head`). Right pane scrolls (`.deepedge-mm-mega-content`).
- Primary CTAs share CONNECT styling in `site-chrome.css` (`.de-btn-primary`, `.mp-btn-primary`, `.de-cta-button`, contact submit).

### Global chrome
- **ContactSection** + **Footer** live in `layout.tsx` (every route). Homepage `page.tsx` must not render a second footer or contact block.
- **RouteFade** — short opacity animation on pathname change (`prefers-reduced-motion` respected).
- **No emojis** — Font Awesome / SVG only (`.cursor/rules/no-emojis.mdc`).

### Platform inner pages (Data, Label, Train, Evaluate, Deploy, Device Farm, Market)
- Shared **1140px + 24px gutters + 72px section padding** via `src/content/platform-rhythm.css` (imported after each page CSS). Match Market `.mp-container` / `.mp-section`.
- Supporting text floor **15px** in `platform-rhythm.css` (`.de-subtitle` and related).
- **Tabs:** `WidgetPage` runs `initMigratedTabs` after mount. Do not rely on migrated IIFEs that call `document.currentScript.closest(...)` (scripts are injected on the page root). Right-hand preview height tracks the tab column.
- **FAQs:** `WidgetPage` also runs `initMigratedFaqs` (`.de-faq` / Elementor accordion). Migrated FAQ IIFEs that used `document.currentScript` are not required.

### Homepage Sections (10 on-page + global chrome)
1. **HeroSlider** — 7-slide horizontal slider (intro + Vision/Audio/TimeSeries/Agentic/Pre-Built/Tailored)
2. **PartnersStrip** — logos 72px desktop / 56px mobile
3. **Platform Intro** — `.de-platform-intro` section, `deepedge-container`, `id="platform"`
4. **Platform Slider** (`#deHeroSlider`) — 7 tabs: Data / Label / Train / Evaluate / Deploy / Device Farm / Market. Copy shortened; `.de-slide-content` min-height keeps tab switches from jumping.
5. **Industry Showcase** (`#industry-showcase`) — 4 groups, 9 cards (Vision 5, Audio 2, Time 1, Agentic 1); same set as Solutions mega menu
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
    PartnersStrip(.tsx/Client) /     WidgetPage.tsx / ContactSection.tsx
    ApplicationFormBridge.tsx / supplement.css / contact-section.css
    Footer.tsx / footer.css
  src/content/
    home_aug.data.ts             # HOME: widgets[], scripts[]
    home_aug.css                 # HOME: all section CSS including customer success
    platform-rhythm.css          # Data-family + Device Farm + Market section rhythm
    solutionShowcase.ts          # Shared Industry Showcase page layout
    solutionCaseStudies.ts       # Shared `.cs-cases` tabs
    <slug>.css + .data.ts (35)
  src/lib/{seo,blog,validation,mailer,rate-limit,logger,unwrapHtml,scrollToHash,initMigratedTabs,initMigratedFaqs}.ts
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
| 3 | Case study dumps `/case-study-2/`, `/case-study-3/` | Real case studies | `/case-study-new-design/` redirects to `/case-study-2/` |
| 4 | Mobile QA pass | Screenshot verification | Hero readability pending |
| 5 | Production domain | `NEXT_PUBLIC_SITE_URL`, DNS, WP retirement | Not started |
| 6 | Widget 3/4/5 HTML wrappers | Clean `<html>/<body>` tags | Like Widget 2 cleanup |
| 7 | Script execution verification | Platform tabs: `initMigratedTabs`. FAQs: `initMigratedFaqs` | Spot-check remaining IIFEs |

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

---

## 12. Recent work (this rebuild pass)

Verified against current files under `deepedge-react/` (local nested `.git` on this checkout has no usable `main` history; treat the tree as source of truth).

| Area | What changed |
|------|----------------|
| FAQs | `src/lib/initMigratedFaqs.ts` wired from `WidgetPage` after mount. |
| Platform / Pricing dumps | `data.supplement` is empty on those pages (no extra Elementor strip). Pricing: plan cards sit above the comparison table. |
| Primary CTAs | CONNECT-style pills in `src/app/site-chrome.css`. |
| About Us | Gold-aligned DNA, timeline, values, team, careers CTA. Values: 4-up light cards (`.de-about-values-grid`). |
| Careers | Dump cleanup; hero **See Open Roles** → `#open-positions`; **Apply Now** → `/application-form/`. |
| Construction + Industry Showcase | Shared Construction layout (`solutionShowcase.ts`): gold hero, Construction uses video, capabilities, shared `.cs-cases` (`solutionCaseStudies.ts`). **Back to Solutions** high-contrast on the video overlay. |
| Solutions mega menu | Same 9 Industry Showcase items. Computer Vision starts open; other groups closed and toggle on header click. |
| Blog | Listing + `/blog/[slug]/` cleanup (breadcrumbs Home / Blog, All posts). |
| Type | Supporting copy 15px floor in `platform-rhythm.css`. |
| Homepage `#platform` | Intro + 7-tab slider; shortened slide copy; min-height on `.de-slide-content` to stop tab jump. |
| Contact Us | `ContactSection` in `layout.tsx` on every route (`#contact-form`). |
| HashNav | Header/footer/back links to `/#platform` snap via `HashNav` + `scrollToHash.ts`. |

Industry Showcase pages using `solutionPageData`: `/construction-2/` (canonical; `/construction/` redirects here), `/manufacturing/`, `/smart-cities/`, `/security-surveillance/`, `/media-entertainment/`, `/voice-intelligence/`, `/industrial-acoustic-monitoring/`, `/predictive-analytics/`, `/enterprise-ai-agents/`.

---

## 13. Navigation map

Hrefs below are read from `Header.tsx`, `megaPanel.ts`, `Footer.tsx`, `home_aug.data.ts`, `solutionShowcase.ts`, `solutionCaseStudies.ts`, platform/about/careers/blog/pricing data, `blog/[slug]/page.tsx`, and `next.config.ts`. Placeholder links are listed as `#`.

### Header (`Header.tsx`)

| Control | Goes to |
|---------|---------|
| Logo | `/` (clears pending hash) |
| Solutions | Button; opens mega panel (not a route) |
| Platform | `/#platform` (`HashNav`) |
| Pricing | `/pricing/` |
| Resource | Button; dropdown |
| Resource → Blog | `/blog/` |
| Resource → News | `/blog/` (same listing) |
| About Us | Button; dropdown |
| About Us → About Us | `/about-us/` |
| About Us → Careers | `/careers/` |
| CONNECT | `#contact-form` (smooth scroll on current page) |
| Mobile: Platform, Pricing, Blog, About Us, Careers, CONNECT | Same hrefs as desktop |
| Mobile hamburger | Opens menu; includes mega panel copy |

### Solutions mega menu (`megaPanel.ts`)

| Control | Goes to |
|---------|---------|
| Tailored Pre-built Engineering | `<div>` tab (not a link) |
| Tailored Engineering | `/#pmProcess` (Process Management on home) |
| Construction | `/construction/` → redirect `/construction-2/` |
| Manufacturing | `/manufacturing/` |
| Smart Cities | `/smart-cities/` |
| Security & Surveillance | `/security-surveillance/` |
| Media & Entertainment | `/media-entertainment/` |
| Voice Intelligence | `/voice-intelligence/` |
| Industrial Acoustic Monitoring | `/industrial-acoustic-monitoring/` |
| Predictive Analytics | `/predictive-analytics/` |
| Enterprise AI Agents | `/enterprise-ai-agents/` |

### Footer (`Footer.tsx`)

| Label | Column | Goes to |
|-------|--------|---------|
| Logo | Brand | `/` |
| Features, Solutions, Partners | Solutions and Platform (duplicated) | `/#platform` |
| Pricing | Solutions and Platform | `/pricing/` |
| About Us | Company | `/about-us/` |
| Blog | Company | `/blog/` |
| Careers | Company | `/careers/` |
| Contact Us | Company | `#contact-form` |
| Privacy Policy | Legal | `/privacy-policy/` |
| Terms & Conditions | Legal | `/terms-conditions/` |
| Cookie Policy | Legal | `/cookie-policy/` |
| Info@deepedge.io | Contact | `mailto:Info@deepedge.io` |
| LinkedIn / X / Facebook / Instagram / YouTube | Contact | `https://linkedin.com`, `https://x.com`, `https://facebook.com`, `https://instagram.com`, `https://youtube.com` (generic roots) |

### Homepage — platform intro + slider (`home_aug.data.ts`)

| Control | Goes to |
|---------|---------|
| `#platform` intro | Section only (no CTA) |
| Explore Data | `/data/` |
| Explore Label | `/label/` |
| Explore Train | `/train/` |
| Explore Evaluate | `/evaluate/` |
| Explore Deploy | `/deploy/` |
| Explore Device Farm | `/device-farm/` |
| Explore Marketplace | `/market/` |

### Homepage — other in-page CTAs

| Control | Goes to |
|---------|---------|
| Explore Vision / Audio / Time Series / Agentic | `#industry-showcase` (`data-de-target` sets group) |
| View Solutions | `#` |
| Talk to Our Experts | `#contact-form` |
| Talk to Our AI Engineers | `/contact/` → redirect `/#contact-form` |
| Industry cards (JS `link`) | Same 9 paths as mega menu (`/construction/` etc.) |
| Blog carousel cards | Root post slugs (e.g. `/the-future-is-at-the-edge-.../`) → redirect `/blog/<slug>/` |

### Industry Showcase pages (`solutionShowcase.ts` + `solutionCaseStudies.ts`)

| Control | Goes to |
|---------|---------|
| Back to Solutions | `/#industry-showcase` |
| Request Technical Demo | `/#contact-form` |
| Case study **Read More** (all 6 tabs) | `/#contact-form` |

### Platform inner pages (Data, Label, Train, Evaluate, Deploy, Device Farm, Market)

| Control | Goes to |
|---------|---------|
| Back to Platform (all) | `/#platform` |
| Data: Request Technical Demo (x2), Talk to a Solutions Engineer | `#` |
| Label: Request Technical Demo (x2), Talk to a Solutions Engineer | `#` |
| Train: Start Training (x2), Talk to a Solutions Engineer | `#` |
| Evaluate: Start Evaluation, Schedule Technical Demo, Talk to an AI Evaluation Expert | `#` |
| Deploy: Deploy a Model, Schedule Technical Demo, Talk to a Deployment Specialist | `#` |
| Device Farm: Start Visual Project | `#features` |
| Device Farm: Watch Product Tour | `#showcase` |
| Device Farm: Schedule Technical Demo / Talk to an AI Specialist | `#` |
| Market: Explore Marketplace | `#market-explore` |
| Market: Become a Publisher / Become a Marketplace Publisher | `#` |
| Market: View all | `#` |

### About, Careers, Blog, Pricing

| Control | Goes to |
|---------|---------|
| About: Explore Opportunities | `/careers/` |
| About: Contact Talent Team | `#contact-form` |
| Careers: See Open Roles | `#open-positions` |
| Careers: Apply Now | `/application-form/` |
| Blog listing: post cards | `/blog/<slug>/` (6 posts) |
| Blog post: Home | `/` |
| Blog post: Blog / All posts | `/blog/` |
| Blog post: other posts | `/blog/<slug>/` |
| Pricing: Contact Sales (Developers, Enterprise, Platform & Falcon Services) | `#` |

### Redirects (`next.config.ts`)

| Source | Destination |
|--------|-------------|
| `/home-aug` | `/` (temporary) |
| `/construction` and `/construction/` | `/construction-2/` (permanent) |
| `/contact` and `/contact/` | `/#contact-form` (temporary) |
| `/solutions` and `/solutions/` | `/#industry-showcase` (temporary) |
| `/2356-2`, `/design-backup`, `/design2`, `/new-design`, `/mega-menu` | `/` |
| `/blog-post-page` | `/blog/the-future-is-at-the-edge-why-on-device-ai-is-the-next-big-leap/` |
| `/case-study-new-design` | `/case-study-2/` |
| Six root post slugs | `/blog/<slug>/` |

---

## 14. Page / section visit checklist

Status is from current files (not a live click-through). **Changed** means React/shared chrome or a rewritten data/CSS surface. **Unchanged** means the migrated dump is still the page body with little or no layout rewrite. **Leftover dump** means Elementor/HTML export still dominates (wrappers, WP marks, or unused routes).

| Page | Key sections | Status | Notes |
|------|----------------|--------|-------|
| Home `/` | Hero (`HeroSlider`), partners (`PartnersStrip`), platform intro `#platform`, platform 7-tab slider, industry showcase `#industry-showcase`, process `#pmProcess`, advantage, CTA, customer success, blog carousel | Changed | `page.tsx` skips Arthur hero widget; `home_aug.data.ts` + `home_aug.css` still drive widgets after partners. Contact/footer come from `layout.tsx`, not this page. |
| Platform Data `/data/` | Hero, dataset features, tabs, FAQ | Leftover dump | `data.data.ts` + `data.css`; `platform-rhythm.css` overlays 1140/72px. `←` back control kept. Tabs/FAQ inited by `WidgetPage`. |
| Platform Label `/label/` | Hero, annotation features, tabs, FAQ | Leftover dump | Same family as Data; large `label.data.ts` (incl. base64 per remaining work). |
| Platform Train `/train/` | Hero, training features, tabs, FAQ | Leftover dump | Same family; large `train.data.ts`. |
| Platform Evaluate `/evaluate/` | Hero, eval features, tabs, FAQ | Leftover dump | Same family as Data. |
| Platform Deploy `/deploy/` | Hero, deploy features, tabs, FAQ | Leftover dump | Same family as Data. |
| Platform Device Farm `/device-farm/` | Hero, features `#features`, showcase `#showcase` | Changed + leftover dump | `device_farm.data.ts` / `.css`; inventory flags HTML wrapper. Typographic marks in CSS left in dump. |
| Platform Market `/market/` | Hero, explore `#market-explore`, category/share grids | Changed + leftover dump | `market.data.ts` / `.css`; rhythm overlay. Become-a-contributor href `#`. |
| Solutions Construction `/construction-2/` (`/construction/` redirects here) | Photo/video hero, intro, capabilities, shared case studies | Changed | `construction_2.data.ts` via `solutionShowcase.ts` + `construction_2.css` + `solutionCaseStudies.ts`. |
| Solutions Manufacturing `/manufacturing/` | Same shared template | Changed | `manufacturing.data.ts` → `solutionPageData`. |
| Solutions Smart Cities `/smart-cities/` | Same shared template | Changed | `smart_cities.data.ts` → `solutionPageData`. |
| Solutions Security `/security-surveillance/` | Same shared template | Changed | `security_surveillance.data.ts` → `solutionPageData`. |
| Solutions Media `/media-entertainment/` | Same shared template | Changed | `media_entertainment.data.ts` → `solutionPageData`. |
| Solutions Voice `/voice-intelligence/` | Same shared template | Changed | `voice_intelligence.data.ts` → `solutionPageData`. |
| Solutions Acoustics `/industrial-acoustic-monitoring/` | Same shared template | Changed | `industrial_acoustic_monitoring.data.ts` → `solutionPageData`. |
| Solutions Predictive `/predictive-analytics/` | Same shared template | Changed | `predictive_analytics.data.ts` → `solutionPageData`. |
| Solutions Agentic `/enterprise-ai-agents/` | Same shared template | Changed | `enterprise_ai_agents.data.ts` → `solutionPageData`. |
| About `/about-us/` | DNA/mission, history `#deHorizontalHistory`, values, team, careers CTA | Changed | `about_us.data.ts` rewritten; Font Awesome on mission/vision/values/CTA. |
| Careers `/careers/` | Hero, why-join, benefits, openings `#open-positions` | Changed | `careers.data.ts` cleaned; inline SVG icons (not emoji); Apply → `/application-form/`. Benefit checkmarks left as dump marks. |
| Application `/application-form/` | Heading, `#deJobApplication` fields, resume | Changed + leftover dump | `application_form.data.ts` + `ApplicationFormBridge.tsx`. |
| Pricing `/pricing/` | Heading, plan cards, comparison table | Changed | `pricing.data.ts`; cards above table per recent work; `supplement` empty. |
| Blog listing `/blog/` | Intro, featured article, post grid | Changed | `blog.data.ts` listing copy; posts also at `/blog/[slug]/` from `content/blog/*.md`. |
| Blog post `/blog/[slug]/` | Article body, breadcrumbs | Changed | App Router markdown, not WidgetPage dump. |
| Legal Cookie `/cookie-policy/` | Hero, numbered cookie sections | Leftover dump | `cookie_policy.data.ts`. |
| Legal Privacy `/privacy-policy/` | Hero, numbered privacy sections | Leftover dump | `privacy_policy.data.ts`. |
| Legal Terms `/terms-conditions/` | Hero, numbered terms sections | Leftover dump | `terms_conditions.data.ts`. |
| Contact (layout) | `#contact-form` two-column info + form on every route | Changed | `ContactSection.tsx` + `contact-section.css` in `layout.tsx`. `/contact/` redirects to `/#contact-form`. No standalone contact page. |

Prototype dump **pages** (`/2356-2`, `/design-backup`, `/design2`, `/new-design`, `/mega-menu`, `/blog-page-pramod`, `/blog-post-page`, `/case-study-new-design`) were removed from `src/app`; `next.config.ts` still redirects those URLs. `/case-study-2/` and `/case-study-3/` remain as dumps.
