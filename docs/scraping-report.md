# Web-Scraping Code Explanation & University Lecturer Final Report Structure

This guide explains the Node.js scraper (`scraper/src/`) in **simple language** and gives you a ready-to-present **assignment report structure** for your lecturer.

---

## Part 1: Simple-Language Explanation of the Code

Think of our scraper like a polite student researcher reading a website page by page and taking clean notes into Excel (`CSV`) and structured files (`JSON`):

1. **`src/config.js` (The Settings Notebook)**
   - Stores the target website (`https://newwindowconsultancy.com`), our polite wait time between pages (`500 ms` so we never overload their server), maximum pages (`60`), and our honest `User-Agent` name (`DedaHubAcademicScraper/1.0`).
2. **`src/robots.js` (Asking Permission First)**
   - Downloads `/robots.txt` before crawling anything. Reads `Allow` / `Disallow` rules and sitemap URLs. If a page were disallowed, `isUrlAllowed()` would skip it automatically.
3. **`src/crawler.js` (Walking Through the Website)**
   - Downloads `sitemap_index.xml` and all 6 sub-sitemaps (finding **32 URLs** immediately).
   - Queries the public WordPress REST API (`/wp-json/wp/v2/pages`, `posts`, `categories`, `tags`) with zero login.
   - Adds every discovered internal link to a queue, **skips login/admin pages** (`wp-login.php`, `wp-admin`, `xmlrpc.php`), follows pagination links (`.page-numbers`), waits `500 ms`, downloads HTML with **Axios**, and records broken URLs (`404`/errors).
4. **`src/extractors/page.js` (Reading Each Page with Cheerio)**
   - **Cheerio** lets Node.js read HTML using CSS selectors just like jQuery (`$('h1')`, `$('header nav a')`, `$('a[href^="mailto:"]')`).
   - Collects titles, meta descriptions, headings, navigation & dropdown menus, phone/email links, images, word counts, and pagination indicators.
5. **`src/extractors/university.js` (Reading the TablePress University Tables)**
   - On `/universities/`, it targets `table.tablepress` (`#tablepress-4`, `#tablepress-5`, `#tablepress-6`).
   - For each row, it extracts Serial Number, Logo URL, University Name, Official Website (even fixing a messy `google.com/imgres` redirect!), Fee Structure link, and budget tier (`Top Ranking`, `Mid Budget`, `Low Budget`).
6. **`src/extractors/post.js` (Reading Blog Posts)**
   - Converts WordPress REST API JSON posts into clean records with readable category & tag names.
7. **`src/normalizer.js` (Cleaning Messy Data)**
   - Fixes extra whitespace, repairs broken `mailto:mailto:` / `tel:tel:` links found on the real site, formats phone numbers, creates clean URL slugs, and fills empty values with `N/A` so reports never crash on `null`.
8. **`src/deduplicator.js` (Removing Duplicates)**
   - Uses a JavaScript `Map` to ensure every page URL, post slug, and university name appears only once, counting duplicates removed.
9. **`src/exporter.js` & `src/index.js` (Saving Results & Printing Summary)**
   - Writes clean UTF-8 **CSV** and **JSON** files into `scraper/output/`, saves `failed-urls.json`, and prints `scraping-summary.json` showing discovered pages, processed pages, successes, failures, duplicates, and missing fields.
10. **`src/export-portal-dataset.js` (Generating DedaHub Portal Exports & SQL)**
    - Converts DedaHub's curated 15-university, 70-programme, 128-fee-row dataset into `universities.csv/json`, `programmes.csv/json`, `fees.csv/json`, and `database/seed.sql`.

---

## Part 2: Final University Report Structure (Ready for Your Lecturer)

1. **Title Page** — Project Title (*Educational Web Scraping & Malaysia University Admission Portal — DedaHub*), Student Name, ID, Course, Lecturer, Date.
2. **Abstract / Executive Summary** — Concise 150-word overview stating the target (`newwindowconsultancy.com`), method (`Axios + Cheerio`), key live counts (81 discovered, 60 processed, 48 HTTP 200, 12 HTTP 404, 6 posts, 24 universities), and the resulting DedaHub portal.
3. **Objectives & Scope** — Clearly distinguish the *design/scraping assignment target* (`newwindowconsultancy.com`) from the *primary data/brand reference* (`dedaphub.com`, noting the verified `HTTP 401 Unauthorized` Squarespace status).
4. **Ethical & Legal Compliance** — Include the exact `robots.txt` text (`Allow: /`), rate limiting (`500 ms`), login/admin exclusions, read-only GET requests, and no CAPTCHA/paywall bypassing.
5. **Website Analysis (22 Points)** — Present `docs/website-analysis.md` (site type, WordPress + Edubin + Elementor + TablePress stack, homepage structure, dropdowns, CSS tokens, pagination findings, static vs JS decision).
6. **Methodology & Architecture** — Flowchart showing:
   ```mermaid
   flowchart LR
       A[Start Crawler] --> B[Check robots.txt]
       B --> C[Parse XML Sitemaps & WP REST]
       C --> D[Queue Public HTML Pages]
       D --> E[Axios GET + 500ms Delay]
       E --> F[Cheerio Extractors & TablePress]
       F --> G[Normalize & Deduplicate]
       G --> H[Export CSV / JSON / Summary]
   ```
7. **Data Schema Design** — Summarize CSV, JSON, MongoDB (`mongodb-schema.json`), and Supabase PostgreSQL (`database/schema.sql`) schemas (`docs/database-design.md`).
8. **Implementation & Testing Results** — Paste the exact crawl summary from `scraper/output/scraping-summary.json`:
   - URLs discovered: **81**
   - Pages processed: **60**
   - Successful HTML pages: **48**
   - Failed pages (404 broken links): **12** (logged in `failed-urls.json`)
   - Skipped by `robots.txt`: **0**
   - WP REST Posts: **6**
   - Unique TablePress Universities: **24** (10 Top + 11 Mid + 3 Low)
   - Duplicates removed: **0**
   - Missing fields: `meta_description` (18), `h1` (11), `phone` (4), `email` (4), structured `price/address/hours/rating` (`48` = `N/A`)
9. **Data Quality Observations** — Highlight real discoveries (`mailto:mailto:` typo, `google.com/imgres` link wrapped on City University, 12 broken `?page_id=...` links, Swiper carousel dots vs real `.page-numbers` pagination).
10. **Application Integration (DedaHub Portal)** — Demonstrate screenshots/routes of the Next.js portal, Vite audit dashboard, WordPress Admin CRUD theme (`dedaphub-education`), and Supabase schema.
11. **Conclusion & Future Work** — Note limitations (`dedaphub.com` auth wall, external fee PDFs) and future enhancements (scheduled fee-PDF verification, official university API feeds, automated CI regression checks).
12. **References & Appendix** — `robots.txt`, Rank Math sitemap URLs, EMGS official portal, MOHE/MQA references, GitHub repository (`https://github.com/ahmadkhan32/dedaphub`).
