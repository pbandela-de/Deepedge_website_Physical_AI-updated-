# DeepEdge.ai — WordPress → Next.js

Marketing site (Next.js 16, TypeScript). Content pages are migrated Elementor HTML rendered through `WidgetPage`. Blog posts are markdown.

## Quick start

Requires Node.js 20 or later.

```bash
git clone https://github.com/pbandela-de/Deepedge_website_Physical_AI-updated-.git
cd Deepedge_website_Physical_AI-updated-
npm install
npm run dev
```

Open http://localhost:3000

Health: `GET http://localhost:3000/api/health/` → `{ "ok": true, "service": "deepedge-web" }`

Copy `.env.example` to `.env.local` only if you need custom settings. Local `npm run dev` does not need secrets: leave `SITE_PASSWORD` empty to keep the optional Basic Auth gate off, and leave `SMTP_HOST` empty so contact forms log instead of sending mail. Never commit a filled `.env` or `.env.local`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Next.js dev server (default :3000) |
| `npm run dev -- -p 3011` | Same, port used in local QA |
| `npm run lint` | ESLint |
| `npm run build` | Production build (`output: "standalone"`) |
| `npm start` | Serve the production build |

There is **no test suite** in `package.json` yet.

## Environment

See `.env.example`.

| Variable | Role |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for sitemap and Open Graph |
| `SITE_USER` / `SITE_PASSWORD` | Optional Basic Auth gate in `src/proxy.ts`. Empty `SITE_PASSWORD` turns the gate off (local default). |
| `MAIL_TO` | Inbox for contact and job applications |
| `MAIL_FROM` | From address (falls back to `SMTP_USER`) |
| `SMTP_HOST` | If empty, submissions are logged and the API returns `dev: true` |
| `SMTP_PORT` | Default `587` |
| `SMTP_SECURE` | `true` for TLS-on-connect |
| `SMTP_USER` / `SMTP_PASS` | SMTP auth |

Never commit a filled `.env`.

## Docker

```bash
docker build -t deepedge-web .
docker run -d -p 3102:3102 --env-file .env --name deepedge-web deepedge-web
curl -s http://localhost:3102/api/health/
```

Image listens on **3102** (`Dockerfile` `PORT=3102`).

## Layout

```
src/app/            routes, layout, api/contact, api/application, api/health
src/components/     Header, Footer, ContactSection, WidgetPage, hero
src/content/        migrated page HTML + CSS
src/lib/            mailer, validation, rate-limit, blog, hash nav
content/blog/       markdown posts
public/             static assets
```

## Docs

- `docs/ARCHITECTURE.md` — request path, forms, blog, assets
- `HANDOVER.md` — design rules, nav map, page checklist (agents)
- `docs/INVENTORY.md` — live page inventory

## Brand

Montserrat; content max-width 1140px + 24px gutters; page `#F7F9FB`; CONNECT `#316FF7`. No emoji pictographs (Font Awesome / SVG).
