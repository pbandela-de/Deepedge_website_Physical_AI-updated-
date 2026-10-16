# Graph Report - deepedge-react  (2026-10-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 475 nodes · 973 edges · 35 communities (17 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7572d3a5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout.tsx
- next
- seo.ts
- package.json
- siteUrl
- application/route.ts
- app/page.tsx
- localize.py
- compilerOptions
- megaPanel.ts
- data-annotation/page.tsx
- WidgetPage.tsx
- WidgetPage
- application-form/page.tsx
- ArticleToc.tsx
- PAGE_SEO
- initMigratedFaqs.ts
- blog/page.tsx
- case-study-3/page.tsx
- cookie-policy/page.tsx
- data/page.tsx
- deploy/page.tsx
- device-farm/page.tsx
- evaluate/page.tsx
- hardware/page.tsx
- label/page.tsx
- market/page.tsx
- pricing/page.tsx
- privacy-policy/page.tsx
- terms-conditions/page.tsx
- train/page.tsx
- eslint.config.mjs
- postcss.config.mjs
- SwiperSlide

## God Nodes (most connected - your core abstractions)
1. `siteUrl()` - 44 edges
2. `next` - 43 edges
3. `PAGE_SEO` - 37 edges
4. `WidgetPage()` - 36 edges
5. `MigratedPageData` - 24 edges
6. `compilerOptions` - 16 edges
7. `react` - 15 edges
8. `solutionPageData()` - 12 edges
9. `HashNav()` - 11 edges
10. `initMigratedTabs()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `HashNav()` --indirect_call--> `scrollToLocationHash()`  [INFERRED]
  src/components/HashNav.tsx → src/lib/scrollToHash.ts
- `Header()` --indirect_call--> `scrollToLocationHash()`  [INFERRED]
  src/components/Header.tsx → src/lib/scrollToHash.ts
- `WidgetPage()` --calls--> `applyCaseStudyBackHref()`  [EXTRACTED]
  src/components/WidgetPage.tsx → src/lib/caseStudyOrigin.ts
- `CaseStudyPage()` --calls--> `originPathFromReferer()`  [EXTRACTED]
  src/components/CaseStudyPage.tsx → src/lib/caseStudyOrigin.ts
- `WidgetPage()` --calls--> `initMigratedTabs()`  [EXTRACTED]
  src/components/WidgetPage.tsx → src/lib/initMigratedTabs.ts

## Import Cycles
- None detected.

## Communities (35 total, 17 thin omitted)

### Community 0 - "layout.tsx"
Cohesion: 0.07
Nodes (45): react, ibmPlexMono, metadata, montserrat, BackToTop(), scrollY(), ContactSection(), Status (+37 more)

### Community 1 - "next"
Cohesion: 0.05
Nodes (28): nextConfig, next, metadata, metadata, metadata, metadata, metadata, metadata (+20 more)

### Community 2 - "seo.ts"
Cohesion: 0.08
Nodes (20): metadata, metadata, metadata, metadata, metadata, metadata, metadata, CaseStudyPage() (+12 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (41): dependencies, @fortawesome/fontawesome-free, gray-matter, marked, next, nodemailer, react, react-dom (+33 more)

### Community 4 - "siteUrl"
Cohesion: 0.10
Nodes (31): BlogNewsletter(), BlogPostPage(), generateMetadata(), generateStaticParams(), robots(), PAGE_SLUGS, sitemap(), BLOG_DIR (+23 more)

### Community 5 - "application/route.ts"
Cohesion: 0.13
Nodes (24): nodemailer, zod, POST(), POST(), ApiBody, ApiIssue, apiJson(), logRequest() (+16 more)

### Community 6 - "app/page.tsx"
Cohesion: 0.12
Nodes (14): swiper, Home(), metadata, HeroSlide, SLIDES, HeroSlider, LOGOS, LOOP_LOGOS (+6 more)

### Community 7 - "localize.py"
Cohesion: 0.13
Nodes (15): HTMLParser, drop_ids(), guard_modal_scripts(), lazy_nonfirst_bg_videos(), localize_urls(), main(), norm_text(), preview_videos_to_thumbs() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "megaPanel.ts"
Cohesion: 0.23
Nodes (11): customDevCards(), industryCard(), IndustryDef, industrySelectBtn(), megaPanelHtml, MODALITY_META, ModalityId, modalitySelectBtn() (+3 more)

### Community 10 - "data-annotation/page.tsx"
Cohesion: 0.28
Nodes (4): metadata, metadata, servicesAnnotation, servicesEngineering

### Community 11 - "WidgetPage.tsx"
Cohesion: 0.36
Nodes (3): metadata, data, unwrapMigratedHtml()

### Community 12 - "WidgetPage"
Cohesion: 0.33
Nodes (4): metadata, MigratedPageData, WidgetPage(), data

### Community 13 - "application-form/page.tsx"
Cohesion: 0.38
Nodes (3): metadata, ApplicationFormBridge(), data

### Community 14 - "ArticleToc.tsx"
Cohesion: 0.52
Nodes (6): applyActive(), ArticleToc(), headingElements(), pickCurrent(), readoutY(), scrollNavToId()

### Community 15 - "PAGE_SEO"
Cohesion: 0.40
Nodes (3): metadata, data, PAGE_SEO

### Community 16 - "initMigratedFaqs.ts"
Cohesion: 0.67
Nodes (5): bindArticleFaqs(), bindDeFaqs(), closeDeFaqs(), initMigratedFaqs(), on()

## Knowledge Gaps
- **136 isolated node(s):** `Status`, `StoredOrigin`, `Swiper`, `SwiperProps`, `SwiperSlideProps` (+131 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 191 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `layout.tsx`, `seo.ts`, `package.json`, `siteUrl`, `app/page.tsx`, `data-annotation/page.tsx`, `WidgetPage.tsx`, `WidgetPage`, `application-form/page.tsx`, `PAGE_SEO`, `blog/page.tsx`, `case-study-3/page.tsx`, `cookie-policy/page.tsx`, `data/page.tsx`, `deploy/page.tsx`, `device-farm/page.tsx`, `evaluate/page.tsx`, `hardware/page.tsx`, `label/page.tsx`, `market/page.tsx`, `pricing/page.tsx`, `privacy-policy/page.tsx`, `terms-conditions/page.tsx`, `train/page.tsx`?**
  _High betweenness centrality (0.256) - this node is a cross-community bridge._
- **Why does `react` connect `layout.tsx` to `package.json`, `siteUrl`, `app/page.tsx`, `WidgetPage.tsx`, `application-form/page.tsx`, `ArticleToc.tsx`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Why does `zod` connect `application/route.ts` to `package.json`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **What connects `Status`, `StoredOrigin`, `Swiper` to the rest of the system?**
  _136 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07481005260081823 - nodes in this community are weakly interconnected._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.05202661826981246 - nodes in this community are weakly interconnected._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0824524312896406 - nodes in this community are weakly interconnected._