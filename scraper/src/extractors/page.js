const cheerio = require('cheerio');
const { cleanText, normalizeUrl, normalizeEmail, normalizePhone, missingValue } = require('../normalizer');

/**
 * Determines the page category from URL pattern.
 */
function classifyPageType(url) {
  try {
    const pathname = new URL(url).pathname.toLowerCase();
    if (pathname === '/' || pathname === '') return 'homepage';
    if (pathname.startsWith('/category/')) return 'category_archive';
    if (pathname.startsWith('/tag/')) return 'tag_archive';
    if (pathname.startsWith('/page/')) return 'paginated_archive';
    if (pathname.startsWith('/edubin_megamenu/')) return 'megamenu_template';
    if (pathname.startsWith('/eb_header/')) return 'header_template';
    if (pathname.startsWith('/eb_footer/')) return 'footer_template';
    if (pathname.includes('/universities')) return 'listing_universities';
    if (pathname.includes('/blog')) return 'listing_blog';
    if (pathname.includes('/contact')) return 'contact';
    if (pathname.includes('/about')) return 'about';
    if (pathname.includes('/services')) return 'services';
    if (pathname.includes('/faqs')) return 'faq';
    if (pathname.includes('/gallery')) return 'gallery';
    if (pathname.includes('/apply-now') || pathname.includes('/become-b2b-agent')) return 'lead_form';
    if (pathname.includes('/track-application')) return 'utility';
    if (pathname.includes('/privacy-policy') || pathname.includes('/term-conditions')) return 'legal';
    return 'page_or_post';
  } catch {
    return 'unknown';
  }
}

/**
 * Extracts structured page-level metadata, navigation menus, dropdowns,
 * contact details, pagination indicators, images, and headings using Cheerio.
 */
function extractPage(html, url, statusCode, contentType = 'text/html') {
  const $ = cheerio.load(html);
  const origin = new URL(url).origin;

  const title = cleanText($('title').first().text());
  const metaDescription = cleanText($('meta[name="description"]').attr('content'));
  const canonical = normalizeUrl($('link[rel="canonical"]').attr('href') || url, origin);
  const h1 = cleanText($('h1').first().text());
  const h2List = $('h2')
    .map((_, el) => cleanText($(el).text()))
    .get()
    .filter(Boolean)
    .slice(0, 20);
  const h3List = $('h3')
    .map((_, el) => cleanText($(el).text()))
    .get()
    .filter(Boolean)
    .slice(0, 20);

  // Clean body copy for contact & length inspection (ignore scripts/styles)
  const $clone = cheerio.load(html);
  $clone('script, style, noscript').remove();
  const bodyText = cleanText($clone('body').text());

  // Emails & phones found in body text and anchors
  const emailSet = new Set();
  const phoneSet = new Set();
  for (const m of bodyText.matchAll(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)) {
    const e = normalizeEmail(m[0]);
    if (e) emailSet.add(e);
  }
  $('a[href^="mailto:"]').each((_, el) => {
    const e = normalizeEmail($(el).attr('href'));
    if (e) emailSet.add(e);
  });
  $('a[href^="tel:"]').each((_, el) => {
    const p = normalizePhone($(el).attr('href'));
    if (p) phoneSet.add(p);
  });
  $('a[href*="wa.me/"]').each((_, el) => {
    const href = $(el).attr('href') || '';
    const match = href.match(/wa\.me\/(\+?\d{8,15})/);
    if (match) phoneSet.add(normalizePhone(match[1]));
  });

  // Extract navigation menu items & dropdown structure
  const navItems = [];
  $('header nav a, header ul.menu a, .edubin-main-menu a, nav[role="navigation"] a').each((_, el) => {
    const label = cleanText($(el).text());
    const rawHref = $(el).attr('href') || '';
    const href = rawHref === '#' ? '#' : normalizeUrl(rawHref, origin);
    const parentLi = $(el).closest('li');
    const isDropdownParent = parentLi.hasClass('menu-item-has-children') || parentLi.children('ul.sub-menu, .edubin-megamenu').length > 0;
    const inSubmenu = $(el).parents('ul.sub-menu, .sub-menu, .edubin-megamenu').length > 0;
    if (label) {
      navItems.push({ label, href: href || rawHref, isDropdownParent, inSubmenu });
    }
  });

  // Pagination checks (distinguishing real WP pagination from Swiper carousel dots)
  const hasWpPagination = $('.page-numbers, .nav-links .next, a[rel="next"]').length > 0;
  const paginationLinks = [];
  $('.page-numbers a, a[rel="next"]').each((_, el) => {
    const nextUrl = normalizeUrl($(el).attr('href'), origin);
    if (nextUrl && !paginationLinks.includes(nextUrl)) paginationLinks.push(nextUrl);
  });

  // Internal vs external links
  const internalLinks = new Set();
  const externalLinks = new Set();
  $('a[href]').each((_, el) => {
    const raw = ($(el).attr('href') || '').trim();
    if (!raw || raw.startsWith('#') || raw.startsWith('javascript:') || raw.startsWith('mailto:') || raw.startsWith('tel:')) {
      return;
    }
    const norm = normalizeUrl(raw, origin);
    if (!norm) return;
    try {
      const parsed = new URL(norm);
      if (parsed.origin === origin) {
        internalLinks.add(norm);
      } else {
        externalLinks.add(norm);
      }
    } catch {
      // ignore invalid URL
    }
  });

  // Public images
  const images = [];
  $('img').each((_, el) => {
    const src = $(el).attr('src') || $(el).attr('data-src') || '';
    if (!src || src.startsWith('data:')) return;
    const full = normalizeUrl(src, origin);
    if (full && !images.some((i) => i.src === full)) {
      images.push({ src: full, alt: cleanText($(el).attr('alt')) || 'N/A' });
    }
  });

  return {
    name: missingValue(h1 || title),
    title: missingValue(title),
    category: classifyPageType(url),
    url: normalizeUrl(url, origin),
    canonical_url: missingValue(canonical),
    status_code: statusCode,
    content_type: contentType,
    meta_description: missingValue(metaDescription),
    h1: missingValue(h1),
    h2_headings: h2List,
    h3_headings: h3List,
    phone: missingValue([...phoneSet].join(' | ')),
    email: missingValue([...emailSet].join(' | ')),
    website: origin,
    address: 'N/A',
    city_location: 'N/A',
    price: 'N/A',
    opening_hours: 'N/A',
    rating_reviews: 'N/A',
    description: missingValue(metaDescription || bodyText.slice(0, 260)),
    features: h2List.slice(0, 6),
    image_urls: images.slice(0, 10).map((i) => i.src),
    image_count: images.length,
    internal_links_count: internalLinks.size,
    external_links_count: externalLinks.size,
    has_wp_pagination: hasWpPagination,
    pagination_links: paginationLinks,
    nav_items_count: navItems.length,
    word_count: bodyText ? bodyText.split(' ').length : 0,
    internal_links: [...internalLinks],
    external_links: [...externalLinks].slice(0, 40),
    nav_items: navItems,
    scraped_at: new Date().toISOString()
  };
}

module.exports = { extractPage, classifyPageType };
