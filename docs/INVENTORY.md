# Page inventory (live routes)

Dump prototypes that only redirected (`/2356-2/`, `/design-backup/`, `/design2/`, `/new-design/`, `/mega-menu/`, `/blog-post-page/`, `/blog-page-pramod/`, `/case-study-new-design/`) were removed from the app tree. Redirects remain in `next.config.ts`.

| Page | Slug | Notes |
|---|---|---|
| Home | `/` | Hero + partners + home widgets |
| About Us | `/about-us/` | |
| Application Form | `/application-form/` | POST `/api/application/` |
| Blog | `/blog/` | Listing |
| Blog post | `/blog/<slug>/` | Markdown in `content/blog/` |
| Careers | `/careers/` | |
| Case Study-2 | `/case-study-2/` | Dump |
| Case Study | `/case-study-3/` | Dump |
| Construction | `/construction-2/` | `/construction/` redirects here |
| Cookie policy | `/cookie-policy/` | |
| Data | `/data/` | Platform |
| Deploy | `/deploy/` | Platform |
| Device Farm | `/device-farm/` | Platform |
| Enterprise AI Agents | `/enterprise-ai-agents/` | Showcase |
| Evaluate | `/evaluate/` | Platform |
| Industrial Acoustic Monitoring | `/industrial-acoustic-monitoring/` | Showcase |
| Label | `/label/` | Platform |
| Manufacturing | `/manufacturing/` | Showcase |
| Market | `/market/` | Platform |
| Media & Entertainment | `/media-entertainment/` | Showcase |
| Predictive Analytics | `/predictive-analytics/` | Showcase |
| Pricing | `/pricing/` | |
| Privacy Policy | `/privacy-policy/` | |
| Security & Surveillance | `/security-surveillance/` | Showcase |
| Smart Cities | `/smart-cities/` | Showcase |
| Terms & Conditions | `/terms-conditions/` | |
| Train | `/train/` | Platform |
| Voice Intelligence | `/voice-intelligence/` | Showcase |
| Contact | `#contact-form` | In `layout.tsx` on every page |

Contact: `POST /api/contact/`. Health: `GET /api/health/`.
