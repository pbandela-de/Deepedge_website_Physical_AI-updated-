# DeepEdge Website — Full Summary

**Generated:** 23 November 2026  
**Codebase:** `deepedge-react/` (Next.js 16 App Router)  
**Production (password-gated):** https://deepedge-website.vercel.app  
**Intended canonical domain:** https://deepedge.ai (via `NEXT_PUBLIC_SITE_URL`)

---

## 1. What this site is

DeepEdge’s public marketing/engineering site for a **Physical AI platform**: Data → Label → Train → Evaluate → Deploy, plus Device Farm, Market, Custom AI Engineering, Hardware, industry solutions, case studies, careers, blog, and legal pages.

Content voice: technical B2B (lifecycle terms, no empty hype). Legal page bodies were left as legal text.

---

## 2. Stack & hosting

| Item | Detail |
|------|--------|
| Framework | Next.js **16.3.5** (App Router), React 19, TypeScript |
| Trailing slash | Yes (`trailingSlash: true`) |
| Content model | `WidgetPage` + `src/content/*.data.ts` (+ CSS) |
| Blog | Markdown in `content/blog/` via `src/lib/blog.ts` |
| Auth gate | `src/proxy.ts` — HTTP Basic Auth when `SITE_PASSWORD` is set |
| Indexing | Off unless `ALLOW_INDEXING=true` (`robots.ts` + `noindex`) |
| Forms | `POST /api/contact/`, `POST /api/application/` (Nodemailer/SMTP) |
| Local Docker | `Dockerfile` → standalone on port 3102 |
| Vercel | Project `deepedge-website`; Basic Auth user `admin` |

**Env vars (host):** `SITE_USER`, `SITE_PASSWORD`, `ALLOW_INDEXING`, `NEXT_PUBLIC_SITE_URL`, mail/SMTP (`MAIL_*`, `SMTP_*`).

---

## 3. Site structure (what is used)

### Runtime (ships with the site)

| Path | Role |
|------|------|
| `src/app/` | Routes, layout, robots, sitemap, API |
| `src/components/` | Header, Footer, Contact, Hero, WidgetPage, bridges |
| `src/content/` | Page widgets (`.data.ts`) + page CSS |
| `src/lib/` | SEO, blog, validation, scroll helpers |
| `src/proxy.ts` | Password gate |
| `content/blog/` | Blog markdown posts |
| `public/` | Images, videos, fonts, logos, WP media |
| `design-tokens.css` | Global CSS variables |
| `next.config.ts` | Redirects + build output rules |

### Operator docs (not runtime)

| Path | Role |
|------|------|
| `README.md` | Runbook |
| `docs/ARCHITECTURE.md` | Data flow |
| `docs/WEBSITE-SUMMARY.md` | This summary |
| `AGENTS.md` / `HANDOVER.md` | Agent/handover notes |

### Intentionally removed / not used

Empty WP dump folders, redundant redirect-only pages, `graphify-out/`, image backups, rewrite one-off scripts, heavy inventory JSON/xlsx, unused `case_study_3.data.ts`, default Next SVGs.

---

## 4. Global chrome (every page)

- **Header** — logo, Platform anchors, Solutions mega (prebuilt industries), Resources, About, Careers, CONNECT → `#contact-form`
- **ContactSection** — layout-level contact form
- **Footer** — About, Careers, Blog, Case Studies, Privacy, Cookies, Terms, social/contact

---

## 5. Canonical URLs (live pages)

Base shown as path only; production prefix = Vercel or `NEXT_PUBLIC_SITE_URL`.

### Core

| URL | Purpose | Content source |
|-----|---------|----------------|
| `/` | Homepage | `home_aug.data.ts`, `HeroSlider`, partners, platform, industry showcase |
| `/about/` | About DeepEdge | `about_us.data.ts` |
| `/careers/` | Careers | `careers.data.ts` |
| `/careers/apply/` | Job application | `application_form.data.ts` + `ApplicationFormBridge` |
| `/pricing/` | Pricing | `pricing.data.ts` |
| `/blog/` | Blog index | `blog.data.ts` |
| `/blog/<slug>/` | Blog post | `content/blog/*.md` |

### Platform

| URL | Module |
|-----|--------|
| `/data/` | Data |
| `/label/` | Label |
| `/train/` | Train |
| `/evaluate/` | Evaluate |
| `/deploy/` | Deploy |
| `/device-farm/` | Device Farm |
| `/market/` | Market |

### Services & hardware

| URL | Purpose |
|-----|---------|
| `/services/` | Custom AI Engineering |
| `/services/data-annotation/` | Managed annotation |
| `/hardware/` | Hardware-aware evaluation |

### Prebuilt solutions (Industry Showcase)

| URL | Modality |
|-----|----------|
| `/construction/` | Vision |
| `/manufacturing/` | Vision |
| `/smart-cities/` | Vision |
| `/security-surveillance/` | Vision |
| `/media-entertainment/` | Vision |
| `/voice-intelligence/` | Audio |
| `/industrial-acoustic-monitoring/` | Audio |
| `/predictive-analytics/` | Time series |
| `/enterprise-ai-agents/` | Agentic |

Shared layout: `solutionShowcase.ts` + per-page `*.data.ts`.

### Case studies

| URL |
|-----|
| `/case-studies/` |
| `/case-studies/precision-weed-detection-agriculture/` |
| `/case-studies/drone-red-rice-detection/` |
| `/case-studies/corn-plant-counting-yield-forecasting/` |
| `/case-studies/citrus-disease-detection/` |
| `/case-studies/eyelash-extension-robotics/` |
| `/case-studies/smart-baby-monitoring/` |
| `/case-studies/uav-perception-ai/` |

### Legal

| URL |
|-----|
| `/privacy-policy/` |
| `/cookie-policy/` |
| `/terms/` |

### API / system

| URL | Purpose |
|-----|---------|
| `/api/contact/` | Contact form |
| `/api/application/` | Careers apply |
| `/api/health/` | Health check |
| `/sitemap.xml` | Sitemap |
| `/robots.txt` | Robots |

---

## 6. Legacy URL redirects (308 unless noted)

Configured in `next.config.ts` (query strings preserved).

| Old URL | Canonical |
|---------|-----------|
| `/about-us/` | `/about/` |
| `/construction-2/` | `/construction/` |
| `/terms-conditions/` | `/terms/` |
| `/application-form/` | `/careers/apply/` |
| `/case-study-2/` | `/case-studies/` |
| `/case-study-3/` | `/case-studies/precision-weed-detection-agriculture/` |
| `/case-study-new-design/` | `/case-studies/` |
| `/home-aug/` | `/` (temporary) |
| `/contact/` | `/#contact-form` (temporary) |
| `/solutions/` | `/#industry-showcase` (temporary) |
| `/2356-2/`, `/design-backup/`, `/design2/`, `/new-design/`, `/mega-menu/` | `/` |
| `/blog-post-page/` | `/blog/the-future-is-at-the-edge-why-on-device-ai-is-the-next-big-leap/` |
| `/blog-page-pramod/` | `/blog/object-tracking-and-re-identification-in-the-wild/` |
| Root blog slugs (6 posts) | `/blog/<slug>/` |

---

## 7. SEO

### How SEO works

- Per-page metadata from `PAGE_SEO` in `src/lib/seo.ts` (title, description, OG image).
- Canonical URLs: `${NEXT_PUBLIC_SITE_URL}${path}` with trailing slash.
- Homepage title (in `page.tsx`): **DeepEdge.ai — Physical AI Platform**.
- While `ALLOW_INDEXING` ≠ `true`: `robots.txt` Disallow `/`, and layout uses `noindex,nofollow`.
- Sitemap lists all canonical page slugs + blog posts (still generated; crawlers blocked until indexing is enabled).

### Page SEO titles & descriptions

| Key / path | Title | Description (summary) |
|------------|-------|------------------------|
| about | About DeepEdge \| Physical AI Platform & Engineering | Platform + engineering company; lifecycle modules; Pleasanton, CA |
| careers | Careers \| Build the Physical AI Lifecycle \| DeepEdge | Open engineering roles on lifecycle + customer work |
| careers/apply | Apply to DeepEdge \| Careers | Role, contact, resume for engineering openings |
| blog | Physical AI Notes \| DeepEdge Blog | Edge, CV, labeling, audio, Physical AI topics |
| case-studies | Physical AI Case Studies \| DeepEdge | Ag, robotics, embedded, aviation — Data through Deploy |
| construction | Computer Vision for Construction Sites \| DeepEdge | PPE, hazards, progress, quality from site cameras |
| manufacturing | Computer Vision for Manufacturing \| DeepEdge | Defects, equipment cues, PPE on line cameras |
| smart-cities | Computer Vision for Urban Operations \| DeepEdge | Traffic, public-space, parking |
| security-surveillance | Computer Vision for Security Operations \| DeepEdge | Intrusion, access vision, crowd/anomaly |
| media-entertainment | Computer Vision for Media Workflows \| DeepEdge | Moderation, events, tagging |
| voice-intelligence | Audio AI for Voice at the Edge \| DeepEdge | Conversation, intent, on-device voice |
| industrial-acoustic-monitoring | Industrial Acoustic Monitoring \| DeepEdge | Machinery sound / fault cues |
| predictive-analytics | Time-Series Models for Operations \| DeepEdge | Forecast + anomaly on sensor streams |
| enterprise-ai-agents | Agentic Workflows on Physical AI Paths \| DeepEdge | Governed agents across lifecycle |
| data | Dataset Management for Computer Vision \| DeepEdge Data | Create/import/version datasets; S3; VOC/COCO/YOLO |
| label | Multi-Modal Annotation Workspace \| DeepEdge Label | Image/video/audio/LiDAR annotation + QC |
| train | Train | Experiments, search, fine-tune before Evaluate/Deploy |
| evaluate | Evaluate | Metrics + hardware checks before Deploy |
| deploy | Deploy | Cloud/edge/embedded/on-prem packaging & rollout |
| device-farm | Device Farm | Real-device benchmarks before Deploy |
| market | Market | Catalog models, datasets, templates, blueprints |
| services | Custom AI Engineering for Physical AI \| DeepEdge | POD delivery across lifecycle |
| services/data-annotation | Managed Data Annotation for Physical AI \| DeepEdge | HITL labeling as dataset versions |
| hardware | Evaluate Models on Target Edge Hardware \| DeepEdge | Jetson, Ambarella, Qualcomm, Intel, ARM |
| pricing | Pricing \| Platform & Engineering Plans \| DeepEdge | Trial, enterprise, Custom AI Engineering |
| privacy-policy | Privacy Policy \| DeepEdge | Personal data practices |
| cookie-policy | Cookie Policy \| DeepEdge | Cookies / similar tech |
| terms | Terms & Conditions \| DeepEdge | Subscription Agreement / Terms of Use |

Case-study detail SEO entries exist for all seven detail URLs (see `seo.ts`).

### Blog posts (SEO via frontmatter + `/blog/<slug>/`)

1. `5-techniques-for-optimizing-computer-vision-models-for-edge-devices`
2. `beyond-the-visual-how-audio-ai-is-enabling-predictive-maintenance`
3. `from-academia-to-industry-building-a-career-in-machine-learning`
4. `garbage-in-garbage-out-the-importance-of-high-quality-data-labeling`
5. `object-tracking-and-re-identification-in-the-wild`
6. `person-tracking-across-multiple-cameras`
7. `the-challenge-of-time-tackling-common-pitfalls-in-time-series-forecasting`
8. `the-future-is-at-the-edge-why-on-device-ai-is-the-next-big-leap`

---

## 8. Content map (sections & copy focus)

### Homepage `/`

Hero (Physical AI / modalities / prebuilt / tailored), partners, platform intro (`#platform`), 7-area slider (Data→Market), Industry Showcase (`#industry-showcase`), process, advantage, CTA, customer success, blog carousel, contact (layout).

### Platform pages

Each: hero + capabilities/workspace sections + FAQs/CTA as applicable; shared rhythm CSS; “Back to Platform” → `/#platform`.

### Prebuilt solutions

Each: hero, intro, 3 use-case capabilities, shared related case-study tabs; CTA → `#contact-form`.

### Case studies

Problem → pipeline → stack → Deploy target; technical engagement writeups.

### Careers / apply

Open roles; apply form posts to `/api/application/` (supports `?job=` autofill).

### Legal

Privacy, cookies, terms — body text treated as legal (not marketing-rewritten).

---

## 9. Forms & features that must keep working

| Feature | Notes |
|---------|--------|
| Contact form | Layout `#contact-form` → `/api/contact/` |
| Application form | `/careers/apply/` → `/api/application/`; `?job=` preserved via redirects |
| Solutions mega menu | Links to industry pages + hashes (`#…-capabilities`) |
| Hash navigation | `#platform`, `#industry-showcase`, `#contact-form` |
| Password gate | On when `SITE_PASSWORD` set |
| Trailing slashes | All public URLs end with `/` |

---

## 10. Deploy checklist

1. Set `SITE_USER` / `SITE_PASSWORD` for Basic Auth (empty password = gate off).
2. Keep `ALLOW_INDEXING=false` until public launch.
3. Set `NEXT_PUBLIC_SITE_URL` to the live host (currently Vercel URL).
4. Configure SMTP for real mail delivery (optional in dev).
5. When going public: clear `SITE_PASSWORD`, set `ALLOW_INDEXING=true`, rebuild/redeploy.

---

## 11. Quick reference — production access

| Item | Value |
|------|--------|
| URL | https://deepedge-website.vercel.app |
| Auth | Browser Basic Auth |
| User | `admin` (env `SITE_USER`) |
| Password | Env `SITE_PASSWORD` (also in local `.env.local`) |

---

*End of summary. Source of truth for live SEO strings: `src/lib/seo.ts`. Source of truth for redirects: `next.config.ts`. Source of truth for sitemap paths: `src/app/sitemap.ts`.*
