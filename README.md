# DeepEdge.ai — WordPress → Next.js Migration

35-page WordPress/Elementor site rebuilt as a Next.js 16 + TypeScript app.

## Quick Start

```bash
npm install
npm run dev          # localhost:3000
```

## Docker (canonical preview)

```bash
docker build -t deepedge-web .
docker run -d -p 3102:3102 --env-file .env --name deepedge-web deepedge-web
```

## Project Structure

```
src/app/page.tsx                     # Home: HeroSlider → PartnersStrip → WidgetPage
src/app/layout.tsx                   # Header, HashNav, RouteFade, Contact, Footer
src/app/<slug>/page.tsx              # 34 content routes
src/app/blog/[slug]/page.tsx         # 6 markdown blog posts
src/components/HeroSlider.tsx        # 7-slide video hero (local videos)
src/components/WidgetPage.tsx        # Migrated widgets + initMigratedTabs
src/content/home_aug.data.ts         # Home page widgets (7) + scripts (6)
src/content/home_aug.css             # Home page styles
src/content/platform-rhythm.css      # Shared inner-page 1140/72px rhythm
src/lib/scrollToHash.ts              # PLATFORM hash after client navigations
```

## Key Details

- **Font:** Montserrat only (300–800)
- **Container:** 1140px max-width, 24px gutters
- **Page background:** `#F7F9FB`
- **Brand blue:** `#316FF7`
- **Logo:** `/deepedge-logo.png` (local, 36px header)
- **Media:** all local in `public/` (~37MB), 720p videos
- **Backend:** `/api/contact/` + `/api/application/` (Zod + Nodemailer, SMTP not configured)

## Remaining Work

1. SMTP credentials for real form email
2. Extract 2MB base64 blobs in `train`/`label` pages
3. Clean up remaining `<html>/<body>` wrappers in widgets 3/4/5
4. Mobile QA pass
5. Production domain setup

## See Also

- `HANDOVER.md` — agent handover, recent rebuild notes, and navigation map (header/footer/page CTAs)
- `docs/INVENTORY.md` — 35-page inventory
- `design-tokens.json` — design system tokens
