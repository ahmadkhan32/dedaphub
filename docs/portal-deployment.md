# DedaHub deployment and administrator guide

The live Next.js app uses the existing Vercel project with `frontend/` as its root. Its default catalogue covers 15 Malaysian universities and 145 programmes. The searchable country field describes the student’s contact location. It includes the 249 ISO 3166-1 entries plus AC, TA and XK.

## Connect WordPress on a PHP host

1. Install WordPress with PHP 8.1 or newer and enable HTTPS and pretty permalinks. Back up the database before upgrading an existing installation.
2. Copy `wordpress/wp-content/themes/dedaphub-education` and `wordpress/wp-content/plugins/dedaphub-university-manager` to their corresponding WordPress directories. Activate the theme and plugin together. The existing theme registers the academic content types. The manager adds the slides, countries, media fields, starter import and API.
3. On a fresh install, open **DedaHub Settings → Starter catalogue → Import and publish starter catalogue**. The importer records a stable starter key so rerunning it preserves renamed posts and items still in the trash. It also checks earlier records by slug or matching title and parent. A permanently deleted starter entry can be created again during an explicit import. If the CMS already has its own records, review them before importing. The optional CSV importer handles university profiles only.
4. Open `https://YOUR-CMS-HOST/wp-json/dedaphub/v1/portal` and confirm the public catalogue. Choose a long random secret with a password manager. Define `DEDAPHUB_API_TOKEN` in the host’s private wp-config.php before the WordPress bootstrap. Keep the value out of the repository and chat.
5. In the DedaHub Vercel project, set **WORDPRESS_API_URL** to `https://YOUR-CMS-HOST/wp-json/dedaphub/v1` and **WORDPRESS_API_TOKEN** to the same secret. Set them for production, then redeploy. Never give a secret a NEXT_PUBLIC prefix. Keep the canonical site URL set to the domain serving the portal.
6. Check the catalogue, make one test submission with nonpersonal data, verify its private entry in WordPress, then trash the test. For public intake, configure request limits on the hosting provider and a staff process for retention and deletion.

When configured, WordPress owns the complete list of published records. An empty list stays empty and a failed request does not republish archived fixtures. Public content revalidates after 120 seconds. A cold cache needs a working CMS. The catalogue excludes private and password-protected content. Enquiries and application records never appear in the public catalogue.

## Edit content

| Admin area | How to update the portal |
| --- | --- |
| Universities | Edit the title and description, assign one university type and enter city, country, website and fee directory. Upload a logo, cover or MP4/WebM in Portal details. Use Campuses to attach a campus by university. |
| Programmes | Select the university, one study level and subject area. Enter duration, course entry conditions, English requirements and the official URL. |
| Tuition Fees | Choose the same university as the linked programme. Set student category, amount, currency, billing period, year, HTTPS source and verification date. Tick the verification checkbox after checking the source. Use the same minimum and maximum for a fixed amount. |
| Admission Reqs and Intakes | Choose the university. Specify the qualification or course in the title, include conditions and link the source. For intake dates include month, status and deadline. |
| Scholarships | Choose a university or leave it blank for a general award. Record eligibility, criteria, value, deadline and source. |
| Hero slides | Use the title for the heading, the editor for a plain description and Order for sequence. Choose a video, poster, mobile poster, button label and HTTPS or site-relative URL. Draft or trash a slide to hide it. |
| Countries | Edit the name or international prefix for an ISO code. Reset restores its original value. Antarctica, Bouvet Island and Heard and McDonald Islands use a full international number when supplied. |
| DedaHub Settings | Update the logo, colors, telephone, WhatsApp number and social accounts. |
| Applications and Enquiries | Administrators can inspect, edit, change status and delete private entries. Applications are routed to Applications. Contact, registration and counselling requests go to Enquiries. Registration records student interest. It does not create a login. |

## Prevent duplicate listings and requests

- Use the existing editor to update a record. The frontend consolidates repeated institution records when their name, city, country and official website host match. It keeps programmes scoped to that institution, study level, subject and duration. The first matching institution supplies the profile and route. These checks leave the source posts intact.
- Each fee belongs to one programme, student category, year, currency and billing period. The newest verified figure wins. If two different amounts have the same latest verification date, the frontend withholds that price until you correct the conflicting records. International and Malaysian rates share a card when they have the same source, date, period and notes.
- The four student forms lock during submission. Retrying the same unchanged form after a failed acknowledgement reuses its reference. WordPress checks this reference before inserting a private post. Supabase uses the existing UUID primary key and ignores repeat inserts. A new form or a reload starts a new request.

## Optional PostgreSQL storage

For an existing Supabase project with the prior schema, apply `database/portal-upgrade.sql`. It preserves historical rows, removes broad access to enquiries and hides estimated fees through the public read policy. On a new project use `database/schema.sql` followed by `database/seed.sql`. The seed is a snapshot. Editing WordPress does not automatically replicate the catalogue into Supabase.

Configure **NEXT_PUBLIC_SUPABASE_URL** and **SUPABASE_SERVICE_ROLE_KEY** as Vercel environment variables and redeploy. If WordPress and its submission token are both configured, submissions go only to WordPress. Otherwise the API uses the configured Supabase project. A failed write is never retried against a second store. Supabase-only enquiries are managed in that database.

With neither destination configured, students can prepare a draft locally and explicitly open WhatsApp. Nothing is saved by DedaHub. The server returns HTTP 503 for a valid request without storage. Both contact fields may be blank. A phone number is normalized to international format and server-side country lookup supplies the name, ISO and prefix.

## Verify or refresh the release

Run `npm ci`, `npm test` and `npm run build` in frontend with Node 22.14 or newer. Run `npm run cms-seed` after changing local source records. Run `npm run export-portal` from scraper to refresh structured exports and SQL. The brand export script reads the original JPEG and produces light and dark transparent WebP lockups. Campus photographs and stock footage credits are available at `/media-credits`.

The release contains 17 category-specific figures across 11 programmes. Each row links to its exact schedule, retains its billing period and records the date checked. The sources are [Universiti Malaya](https://study.um.edu.my/doc/tution-fee/Fee%20Structure%2C%20UG%2C%20International%20-%20Updated%2022%20Oct%202025.pdf), [APU](https://publicwebsite-media.apu.edu.my/assets/2026-02/e2026Jan-APU%20Fee%20Guide_Int%20UG_3.8.pdf?VersionId=mHI74oCK26ON7iYLokGJrTjiaUy94J1F), [Monash Malaysia](https://www.monash.edu.my/study/undergraduate/fees) and [Heriot-Watt Malaysia](https://www.hw.ac.uk/malaysia/study/fees-and-funding/tuition-fees). Verify the student’s intake before giving a quote. Historical schedules do not establish current pricing.
