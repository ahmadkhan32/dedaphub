const cheerio = require('cheerio');
const { cleanText, normalizeUrl, missingValue } = require('../normalizer');

/**
 * Extracts normalized blog post records from the public WordPress REST API response.
 * Uses only publicly exposed endpoints — no authentication or protected endpoints.
 */
function extractWpPost(wpPost, categoryMap = {}, tagMap = {}) {
  const excerptText = cheerio.load(wpPost.excerpt?.rendered || '').text();
  const contentText = cheerio.load(wpPost.content?.rendered || '').text();
  const cats = (wpPost.categories || []).map((id) => categoryMap[id]).filter(Boolean);
  const tags = (wpPost.tags || []).map((id) => tagMap[id]).filter(Boolean);

  return {
    id: wpPost.id,
    slug: missingValue(wpPost.slug),
    title: missingValue(cleanText(cheerio.load(wpPost.title?.rendered || '').text())),
    category: missingValue(cats.join(', ')),
    tags: missingValue(tags.join(', ')),
    url: normalizeUrl(wpPost.link),
    published_at: missingValue(wpPost.date),
    modified_at: missingValue(wpPost.modified),
    author_id: wpPost.author || 'N/A',
    description: missingValue(cleanText(excerptText || contentText.slice(0, 260))),
    word_count: cleanText(contentText) ? cleanText(contentText).split(' ').length : 0,
    featured_media_id: wpPost.featured_media || 'N/A',
    source_type: 'wordpress_rest_api',
    scraped_at: new Date().toISOString()
  };
}

module.exports = { extractWpPost };
