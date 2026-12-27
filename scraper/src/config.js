const path = require('path');

module.exports = {
  targetOrigin: 'https://newwindowconsultancy.com',
  primaryDataReference: 'https://www.dedaphub.com',
  userAgent:
    process.env.SCRAPER_USER_AGENT ||
    'DedaHubAcademicScraper/1.0 (+https://www.dedaphub.com; educational-assignment)',
  requestTimeoutMs: 20000,
  delayBetweenRequestsMs: Number(process.env.SCRAPER_DELAY_MS || 500),
  maxPages: Number(process.env.SCRAPER_MAX_PAGES || 60),
  outputDir: path.resolve(__dirname, '..', 'output'),
  respectRobotsTxt: true,
  allowExternalCrawling: false,
  sitemaps: [
    'https://newwindowconsultancy.com/sitemap_index.xml',
    'https://newwindowconsultancy.com/page-sitemap.xml',
    'https://newwindowconsultancy.com/post-sitemap.xml',
    'https://newwindowconsultancy.com/edubin_megamenu-sitemap.xml',
    'https://newwindowconsultancy.com/eb_header-sitemap.xml',
    'https://newwindowconsultancy.com/eb_footer-sitemap.xml',
    'https://newwindowconsultancy.com/category-sitemap.xml'
  ],
  wpApiBase: 'https://newwindowconsultancy.com/wp-json/wp/v2',
  // Polite crawl headers — never spoofs auth or bypasses CAPTCHAs/paywalls
  headers: {
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7',
    'Accept-Language': 'en-US,en;q=0.9'
  }
};
