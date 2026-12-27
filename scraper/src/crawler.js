const axios = require('axios');
const cheerio = require('cheerio');
const config = require('./config');
const { fetchRobotsRules, isUrlAllowed } = require('./robots');
const { normalizeUrl } = require('./normalizer');
const { extractPage } = require('./extractors/page');
const { extractWpPost } = require('./extractors/post');
const { extractUniversitiesFromPage } = require('./extractors/university');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const client = axios.create({
  timeout: config.requestTimeoutMs,
  headers: {
    'User-Agent': config.userAgent,
    ...config.headers
  },
  validateStatus: () => true,
  maxRedirects: 5
});

async function discoverSitemapUrls(sitemapUrls, robotsRules) {
  const discovered = new Set();
  const visitedSitemaps = new Set();
  const queue = [...new Set([...(robotsRules?.sitemaps || []), ...sitemapUrls])];
  const sitemapLog = [];

  while (queue.length > 0) {
    const smUrl = queue.shift();
    if (!smUrl || visitedSitemaps.has(smUrl)) continue;
    visitedSitemaps.add(smUrl);

    try {
      const res = await client.get(smUrl);
      if (res.status !== 200 || typeof res.data !== 'string') {
        sitemapLog.push({ url: smUrl, status: res.status, count: 0 });
        continue;
      }
      const $ = cheerio.load(res.data, { xmlMode: true });
      const nestedSitemaps = $('sitemap > loc').map((_, el) => $(el).text().trim()).get();
      const pageLocs = $('url > loc').map((_, el) => $(el).text().trim()).get();

      for (const n of nestedSitemaps) {
        if (!visitedSitemaps.has(n)) queue.push(n);
      }
      for (const loc of pageLocs) {
        const norm = normalizeUrl(loc, config.targetOrigin);
        if (norm) discovered.add(norm);
      }
      sitemapLog.push({ url: smUrl, status: res.status, count: pageLocs.length + nestedSitemaps.length });
      await sleep(200);
    } catch (err) {
      sitemapLog.push({ url: smUrl, status: 'error', error: err.message, count: 0 });
    }
  }

  return { urls: [...discovered], sitemapLog };
}

async function fetchPublicWpRestCollection(endpoint) {
  const items = [];
  let page = 1;
  let totalPages = 1;
  let reportedTotal = 0;

  while (page <= totalPages && page <= 10) {
    const url = `${config.wpApiBase}/${endpoint}?per_page=100&page=${page}`;
    const res = await client.get(url);
    if (res.status !== 200 || !Array.isArray(res.data)) break;

    if (page === 1) {
      totalPages = Number(res.headers['x-wp-totalpages'] || 1);
      reportedTotal = Number(res.headers['x-wp-total'] || res.data.length);
    }
    items.push(...res.data);
    page += 1;
    await sleep(250);
  }

  return { items, reportedTotal, totalPages };
}

async function crawlSite() {
  const startedAt = new Date().toISOString();
  console.log(`[1/5] Checking robots.txt on ${config.targetOrigin} ...`);
  const robotsRules = await fetchRobotsRules(config.targetOrigin);
  console.log(`      robots.txt HTTP ${robotsRules.status}; Disallow rules: ${robotsRules.disallow.length}`);

  console.log(`[2/5] Discovering public XML sitemaps ...`);
  const { urls: sitemapUrls, sitemapLog } = await discoverSitemapUrls(config.sitemaps, robotsRules);
  console.log(`      Discovered ${sitemapUrls.length} URLs across ${sitemapLog.length} sitemaps.`);

  console.log(`[3/5] Reading public WordPress REST API metadata (no auth) ...`);
  const [wpPages, wpPosts, wpCategories, wpTags] = await Promise.all([
    fetchPublicWpRestCollection('pages'),
    fetchPublicWpRestCollection('posts'),
    fetchPublicWpRestCollection('categories'),
    fetchPublicWpRestCollection('tags')
  ]);

  const categoryMap = Object.fromEntries(wpCategories.items.map((c) => [c.id, c.name]));
  const tagMap = Object.fromEntries(wpTags.items.map((t) => [t.id, t.name]));
  const posts = wpPosts.items.map((p) => extractWpPost(p, categoryMap, tagMap));

  // Build crawl queue: sitemaps + category/tag archives + homepage
  const queue = [];
  const queued = new Set();
  const enqueue = (rawUrl) => {
    const u = normalizeUrl(rawUrl, config.targetOrigin);
    if (!u || queued.has(u)) return;
    try {
      if (new URL(u).origin !== config.targetOrigin) return;
    } catch {
      return;
    }
    if (/\.(jpg|jpeg|png|gif|webp|svg|pdf|zip|css|js|xml|ico)$/i.test(new URL(u).pathname)) return;
    // Never touch login, admin, or authentication endpoints
    if (/\/(wp-login\.php|wp-admin|xmlrpc\.php)/i.test(new URL(u).pathname)) return;
    queued.add(u);
    queue.push(u);
  };

  enqueue(config.targetOrigin + '/');
  sitemapUrls.forEach(enqueue);
  wpCategories.items.forEach((c) => enqueue(c.link));
  wpTags.items.forEach((t) => enqueue(t.link));

  console.log(`[4/5] Crawling up to ${config.maxPages} public HTML pages (delay ${config.delayBetweenRequestsMs}ms) ...`);
  const rawPages = [];
  const rawUniversities = [];
  const failedUrls = [];
  const skippedByRobots = [];
  const visited = new Set();

  while (queue.length > 0 && visited.size < config.maxPages) {
    const targetUrl = queue.shift();
    if (visited.has(targetUrl)) continue;
    visited.add(targetUrl);

    if (!isUrlAllowed(targetUrl, robotsRules)) {
      skippedByRobots.push({ url: targetUrl, reason: 'disallowed_by_robots_txt' });
      continue;
    }

    try {
      const res = await client.get(targetUrl);
      const contentType = String(res.headers['content-type'] || '');

      if (res.status >= 400 || res.status === 0) {
        failedUrls.push({
          url: targetUrl,
          status_code: res.status,
          reason: `HTTP ${res.status}`,
          recorded_at: new Date().toISOString()
        });
        console.log(`      [FAIL ${res.status}] ${targetUrl}`);
        continue;
      }

      if (!contentType.includes('text/html')) {
        continue;
      }

      const pageRecord = extractPage(res.data, targetUrl, res.status, contentType);
      rawPages.push(pageRecord);

      // Follow pagination links (e.g. /blog/page/2/)
      for (const pUrl of pageRecord.pagination_links) {
        enqueue(pUrl);
      }

      // Discover internal same-origin links
      for (const iUrl of pageRecord.internal_links) {
        enqueue(iUrl);
      }

      // Extract university records on /universities/
      if (targetUrl.includes('/universities')) {
        const univs = extractUniversitiesFromPage(res.data, targetUrl);
        rawUniversities.push(...univs);
      }

      console.log(`      [OK ${res.status}] ${targetUrl} (${pageRecord.category})`);
    } catch (err) {
      failedUrls.push({
        url: targetUrl,
        status_code: 'NETWORK_ERROR',
        reason: err.message,
        recorded_at: new Date().toISOString()
      });
      console.log(`      [ERR] ${targetUrl} -> ${err.message}`);
    }

    await sleep(config.delayBetweenRequestsMs);
  }

  return {
    startedAt,
    completedAt: new Date().toISOString(),
    robotsRules,
    sitemapLog,
    wpCounts: {
      pages: wpPages.reportedTotal,
      posts: wpPosts.reportedTotal,
      categories: wpCategories.reportedTotal,
      tags: wpTags.reportedTotal
    },
    urlsDiscovered: queued.size,
    pagesProcessed: visited.size,
    rawPages,
    posts,
    rawUniversities,
    failedUrls,
    skippedByRobots
  };
}

module.exports = { crawlSite };
