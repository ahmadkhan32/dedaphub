# Complete SDLC Plan, Responsive Matrix & Deployment Architecture

## 1. Software Development Life Cycle (SDLC) — Agile Iterative Model

| Phase | Deliverable | Tools / Output | Status |
|---|---|---|---|
| **1. Planning & Scope** | Define separate purposes: DedaHub (data/brand), New Window Consultancy (design & assignment analysis). | Project charter, logo color extraction (`#222E68`, `#CCA847`, `#F9F9F7`). | Complete |
| **2. Requirements & Analysis** | 22-point website analysis of `newwindowconsultancy.com`, robots.txt, XML sitemaps, TablePress DOM audit, `dedaphub.com` HTTP status verification. | `docs/website-analysis.md`, `docs/sitemap.md` | Complete |
| **3. System & Database Design** | Multi-stack separation (Next.js + WordPress PHP + Supabase + Vite Audit Dashboard), ERD, 4 schemas (CSV/JSON/MongoDB/Supabase). | `database/schema.sql`, `database/mongodb-schema.json`, `docs/database-design.md` | Complete |
| **4. Scraper Development** | Polite Node.js crawler (Axios + Cheerio + csv-stringify) respecting `robots.txt`, skipping `wp-login.php`, extracting TablePress universities, deduplicating, logging failed URLs. | `scraper/src/*`, `scraper/output/*` | Complete |
| **5. Frontend & CMS Build** | Next.js 15 App Router public portal (`frontend/`), React+Vite audit utility (`admin-dashboard/`), custom WordPress PHP theme + CRUD plugin (`wordpress/`). | `frontend/`, `admin-dashboard/`, `wordpress/` | Complete |
| **6. Testing & Verification** | Build checks (`next build`, `vite build`), scraper output audit, responsive viewport review, cross-browser checklist, accessibility focus/keyboard nav checks. | Build logs & QA matrix below | In progress |
| **7. Deployment & Hosting** | Source control on GitHub (`ahmadkhan32/dedaphub`), Next.js on Vercel, WordPress PHP theme on PHP-capable host, PostgreSQL on Supabase. | `vercel.json`, `.env.example`, Git workflow | Ready for auth/push |
| **8. Maintenance** | Quarterly university fee re-verification against official bursary PDFs, 6% SST & EMGS policy updates, automated scraping audit logs. | WordPress Fee Sources & Scraping Reports | Ongoing |

## 2. Deployment Architecture (Critical Hosting Note)

- **GitHub (`https://github.com/ahmadkhan32/dedaphub`)** — Single monorepo holding Next.js frontend, Vite dashboard, WordPress PHP theme/plugin, Node.js scraper, SQL schemas, and docs.
- **Vercel (`https://www.dedaphub.com`)** — Hosts **`frontend/` (Next.js App Router)**. Note: *Vercel does NOT execute conventional PHP WordPress installations.*
- **PHP-Capable Hosting (e.g., Hostinger / cPanel / VPS)** — Hosts **WordPress CMS** with `wordpress/wp-content/themes/dedaphub-education` and `wordpress/wp-content/plugins/dedaphub-university-manager` for Admin Dashboard CRUD and `/wp-json/dedaphub/v1/` REST endpoints.
- **Supabase (PostgreSQL)** — Stores relational universities, programmes, separated International vs Malaysian fee rows, enquiries, and crawl logs.

## 3. Responsive Viewport Test Matrix

| Device Class | Viewport | Key Checks |
|---|---|---|
| Desktop | `1440 × 900` | Full horizontal nav with hover/focus dropdowns, 3-column university grid, wide fee table. |
| Laptop | `1366 × 768` | Hero fits above fold, zero nav wrapping, readable typography. |
| Tablet | `768 × 1024` | Collapses nav into mobile drawer toggle, 2-column grids, scrollable fee tables. |
| Mobile | `390 × 844` | Single-column cards, touch-friendly stacked buttons, compact floating WhatsApp pill. |
| Small Mobile | `360 × 800` | Zero horizontal page overflow, readable table inside `overflow-x-auto` wrapper. |

## 4. Cross-Browser Compatibility Test Plan

Browser testing should be verified manually on real engines (not assumed from CSS alone):
- Google Chrome (Windows / Android)
- Microsoft Edge (Windows)
- Mozilla Firefox (Windows / macOS)
- Apple Safari (macOS / iOS)
- Samsung Internet (Android)

Checklist: semantic HTML5 landmarks, keyboard `Tab`/`Escape` dropdown navigation, accessible focus outlines (`#B08A35`), `overflow-x-auto` fee tables, inline SVG social icons (zero icon-font dependency), WCAG contrast (white on `#222E68` and `#151D44`, `#151D44` on `#CCA847`).

## 5. Brand Color Specification (Zero Gradients)

All colors are flat solids measured directly from the uploaded DedaHub logo (`media_1798396951610_531106b4.jpg`, 1220×702):

| Token | Hex | Source in Logo / Role |
|---|---|---|
| `--dh-navy` | `#222E68` | Primary D stroke, connector nodes, `Dedap` wordmark |
| `--dh-navy-dark` | `#151D44` | Flat darkened navy shade for top bar, footer, hover |
| `--dh-gold` | `#CCA847` | Mortarboard cap, hub circle, `Hub` wordmark |
| `--dh-gold-dark` | `#B08A35` | Cap shadow band for hover, borders, focus rings |
| `--dh-canvas` | `#F9F9F7` | Dominant off-white logo canvas background |
| `--dh-surface` | `#FFFFFF` | Cards and data tables |
| `--dh-text` | `#22283A` | High-contrast body copy |
| `--dh-muted` | `#5A6275` | Secondary metadata & notes |
