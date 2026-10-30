# Production audit — first office deploy

App Router Next.js 16 site. This is not a CRA SPA. Items below map the CRA-era checklist to what Next actually needs.

## What was missing

- No `error.tsx` / `global-error.tsx` / `not-found.tsx` — a render crash or unknown URL could white-screen or show the default Next overlay in production.
- No `loading.tsx` for slow App Router navigations.
- `robots.ts` allowed all crawlers (`Allow: /`) even though the first deploy is office-internal and Basic Auth is expected on the host.
- `.env.example` documented mail/SMTP/`NEXT_PUBLIC_SITE_URL` but not `SITE_USER` / `SITE_PASSWORD` (the `src/proxy.ts` gate) or how to turn indexing on later.
- `.gitignore` used `.env*`, which would also hide `.env.example` from git.
- Client fetches (contact, careers application, blog newsletter) had try/catch but no AbortController, so an unmount mid-request could still call `setState`.
- Header industry-tab `requestAnimationFrame` loop had no cancel on route change.
- Hero Swiper was already `next/dynamic` (`ssr: false`) but the hero CSS loaded with the Swiper chunk, so the viewport-height shell was not reserved until JS arrived.

## What was fixed

- Added `src/app/error.tsx`, `src/app/global-error.tsx`, `src/app/not-found.tsx`, `src/app/loading.tsx` using existing site tokens (no emojis).
- `robots.ts` now `Disallow: /` unless `ALLOW_INDEXING=true`. Root layout also emits `noindex,nofollow` in that mode.
- `.env.example` documents `SITE_USER`, `SITE_PASSWORD` (empty password = gate off), `ALLOW_INDEXING`, and `NEXT_PUBLIC_SITE_URL`.
- `.gitignore` exception: `!.env.example`.
- Contact, application, and newsletter fetches abort on unmount; abort is not shown as a network error. Header rAF loop is cancelled.
- `HeroSliderClient` imports `hero-slider.css` and renders a same-height shell while Swiper loads. `PartnersStripClient` pulls its CSS in the wrapper. Header stays statically imported (no header layout shift).
- Hero Swiper instance is typed from `swiper/types`; video sync uses the section root (unblocks `next build` under `moduleResolution: bundler`).
- `app/favicon.ico` is unchanged; layout now also lists `icons.icon = /favicon.ico`.
- `WidgetPage` `insert` / `insertAfter` left as-is (HMR).

## CRA checklist items that do not apply

| CRA item | Next equivalent already in this repo |
| --- | --- |
| `React.lazy` / route-level code splitting | App Router splits by `page.tsx`. Heavy client-only Swiper lives behind `next/dynamic`. |
| `react-helmet` | `export const metadata` / `PAGE_SEO` in `src/lib/seo.ts`. |
| `public/index.html` | `src/app/layout.tsx`. |
| `asset-manifest.json` | Next `.next` build output / standalone server. |
| `public/robots.txt` | `src/app/robots.ts` (do not add a static `public/robots.txt`; it would fight the App Router file). |
| Class `ErrorBoundary` around the tree | `app/error.tsx` + `app/global-error.tsx`. |

`sitemap.ts` already existed and was left in place. Font Awesome is CSS (`all.min.css` in the root layout), not a JS icon import — not lazy-loaded (icon FOUC). `PostCarousel` is a small CSS transform, not Swiper.

## Env vars needed on the host

Runtime (Vercel / Docker):

- `SITE_USER` — Basic Auth user (defaults to `admin` if unset).
- `SITE_PASSWORD` — Basic Auth password. **Empty = gate off.** Set this for the office-internal deploy.
- `NEXT_PUBLIC_SITE_URL` — canonical origin (sitemap, Open Graph, `metadataBase`).
- `MAIL_TO`, `MAIL_FROM` — contact/application recipient.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` — leave `SMTP_HOST` empty to log submissions instead of sending mail.

Build-time (because `robots.ts` and root `metadata.robots` are evaluated at build):

- `ALLOW_INDEXING=true` only after Basic Auth is off and the public site should be indexed. Then rebuild.

Do not commit `.env`, `.env.local`, or real secrets. `.env.local` from Vercel CLI may contain a short-lived OIDC token; keep it gitignored.

## Remaining follow-ups

- Compress remaining hero/background MP4s (they are `preload="none"` + poster, but files are still large).
- When going public: unset `SITE_PASSWORD`, set `ALLOW_INDEXING=true`, rebuild, confirm `/robots.txt` allows `/` and advertises `/sitemap.xml`.
- Optional: per-page Open Graph copy still includes some WP leftover descriptions in `PAGE_SEO` — content pass, not a deploy blocker.
- Docker image (`PORT=3102`) must receive the same env as Vercel; `ALLOW_INDEXING` must be present at `docker build` / `npm run build` time.
