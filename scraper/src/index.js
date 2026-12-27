const config = require('./config');
const { crawlSite } = require('./crawler');
const { deduplicateRecords } = require('./deduplicator');
const { countMissingFields } = require('./normalizer');
const { saveJson, saveCsv } = require('./exporter');

async function main() {
  console.log('====================================================');
  console.log('  DedaHub Educational Web Scraper (Node.js)');
  console.log('  Target Reference:', config.targetOrigin);
  console.log('  Mode: Respectful public-only (Axios + Cheerio)');
  console.log('====================================================\n');

  const result = await crawlSite();

  // Deduplicate pages, posts, and discovered universities
  const pageDedup = deduplicateRecords(result.rawPages, (p) => p.url);
  const postDedup = deduplicateRecords(result.posts, (p) => p.url || p.slug);
  const univDedup = deduplicateRecords(result.rawUniversities, (u) => u.slug || u.name);

  // Clean lightweight copies for JSON export (drop giant duplicate internal link lists from main page summary)
  const navSnapshot = pageDedup.unique.find((p) => p.category === 'homepage')?.nav_items || [];
  const pagesExport = pageDedup.unique.map(({ internal_links, nav_items, ...rest }) => rest);

  // Missing field counts
  const pageMissing = countMissingFields(pagesExport, [
    'title',
    'meta_description',
    'h1',
    'phone',
    'email',
    'address',
    'price',
    'opening_hours',
    'rating_reviews'
  ]);
  const univMissing = countMissingFields(univDedup.unique, [
    'name',
    'category',
    'address',
    'phone',
    'email',
    'website',
    'price',
    'opening_hours',
    'rating_reviews'
  ]);

  console.log('\n[5/5] Exporting CSV, JSON, failed URLs, and summary ...');
  saveJson(config.outputDir, 'newwindow-pages.json', pagesExport);
  saveCsv(config.outputDir, 'newwindow-pages.csv', pagesExport);
  saveCsv(config.outputDir, 'pages.csv', pagesExport);

  saveJson(config.outputDir, 'newwindow-posts.json', postDedup.unique);
  saveCsv(config.outputDir, 'newwindow-posts.csv', postDedup.unique);

  saveJson(config.outputDir, 'newwindow-universities.json', univDedup.unique);
  saveCsv(config.outputDir, 'newwindow-universities.csv', univDedup.unique);

  saveJson(config.outputDir, 'newwindow-navigation.json', navSnapshot);
  saveJson(config.outputDir, 'failed-urls.json', result.failedUrls);

  const summary = {
    target_url: config.targetOrigin,
    primary_data_reference_note:
      'https://www.dedaphub.com/ returned HTTP 401 Unauthorized (Squarespace) during pre-crawl verification; not bypassed.',
    started_at: result.startedAt,
    completed_at: result.completedAt,
    robots_txt: {
      url: result.robotsRules.url,
      status: result.robotsRules.status,
      raw: result.robotsRules.raw,
      disallow_rules: result.robotsRules.disallow,
      sitemaps_declared: result.robotsRules.sitemaps
    },
    sitemaps: result.sitemapLog,
    wordpress_rest_totals: result.wpCounts,
    crawl_stats: {
      urls_discovered: result.urlsDiscovered,
      pages_processed: result.pagesProcessed,
      successful_pages: pagesExport.length,
      failed_pages: result.failedUrls.length,
      skipped_by_robots: result.skippedByRobots.length,
      blog_posts_collected: postDedup.unique.length,
      nwc_university_cards_found: result.rawUniversities.length,
      nwc_unique_universities: univDedup.unique.length,
      duplicates_removed: {
        pages: pageDedup.duplicateCount,
        posts: postDedup.duplicateCount,
        universities: univDedup.duplicateCount
      }
    },
    missing_fields: {
      pages: pageMissing,
      universities: univMissing
    },
    output_files: [
      'newwindow-pages.json',
      'newwindow-pages.csv',
      'pages.csv',
      'newwindow-posts.json',
      'newwindow-posts.csv',
      'newwindow-universities.json',
      'newwindow-universities.csv',
      'newwindow-navigation.json',
      'failed-urls.json',
      'scraping-summary.json'
    ]
  };

  saveJson(config.outputDir, 'scraping-summary.json', summary);

  console.log('\n==================== CRAWL SUMMARY ====================');
  console.log('Pages discovered:        ', summary.crawl_stats.urls_discovered);
  console.log('Pages processed:         ', summary.crawl_stats.pages_processed);
  console.log('Successful HTML pages:   ', summary.crawl_stats.successful_pages);
  console.log('Failed pages:            ', summary.crawl_stats.failed_pages);
  console.log('Skipped by robots.txt:   ', summary.crawl_stats.skipped_by_robots);
  console.log('WP REST Posts collected: ', summary.crawl_stats.blog_posts_collected);
  console.log('University items found:  ', summary.crawl_stats.nwc_university_cards_found);
  console.log('Unique university items: ', summary.crawl_stats.nwc_unique_universities);
  console.log('Duplicates removed:      ', JSON.stringify(summary.crawl_stats.duplicates_removed));
  console.log('Missing fields (pages):  ', JSON.stringify(pageMissing));
  console.log('=======================================================\n');
}

main().catch((err) => {
  console.error('Fatal scraper error:', err);
  process.exit(1);
});
