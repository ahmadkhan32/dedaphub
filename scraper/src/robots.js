const axios = require('axios');
const config = require('./config');

/**
 * Fetches and parses robots.txt for the target origin.
 * Only checks standard User-agent: * rules and our own User-agent token.
 */
async function fetchRobotsRules(origin = config.targetOrigin) {
  const robotsUrl = `${origin.replace(/\/$/, '')}/robots.txt`;
  const rules = {
    url: robotsUrl,
    status: null,
    raw: '',
    disallow: [],
    allow: [],
    sitemaps: [],
    crawlDelaySeconds: null
  };

  try {
    const res = await axios.get(robotsUrl, {
      timeout: config.requestTimeoutMs,
      headers: { 'User-Agent': config.userAgent, Accept: 'text/plain,*/*' },
      validateStatus: () => true
    });
    rules.status = res.status;

    if (res.status !== 200 || typeof res.data !== 'string') {
      return rules;
    }

    rules.raw = res.data.trim();
    const lines = res.data.split(/\r?\n/);
    let appliesToUs = false;

    for (const rawLine of lines) {
      const line = rawLine.replace(/#.*$/, '').trim();
      if (!line) continue;
      const idx = line.indexOf(':');
      if (idx === -1) continue;

      const key = line.slice(0, idx).trim().toLowerCase();
      const val = line.slice(idx + 1).trim();

      if (key === 'user-agent') {
        const ua = val.toLowerCase();
        appliesToUs = ua === '*' || ua.includes('dedahub');
      } else if (key === 'sitemap') {
        rules.sitemaps.push(val);
      } else if (appliesToUs && key === 'disallow' && val) {
        rules.disallow.push(val);
      } else if (appliesToUs && key === 'allow' && val) {
        rules.allow.push(val);
      } else if (appliesToUs && key === 'crawl-delay') {
        const parsed = parseFloat(val);
        if (!Number.isNaN(parsed)) rules.crawlDelaySeconds = parsed;
      }
    }
  } catch (err) {
    rules.status = 'error';
    rules.error = err.message;
  }

  return rules;
}

/**
 * Simple longest-match robots.txt path evaluator.
 */
function isUrlAllowed(urlString, rules) {
  if (!config.respectRobotsTxt || !rules) return true;
  let parsed;
  try {
    parsed = new URL(urlString);
  } catch {
    return false;
  }
  const pathname = parsed.pathname + parsed.search;

  let bestAllow = -1;
  for (const rule of rules.allow || []) {
    if (pathname.startsWith(rule) && rule.length > bestAllow) {
      bestAllow = rule.length;
    }
  }
  let bestDisallow = -1;
  for (const rule of rules.disallow || []) {
    if (pathname.startsWith(rule) && rule.length > bestDisallow) {
      bestDisallow = rule.length;
    }
  }

  if (bestDisallow === -1) return true;
  return bestAllow >= bestDisallow;
}

module.exports = { fetchRobotsRules, isUrlAllowed };
