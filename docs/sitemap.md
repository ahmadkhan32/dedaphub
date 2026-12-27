# Complete Website Sitemap — Discovered Reference & DedaHub Portal

This document cleanly separates **(A) the verified live sitemap of `newwindowconsultancy.com`** from **(B) the proposed DedaHub Malaysia University Admission & Fee Portal routes**.

---

## A. Discovered Live Sitemap — `https://newwindowconsultancy.com/`

Verified via `robots.txt`, Rank Math `sitemap_index.xml`, and public WordPress REST API (`/wp-json/wp/v2/*`):

### Summary Counts
| Resource Type | Verified Count | Source |
|---|---:|---|
| XML Sub-Sitemaps | **6** (plus index = 7) | `/sitemap_index.xml` |
| Published WordPress Pages | **14** | `page-sitemap.xml` & WP REST `X-WP-Total: 14` |
| Published Blog Posts | **6** | `post-sitemap.xml` & WP REST `X-WP-Total: 6` |
| Categories (in sitemap / total in WP REST) | **3 / 6** | `category-sitemap.xml` / `/wp-json/wp/v2/categories` |
| Tags | **10** | `/wp-json/wp/v2/tags` |
| Edubin Megamenu CPT entries | **2** | `edubin_megamenu-sitemap.xml` |
| Header Templates (`eb_header`) | **5** | `eb_header-sitemap.xml` |
| Footer Templates (`eb_footer`) | **2** | `eb_footer-sitemap.xml` |
| **Total Rank Math XML Sitemap URLs** | **32** | Sum of all 6 sub-sitemaps |
| **Total WP REST + Archive URLs** | **45** | 32 + 3 empty categories + 10 tags |
| University Listings on `/universities/` | **24** | 3 TablePress tables (`#tablepress-4`: 10, `#tablepress-5`: 11, `#tablepress-6`: 3) |

### All 14 Published Pages (`page-sitemap.xml`)
1. `/` — Home (New Window Consultancy)
2. `/about/` — About
3. `/partners-engagement/` — Partners Engagement
4. `/faqs/` — FAQs
5. `/gallery/` — Success Gallery
6. `/contact/` — Contact (and "Our Branches" target)
7. `/universities/` — Universities (3 TablePress tables, 24 institutions)
8. `/services/` — Services
9. `/track-application/` — Track Application
10. `/become-b2b-agent/` — Become Agent/Partner
11. `/apply-now/` — Apply Now
12. `/blog/` — Blog (paginated with `.page-numbers`)
13. `/privacy-policy-2/` — Privacy Policy
14. `/term-conditions/` — Terms & Conditions

### All 6 Published Posts (`post-sitemap.xml`)
1. `/a-critical-review-of-mobile-learning-integration/`
2. `/how-to-learn-english-quickly-and-effectively/`
3. `/how-to-learn-faster-and-remember/`
4. `/how-to-start-a-business-with-education/`
5. `/what-you-should-have-asked-your-teachers/`
6. `/how-to-turn-education-into-success/`

### Header Navigation & Dropdown Menus Discovered on `/`
- **Home** → `/`
- **About** (Dropdown parent `#`):
  - About → `/about/`
  - Success Gallery → `/gallery/`
  - Partners Engagement → `/partners-engagement/`
  - FAQs → `/faqs/`
  - Our Branches → `/contact/`
- **Universities** → `/universities/`
- **Resources** (Edubin Megamenu CPT `/edubin_megamenu/resources/`):
  - Academic Pathway & EMGS Stage → External Google Drive Folder
  - Application Checklist → External Google Drive Folder
  - Passport Submission Guidelines → External Google Drive File
  - Photo Submission Guidelines → External Google Drive File
  - Student Arrival Guidelines → External Google Drive File
  - Malaysia Digital Arrival Card → `https://imigresen-online.imi.gov.my/mdac/main`
  - Tourist Visa Checklist → External Google Drive Folder
  - Health Declaration Form → External Google Drive Folder
  - *(Footer also includes E-Visa Checklist → Google Drive Folder)*
- **Services** → `/services/`
- **Track Application** → `/track-application/`
- **Become Agent/Partner** → `/become-b2b-agent/`
- **Book appointment (CTA)** → `https://wa.me/+60122498519`

### Template / Taxonomy URLs
- **Categories (in sitemap):** `/category/education/`, `/category/learning/`, `/category/photography/`
- **Additional Categories (WP REST):** `/category/graduation/`, `/category/uncategorized/`, `/category/university/`
- **Tags:** `/tag/bba/`, `/tag/college/`, `/tag/diploma/`, `/tag/education/`, `/tag/graduation/`, `/tag/learning/`, `/tag/lms/`, `/tag/photography/`, `/tag/university/`, `/tag/wordpress/`
- **Megamenus:** `/edubin_megamenu/resources/`, `/edubin_megamenu/mega-menu/`
- **Headers:** `/eb_header/`, `elementor-header-01` through `04`
- **Footers:** `/eb_footer/`, `/eb_footer/elementor-footer-18/`

---

## B. DedaHub Proposed & Implemented Portal Sitemap (`frontend/src/app/`)

| Group | Route | Page Type |
|---|---|---|
| Core | `/` | Homepage |
| Universities (Dropdown) | `/universities` | All Universities (filterable) |
| | `/universities/public` | Public Universities (IPTA — 6) |
| | `/universities/private` | Private Universities (IPTS — 6) |
| | `/universities/branch-campuses` | International Branch Campuses (3) |
| | `/universities/[slug]` | University profile, media, admissions, fees and enquiry |
| | `/programmes` and `/programmes/[slug]` | Programme finder and course details |
| | `/countries` | Country and dialing code directory |
| | `/student-registration` and `/enquiry` | Student forms |
| | `/media-credits` | Campus photo and video sources |
| | `/university/[slug]` | Permanent redirect to university profile |
| | `/university/[slug]/fees` | Permanent redirect to the university fee section |
| Study Levels (Dropdown) | `/study-levels` | Overview |
| | `/study-levels/foundation` | Foundation / Pre-University |
| | `/study-levels/diploma` | Diploma Programmes |
| | `/study-levels/bachelor` | Bachelor's Degrees (BS) |
| | `/study-levels/masters` | Master's Programmes |
| | `/study-levels/phd` | PhD / Doctoral |
| Admissions (Dropdown) | `/admission-requirements` | Entry & English Requirements |
| | `/application-process` | Step-by-step Admission Workflow |
| | `/intakes` | University Intake Schedule |
| | `/courses` | Courses Overview |
| | `/courses/[slug]` | Dynamic Course Detail (**8 pages**) |
| | `/visa-guidance` | EMGS Stages, Fee Table & MDAC |
| Fees & Aid (Dropdown) | `/fees` | Master Tuition Fee Comparison |
| | `/scholarships` | Scholarships & Waivers |
| Resources (Dropdown) | `/study-in-malaysia` | Study Guide & Living Costs |
| | `/blog` | Articles & Guides Listing |
| | `/blog/[slug]` | Dynamic Article Detail (**3 pages**) |
| | `/faq` | Frequently Asked Questions |
| | `/about` | About DedaHub |
| | `/contact` | Contact & Enquiry Form |
| CTA & Legal | `/apply-now` | Free Assessment / Application Form |
| | `/privacy-policy` | Privacy Policy |
| | `/terms` | Terms & Fee Disclaimer |
| Technical / API | `/sitemap.xml` | Dynamic XML Sitemap |
| | `/robots.txt` | Crawler Rules |
| | `/api/universities`, `/api/fees`, `/api/enquiries` | JSON API Routes |

**Verified Next.js Build Output (`next build`):** **75/75 generated static/SSG entries** (all static routes, 15 `/university/[slug]`, 15 `/university/[slug]/fees`, 8 `/courses/[slug]`, 3 `/blog/[slug]`, `_not-found`, `robots.txt`, `sitemap.xml`, and 3 dynamic API routes `/api/universities`, `/api/fees`, `/api/enquiries`).
