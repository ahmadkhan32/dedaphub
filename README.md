# DedaHub | International university admissions

[Production portal](https://dedaphub.vercel.app/) · [Deployment and WordPress setup](docs/portal-deployment.md)

The Next.js App Router project in `frontend/src` includes a five-slide video hero, a university and programme finder, university profiles, published tuition schedules and country-first student forms. The repository keeps the original theme and plugin folder names so installations can be upgraded in place.

WordPress is the editorial source when connected. The standalone frontend uses the bundled directory. Student forms use WordPress or Supabase when configured. Without either store, they prepare a WhatsApp draft and require the student to send it.

## Important Findings & Transparency
- **`https://www.dedaphub.com/`** returned **`HTTP/1.1 401 Unauthorized` (Server: Squarespace)** during pre-crawl verification; no attempt was made to bypass it.
- **`https://newwindowconsultancy.com/`** serves SSR WordPress HTML (`Edubin` + `Elementor` + `Rank Math` + `TablePress`), explicitly permits crawling via `robots.txt` (`Allow: /`), and hosts 24 partner university entries across 3 TablePress tables.
- **Hosting Separation:** GitHub holds source code, Vercel hosts `frontend/` (Next.js), Supabase hosts PostgreSQL, and **WordPress requires separate PHP-capable hosting**.

## Quick Start

### 1. Run the Next.js Portal (`frontend/`)
```bash
cd frontend
npm ci
npm test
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

### 4. Configure the CMS and submission storage

Follow the [production setup guide](docs/portal-deployment.md) for the WordPress starter import, media controls, Vercel variables and Supabase migration. Use a new database for the fresh schema and the upgrade SQL for an existing DedaHub installation.
