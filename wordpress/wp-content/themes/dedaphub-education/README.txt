Dedap Hub Education 3.1 — native WordPress theme

1. Use PHP 8.0+ and a current WordPress installation on PHP hosting (not Vercel).
2. Plugins > Add New > Upload Plugin: install and activate the DedaHub University Manager ZIP.
3. Appearance > Themes > Add New > Upload Theme: install this ZIP and activate.
4. Settings > Permalinks: choose Post name and save.
5. DedaHub Settings > Starter catalogue > Import and publish starter catalogue. On an existing installation, back up first and review the new entries. Matching records are preserved. Importing may recreate permanently deleted starter items.
6. Appearance > Dedap Hub Portal Setup: create missing public pages. Existing pages are not overwritten. To add tools to an existing page, use [dedaphub_page key="eligibility"] (replace with the page slug).
7. Settings > Reading: choose the desired homepage. Set branding and contact details in DedaHub Settings.
8. DedaHub Settings: verify contact links. The previous bundled contact defaults are replaced automatically. Custom admin settings are preserved. Check the actual fees, university information, privacy policy, contact details and media permissions before launch. Native forms store private records in WordPress. Keep tracking references private; don't cache form or tracker pages.
9. The guide is a curated multilingual topic assistant, not live generative AI. Vercel is a separate Next.js frontend; connect it to WordPress via WORDPRESS_API_URL and a matching server-only token (see repository .env.example).
