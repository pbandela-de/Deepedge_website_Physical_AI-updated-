# Architecture

This app is a **WordPress/Elementor dump** rendered in Next.js 16. Most marketing pages are HTML strings plus CSS, not RSC data fetching.

## Layout of the tree

```
src/app/           App Router: pages, layout, API routes
src/components/    Chrome (Header, Footer, Contact) + WidgetPage + hero
src/content/       One `*.data.ts` + `*.css` per migrated page
src/lib/           Mail, Zod, rate-limit, blog markdown, hash scroll
content/blog/      Markdown posts for `/blog/[slug]/`
public/            Images, videos, fonts — no WordPress CDN at runtime
```

There is **no `middleware.ts`**. Hash scrolling (`/#platform`) is handled in the client by `HashNav` + `src/lib/scrollToHash.ts`.

## Page render

```mermaid
flowchart TD
  req[Browser request] --> layout[layout.tsx]
  layout --> header[Header]
  layout --> fade[RouteFade]
  layout --> page[page.tsx]
  layout --> contact[ContactSection hash contact-form]
  layout --> footer[Footer]
  page --> widget[WidgetPage HTML dumps]
  page --> blog[blog slug markdown]
  widget --> tabs[initMigratedTabs]
  widget --> faqs[initMigratedFaqs]
```

1. `src/app/layout.tsx` wraps every route with Header, HashNav, Contact (`#contact-form`), Footer.
2. Home (`src/app/page.tsx`) is HeroSlider + PartnersStrip + `WidgetPage` from `home_aug.data.ts`.
3. Inner marketing pages (`src/app/<slug>/page.tsx`) import `PAGE_SEO` and a `data` export, then render `<WidgetPage data={data} />`.
4. `WidgetPage` injects widget HTML, runs migrated scripts, then initializes tabs and FAQs.
5. Blog listing is `src/app/blog/page.tsx`. Posts are `content/blog/*.md` parsed by `src/lib/blog.ts` (gray-matter + marked) in `src/app/blog/[slug]/page.tsx`.

Redirects for old WordPress URLs live in `next.config.ts` (not in page files).

## Forms and mail

```mermaid
flowchart LR
  ui[ContactSection or application form]
  ui --> contactApi[POST /api/contact]
  ui --> appApi[POST /api/application]
  contactApi --> zod[Zod in validation.ts]
  appApi --> zod
  zod --> rl[rate-limit.ts]
  rl --> mail[mailer.ts Nodemailer]
  mail --> smtp[SMTP if SMTP_HOST set]
  mail --> devlog[stdout if SMTP unset]
```

- Contact JSON: `{ name, email, company, message }` via `contactSchema`.
- Application: `multipart/form-data` + resume file; `applicationSchema` + size/MIME checks.
- Both routes use `apiJson` (`src/lib/api-response.ts`) so clients always see `{ ok, error?, issues?, dev? }`.
- `MAIL_TO` is required to actually address mail. Empty `SMTP_HOST` still returns success in **dev** (`dev: true`) after logging the body.

## Assets

All hero videos and images are under `public/`. Platform pages may still contain large inline data in dump files (`label.data.ts`, `train.data.ts`).

## Health

`GET /api/health/` returns `{ ok: true, service: "deepedge-web" }` for Docker and local checks.
