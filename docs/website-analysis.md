# Complete 22-Point Web-Scraping Analysis — `https://newwindowconsultancy.com/`

> **Project Scope Separation Note**
> - **Design & Assignment Target:** `https://newwindowconsultancy.com/` — inspected live for this university assignment (`robots.txt`, Rank Math XML sitemaps, public WordPress REST API, and HTML DOM).
> - **Primary Data / Brand Reference:** `https://www.dedaphub.com/` — during pre-crawl verification, `HEAD https://www.dedaphub.com/` returned **`HTTP/1.1 401 Unauthorized` (`Server: Squarespace`)**. Per ethical scraping rules, **no bypass was attempted**. DedaHub's brand colors were measured directly from the official uploaded logo (`#222E68`, `#CCA847`, `#F9F9F7`).

---

## 1. Website Name and URL
- **Name:** New Window Consultancy — Trusted Education and Visa Application Center
- **URL:** `https://newwindowconsultancy.com/`
- **CMS Stack:** WordPress + **Edubin** Theme + **Elementor** Page Builder + **Rank Math SEO** + **TablePress**

## 2. Website Type
**International Education & Student Visa Consultancy Website** (service brochure + partner university directory table + blog/resources hub + WhatsApp/form lead generation). It is *not* an ecommerce checkout store, classifieds directory, or real estate site.

## 3. Main Sections / Categories
- Top contact bar (email, Bangladesh phone, WhatsApp CTA)
- Main navigation & dropdowns (Home, About dropdown, Universities, Resources megamenu, Services, Track Application, Become Agent/Partner, Book Appointment)
- Partner University Tiers (Top Ranking Universities, Mid Budget University, Low Budget University)
- Visa & Academic Guides (Google Drive folders/PDFs + official MDAC portal link)
- WordPress Blog Categories: `education`, `learning`, `photography` (in sitemap) plus `graduation`, `uncategorized`, `university` (total 6 in WP REST API)

## 4. Homepage Structure (Top → Bottom, verified `h1`–`h3` order)
1. Utility top bar (`newwindow2u@gmail.com`, `+8801822019698`)
2. Sticky main header with logo, navigation dropdowns, and WhatsApp booking CTA (`wa.me/+60122498519`)
3. Hero section: *H1 — "Malaysia Awaits — Let’s Build Your Academic Future"* / *"Your fast Track to top Malaysian Universities"*
4. Work Process (4 steps): *Free Counselling → University Shortlisting → Application Support → Pre & Post Arrival Support*
5. Why Choose Us: *Transparent pricing, Trust by students, Malaysia-first expert team*
6. Partner Universities Showcase (*"Top Universities We Work With"*)
7. Partner Testimonials (*"What our Partners say"*)
8. Student Testimonials (*"What our Proud Students Saying"*)
9. Frequently Asked Questions (*"Frequently Asked Questions from Our Curious Students"*)
10. Global Footer (`eb_footer/elementor-footer-18/`): Company links, Resources links, Our Office (Malaysia, Bangladesh, Hong Kong), Facebook link (`https://www.facebook.com/newwindow2u`), phones & email.
11. Hidden Edubin login/register modal templates (*"Sign in" / "Sign up"* — **never touched** by scraper).

## 5. Important Internal Pages (14 Published WordPress Pages)
`/`, `/about/`, `/services/`, `/universities/`, `/contact/`, `/apply-now/`, `/track-application/`, `/become-b2b-agent/`, `/partners-engagement/`, `/faqs/`, `/gallery/`, `/blog/`, `/privacy-policy-2/`, `/term-conditions/`.

## 6. Listing / Category Pages
- `/universities/` — Main partner directory (3 TablePress HTML tables totaling **24 institutions**)
- `/blog/` — Blog listing archive (WordPress pagination `.page-numbers`)
- `/category/{slug}/` — 6 WordPress category archives (3 populated in XML sitemap)
- `/tag/{slug}/` — 10 WordPress tag archives (`bba`, `college`, `diploma`, `education`, `graduation`, `learning`, `lms`, `photography`, `university`, `wordpress`)

## 7. Detail Pages
- **Blog post detail pages (6):** e.g. `/how-to-turn-education-into-success/`, `/a-critical-review-of-mobile-learning-integration/`
- **Universities:** New Window Consultancy does **not** have individual internal `/university/{slug}/` detail pages; each row in TablePress links directly to the university's external website and/or external fee sheet. *(DedaHub's new portal solves this gap with dedicated `/university/[slug]` and `/university/[slug]/fees` pages!)*

## 8. Pagination Structure
- **`/universities/`:** **No pagination** — all 24 rows render on a single SSR HTML page inside `#tablepress-4`, `#tablepress-5`, and `#tablepress-6`.
- **`/` (Homepage):** Contains **Swiper carousel dots** (`swiper-pagination`), *not* multi-page listing pagination.
- **`/blog/`:** Uses **standard WordPress pagination** (`.page-numbers`), and `/page/2/` responds HTTP 200.

## 9. All Relevant Publicly Accessible Page Types
Homepage, informational/about/services/contact pages, TablePress university listing page, paginated blog listing, blog detail posts, category & tag archives, legal pages (privacy/terms), lead forms (apply-now/become-b2b-agent), utility page (track-application), Edubin megamenu/header/footer CPT templates (exposed publicly in XML sitemaps).

## 10. Number of Pages That Can Be Discovered
- **XML Sitemaps (`sitemap_index.xml`):** **32 URLs** across 6 sub-sitemaps (14 pages + 6 posts + 3 categories + 2 megamenus + 5 headers + 2 footers).
- **WP REST API + Archives:** **45 known canonical URLs** (adds 3 empty categories + 10 tags).
- **Full Crawler Queue (`scraper/src/index.js`):** Discovered **81 URLs** (including date/author archives and 12 legacy broken `?page_id=...` links returning HTTP 404). Processed **60** pages: **48 HTTP 200 OK**, **12 HTTP 404 Failed**.

## 11. Number of Listing / Detail Records That Can Be Collected
- **University TablePress Records:** **24 unique partner universities**
  - `#tablepress-4` (*Top Ranking Universities*): **10 rows**
  - `#tablepress-5` (*Mid Budget University*): **11 rows**
  - `#tablepress-6` (*Low Budget University*): **3 rows**
- **Blog Posts:** **6 published posts**

## 12. Static / Server-Side Rendered vs JavaScript-Generated
**Server-Side Rendered (SSR) WordPress HTML** (`~540 KB` homepage, `~446 KB` `/universities/`). All primary text, navigation menus, headings, links, TablePress rows, and CSS color variables exist in the initial HTTP HTML response — they do *not* require client-side JS hydration to read.

## 13. Axios + Cheerio vs Playwright
**`Axios + Cheerio` is sufficient and preferred** for this assignment because:
1. Full SSR HTML is returned immediately by WordPress.
2. All 3 TablePress university tables (`table.tablepress tbody tr`) exist in raw HTML.
3. Public XML sitemaps and `/wp-json/wp/v2/` REST endpoints expose exact totals and structured post data.
4. Much lower CPU/memory footprint and far gentler on the target server than headless Chromium.
*(Playwright is only needed if capturing visual screenshots, inspecting runtime-computed CSS after JS animations, or handling JS-rendered forms/SPAs.)*

## 14. Verified HTML Elements & CSS Selectors
- Header & Navigation: `header nav a`, `li.menu-item-has-children`, `ul.sub-menu`, `.edubin-megamenu`
- Headings: `h1`, `h2`, `h3`, `.elementor-widget-custom-title-addons`
- University Tables: `table.tablepress`, `#tablepress-4`, `#tablepress-5`, `#tablepress-6`, `tbody tr`, `td`
- Pagination: `.page-numbers a`, `a[rel="next"]` (distinguished from `.swiper-pagination`)
- Contacts: `a[href^="mailto:"]`, `a[href^="tel:"]`, `a[href*="wa.me/"]`
- Images: `img[src]`, `img[data-src]`
- **Verified CSS Color Tokens & Fonts from Live Homepage:**
  - `--edubin-primary-color: #1b1464` (Deep academic indigo/navy)
  - `--edubin-color-secondary: #021e40` (Dark navy)
  - `--edubin-primary-color-alt: #ff4830` (Alt coral-orange)
  - `--edubin-color-btn-bg: #1b1464`, `--edubin-color-btn-bg-hover: #021e40`, `--edubin-color-btn-text: #ffffff`
  - **Fonts:** `Heebo` (headings/primary) and `Open Sans` (body/secondary)
  *(Note: For DedaHub itself, the brand colors were strictly matched to the uploaded DedaHub logo: Navy `#222E68`, Dark Navy `#151D44`, Gold `#CCA847`, Deep Gold `#B08A35`, Off-White `#F9F9F7` — zero gradients!)*

## 15. Data Fields Available on Each Record
- **Pages:** Name/title, category, URL, canonical URL, status code, meta description, H1/H2/H3, phone, email, website, word count, image URLs, link counts, pagination flag, timestamp.
- **Universities (TablePress):** SN, name, slug, category (tier), source table ID, website URL, fee structure label, fee schedule URL, logo image URL, country (`Malaysia`), description/notes.
- **Posts (WP REST):** ID, slug, title, category, tags, URL, published/modified date, excerpt/description, word count.

## 16. Missing / Optional Fields (Verified from Live Run)
- Across 48 crawled HTML pages: `meta_description` missing on **18**, `h1` missing on **11** (mostly header/footer templates), `phone` missing on **4**, `email` missing on **4**, and `address`, `price`, `opening_hours`, `rating_reviews` are not structured schema fields on individual page templates (`48` marked `N/A` rather than guessed).
- Across 24 university rows: exact numeric tuition (`price`), street `address`, `phone`, `email`, `opening_hours`, and `rating_reviews` are **not displayed inline** in the HTML table (fee links point outward to PDFs/Google Drive or university websites), so they are stored transparently as `N/A`.

## 17. Duplicate Records & Data Quality Defects Found
- **Exact crawl duplicates removed:** `0` pages, `0` posts, `0` universities (deduplicated by canonical URL / slug).
- **Real source-data defects caught & normalized by our scraper:**
  1. Malformed contact anchors: `mailto:mailto:newwindow2u@gmail.com` and `tel:tel:+8801822019698` in live header → normalized cleanly in `normalizer.js`.
  2. Row 4 of `#tablepress-5` (*City university malaysia*) wraps its website in a `google.com/imgres?...&imgrefurl=https://city.edu.my/` redirect → unwrapped automatically in `extractors/university.js`.
  3. Row 10 of `#tablepress-4` (*University of Nottingham*) mistakenly links to the China campus (`https://www.nottingham.edu.cn/`) instead of Malaysia (`https://www.nottingham.edu.my/`). *(Corrected in DedaHub's own portal dataset!)*
  4. **12 broken internal links** (`?page_id=3338`, `10231`, `9228`, etc.) returning HTTP 404 → captured in `scraper/output/failed-urls.json`.

## 18. Website Pagination & URL Patterns
- Pages: `/{slug}/` (flat root hierarchy)
- Blog posts: `/{post-slug}/`
- Pagination: `/blog/page/{n}/` and `/page/{n}/`
- Categories / Tags: `/category/{slug}/`, `/tag/{slug}/`
- Theme CPTs: `/edubin_megamenu/{slug}/`, `/eb_header/{slug}/`, `/eb_footer/{slug}/`

## 19. Publicly Accessible Links Relevant to the Assignment
- All 14 pages, 6 blog posts, `/universities/`, 6 categories, 10 tags, 6 sub-sitemaps, and public `/wp-json/wp/v2/` read endpoints.
- External resource links (collected as metadata only, *not* crawled): Google Drive checklists and `https://imigresen-online.imi.gov.my/mdac/main`.

## 20. `robots.txt` & Applicable Restrictions
Live check (`HTTP 200`):
```text
User-agent: *
Allow: /
Sitemap: https://newwindowconsultancy.com/sitemap.xml
```
- **Disallow rules:** `0` (all public pages allowed).
- **Ethical safeguards enforced regardless:** Explicit exclusion of `/wp-login.php`, `/wp-admin`, `/xmlrpc.php`; 500 ms polite delay between requests; transparent educational `User-Agent`; same-origin only; zero login/CAPTCHA/paywall bypassing; read-only GET requests only.

## 21. Technical Limitations
1. **`dedaphub.com` inaccessible (`401 Unauthorized`, Squarespace):** Live crawl cannot inspect DedaHub's current private Squarespace site without owner access.
2. **External fee sheets:** New Window links outward to Google Drive/PDFs and university sites rather than storing structured per-programme tuition numbers in HTML.
3. **Header/footer template noise:** Rank Math exposes `eb_header`, `eb_footer`, and `edubin_megamenu` CPT URLs in sitemaps, which inflate raw page counts if not categorized separately.
4. **Elementor lazy-loaded images:** Some images appear with `.bv.webp` CDN wrappers or `data-src`.

## 22. Recommended Scraping Strategy (Implemented in `scraper/`)
1. Fetch and parse `robots.txt` first (`src/robots.js`).
2. Discover all canonical URLs via `sitemap_index.xml` and nested sitemaps (`src/crawler.js`).
3. Pull authoritative counts and structured blog records from public `/wp-json/wp/v2/*` endpoints.
4. Crawl same-origin HTML pages politely (500 ms delay), skipping login/admin paths and media binaries.
5. Extract metadata/navigation/contacts via `extractPage`, blog posts via `extractWpPost`, and `#tablepress-4/5/6` rows via `extractUniversitiesFromPage`.
6. Clean URLs/emails/phones (`src/normalizer.js`), deduplicate (`src/deduplicator.js`), fill missing fields explicitly with `N/A`, log failures to `failed-urls.json`, and export CSV + JSON + `scraping-summary.json`.
