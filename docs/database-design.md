# Database Design — CSV, JSON, MongoDB & Supabase (PostgreSQL)

This document specifies the four final data schemas required for the **DedaHub Malaysia University Admission & Fee Portal** and university web-scraping assignment.

## 1. Entity-Relationship Diagram (Supabase PostgreSQL)

```mermaid
erDiagram
    UNIVERSITIES ||--o{ CAMPUSES : has
    UNIVERSITIES ||--o{ PROGRAMMES : offers
    UNIVERSITIES ||--o{ FEE_SOURCES : references
    UNIVERSITIES ||--o{ INTAKES : opens
    UNIVERSITIES ||--o{ SCHOLARSHIPS : awards
    COURSES ||--o{ PROGRAMMES : groups
    PROGRAMMES ||--o{ PROGRAMME_FEES : priced_by
    PROGRAMMES ||--o{ ADMISSION_REQUIREMENTS : requires
    FEE_SOURCES ||--o{ PROGRAMME_FEES : verifies
    UNIVERSITIES ||--o{ ENQUIRIES : target_of
```

> **Critical Fee Integrity Rule:** Tuition fees live in `programme_fees` (NOT flattened onto `universities`), because fees depend on **university + programme + study level + student category (`international` vs `malaysian`) + currency + billing period + SST status**.

## 2. Supabase Relational Tables (`database/schema.sql`)

1. `universities` — Public (`public`), Private (`private`), and Branch Campus (`branch_campus`) institutions.
2. `campuses` — Multi-campus support (e.g., UCSI KL/Kuching/Springhill, UTM Johor Bahru/KL).
3. `study_levels` — Lookup table for `foundation`, `diploma`, `bachelor`, `masters`, `phd`.
4. `courses` — Discipline categories (CS & IT, Business, Engineering, Medicine, Accounting, Hospitality, Education, Law).
5. `programmes` — Specific degree/diploma tracks mapped to university, course area, study level, mode, and duration.
6. `fee_sources` — Source URL audit log recording official fee schedule links, publication year, and retrieval date.
7. `programme_fees` — Separated `international` vs `malaysian` fee records with min/max tuition, registration fee, 6% SST flag, currency (`MYR` / `USD`), `fee_period` (`total_programme`, `per_year`, `per_semester`), academic year, and `fee_status`.
8. `admission_requirements` — Academic grade threshold, English requirement (IELTS/TOEFL/MUET), required documents JSONB.
9. `intakes` — Intake name, start month, application deadline, status.
10. `scholarships` — Award coverage, eligibility (`international`/`malaysian`/`both`), levels JSONB, source URL.
11. `enquiries` — Private, server-written requests including country, country_code, dial_code and nullable phone and email with workflow status (`new` → `contacted` → `shortlisting` → `applied` → `visa_stage` → `closed`).
12. `testimonials` — Student quotes managed from CMS admin.
13. `scraping_logs` — Crawl summary telemetry stored after each scraper run.
14. `site_settings` — Mirrors WordPress Admin Dashboard settings (logo, phone, WhatsApp, FB/IG/GitHub URLs, flat brand colors).

Row level security is enabled. Anonymous and signed-in clients have no direct access to student submissions. The server uses the service role for Supabase intake. Public fee reads require a published matching institution and programme, verified status, year, source and date. See the [upgrade instructions](portal-deployment.md).

## 3. CSV Schema (`scraper/output/*.csv`)

- **`newwindow-pages.csv` / `pages.csv`**: `name, title, category, url, canonical_url, status_code, content_type, meta_description, h1, h2_headings, h3_headings, phone, email, website, address, city_location, price, opening_hours, rating_reviews, description, features, image_urls, image_count, internal_links_count, external_links_count, has_wp_pagination, pagination_links, nav_items_count, word_count, external_links, scraped_at`
- **`newwindow-universities.csv`**: `sn, name, slug, category, source_table, country, city_location, address, phone, email, website, fee_structure_label, fee_schedule_url, price, description, features, opening_hours, rating_reviews, listing_url, image_urls, verification_status, scraped_at`
- **`universities.csv`**: `name, short_name, slug, university_type, tier, country, city, state, established_year, website, official_fee_url, campuses, intakes, highlights, description, verification_status, source_note`
- **`programmes.csv`**: `university_slug, university_name, university_type, study_level, course_area, name, slug, duration_months, official_url`
- **`fees.csv`**: `university_slug, university_name, university_type, study_level, programme_name, student_category, tuition_fee_min, tuition_fee_max, currency, fee_period, academic_year, source_url, fee_status, verified_at, notes`

## 4. JSON Schema (`scraper/output/*.json`)

Arrays of normalized UTF-8 objects preserving nested arrays (`h2_headings`, `highlights`, `campuses`, `intakes`, `image_urls`, `features`), accompanied by `failed-urls.json` and `scraping-summary.json`.

## 5. MongoDB Schema (`database/mongodb-schema.json`)

Document-oriented alternative using JSON Schema validation across three collections:
- `scraped_pages` — Unique index on `url`, secondary index on `category`.
- `universities` — Unique index on `slug`, compound index on `{ university_type: 1, city: 1 }`, with embedded `fees[]` array separated by `student_category`.
- `scraping_runs` — Audit snapshots storing `robots_txt`, `crawl_stats`, and `missing_fields`.

## 6. Importing Seed Data into Supabase

1. Create a Supabase project and open **SQL Editor**.
2. Execute `database/schema.sql`.
3. Execute `database/seed.sql` (generated automatically from `frontend/src/data/portalData.js` via `node scraper/src/export-portal-dataset.js`).
4. Copy project URL and keys into `frontend/.env.local` and Vercel Environment Variables.
