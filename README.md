# DedaHub — Malaysia University Admission & Fee Portal

Complete multi-stack repository combining:
- **Public Frontend (`frontend/`)** — **Next.js 15 App Router (React JSX + Tailwind CSS v4)** deployed on Vercel, using exact DedaHub logo colors (Navy `#222E68`, Gold `#CCA847`, Off-White `#F9F9F7`), **zero gradients**, responsive across desktop/tablet/mobile, and covering **15 Malaysian universities** (6 Public, 6 Private, 3 International Branch Campuses) across **Foundation, Diploma, BS/Bachelor's, Master's, and PhD** with separate **International vs Malaysian** fee schedules.
- **WordPress CMS Custom PHP Theme & Plugin (`wordpress/`)** — Full **CRUD** inside the WordPress Admin Dashboard for Universities, Campuses, Programmes, Study Levels, Tuition Fees (International vs Malaysian + 6% SST flag), Intakes, Scholarships, Admission Requirements, Courses, Applications, Enquiries, Testimonials, Fee Sources, Scraping Reports, Website Settings (Logo, Phone, WhatsApp, Facebook, Instagram, GitHub, Colors), and CSV/JSON Data Importer with duplicate checking.
- **Node.js Educational Web Scraper (`scraper/`)** — Polite `axios` + `cheerio` + `csv-stringify` scraper honoring `robots.txt`, skipping `wp-login.php`/`wp-admin`, extracting sitemaps, WP REST API posts, navigation/dropdown menus, and TablePress university tables from `https://newwindowconsultancy.com/`.
- **Supabase PostgreSQL & MongoDB Schemas (`database/`)** — Relational 14-table DDL with RLS (`schema.sql`), auto-generated seed (`seed.sql`), and MongoDB JSON Schema validation (`mongodb-schema.json`).
- **Vite + React Audit Dashboard (`admin-dashboard/`)** — Separate lightweight internal utility for inspecting crawl stats, TablePress records, failed URLs, and fee tables (keeps Vite out of the public Next.js frontend to avoid duplication).
- **Assignment & Project Documentation (`docs/`)** — Complete 22-point website analysis, live sitemap & route inventory, simple-language code walkthrough + university lecturer report template, database design, and SDLC plan.

## Contact & Links
- **Target Domain:** `https://www.dedaphub.com/`
- **GitHub Repository:** `https://github.com/ahmadkhan32/dedaphub`
- **Phone / WhatsApp:** `+92 332 0809686` (`https://wa.me/923320809686`)
- **Facebook / Instagram:** Editable via WordPress Admin Dashboard (`DedaHub Settings`) and `.env.local` (`NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`).

## Important Findings & Transparency
- **`https://www.dedaphub.com/`** returned **`HTTP/1.1 401 Unauthorized` (Server: Squarespace)** during pre-crawl verification; no attempt was made to bypass it.
- **`https://newwindowconsultancy.com/`** serves SSR WordPress HTML (`Edubin` + `Elementor` + `Rank Math` + `TablePress`), explicitly permits crawling via `robots.txt` (`Allow: /`), and hosts 24 partner university entries across 3 TablePress tables.
- **Hosting Separation:** GitHub holds source code, Vercel hosts `frontend/` (Next.js), Supabase hosts PostgreSQL, and **WordPress requires separate PHP-capable hosting**.

## Quick Start

### 1. Run the Next.js Portal (`frontend/`)
```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

### 2. Run the Web Scraper (`scraper/`)
```bash
cd scraper
npm install
npm run crawl           # crawls newwindowconsultancy.com (public pages only)
npm run export-portal   # exports universities/programmes/fees CSV+JSON & database/seed.sql
```

### 3. Run the Vite Scraping Audit Dashboard (`admin-dashboard/`)
```bash
cd admin-dashboard
npm install
npm run dev      # http://localhost:5174
npm run build
```

### 4. Install the WordPress Theme & Plugin (`wordpress/`)
1. Upload `wordpress/wp-content/themes/dedaphub-education/` to your PHP WordPress host's `/wp-content/themes/` and activate **DedaHub Education Consultancy**.
2. Upload `wordpress/wp-content/plugins/dedaphub-university-manager/` to `/wp-content/plugins/` and activate.
3. Configure Contact/WhatsApp/Social URLs & exact colors under **DedaHub Settings**.
4. Import `scraper/output/universities.json` via **DedaHub Settings → Data Import**.

### 5. Set up Supabase Database (`database/`)
1. Run `database/schema.sql` in Supabase SQL Editor.
2. Run `database/seed.sql`.
3. Copy `.env.example` to `frontend/.env.local` and fill in your Supabase credentials.
