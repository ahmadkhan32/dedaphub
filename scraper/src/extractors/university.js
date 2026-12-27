const cheerio = require('cheerio');
const { cleanText, normalizeUrl, slugify, missingValue } = require('../normalizer');

/**
 * Unwraps accidental Google imgres redirect links (e.g. City University row in TablePress)
 * to reveal the underlying official URL cleanly while preserving the raw link note.
 */
function cleanUniversityWebsite(rawHref) {
  if (!rawHref) return 'N/A';
  try {
    const parsed = new URL(rawHref);
    if (parsed.hostname.includes('google.com') && parsed.pathname === '/imgres') {
      const ref = parsed.searchParams.get('imgrefurl');
      if (ref) return normalizeUrl(ref, ref);
    }
    return normalizeUrl(rawHref, rawHref);
  } catch {
    return 'N/A';
  }
}

/**
 * Extracts all 24 Malaysian partner university listings from New Window Consultancy's
 * 3 TablePress HTML tables (#tablepress-4, #tablepress-5, #tablepress-6) on /universities/.
 *
 * Verified live DOM structure:
 *   Table headers: [ 'SN', 'Logo', 'University Name', 'Fee Structure' ]
 *   - #tablepress-4: Top Ranking Universities (10 rows)
 *   - #tablepress-5: Mid Budget University    (11 rows)
 *   - #tablepress-6: Low Budget University    (3 rows)
 */
function extractUniversitiesFromPage(html, pageUrl) {
  const $ = cheerio.load(html);
  const origin = new URL(pageUrl).origin;
  const records = [];

  const tableTierMap = {
    'tablepress-4': 'Top Ranking Universities',
    'tablepress-5': 'Mid Budget University',
    'tablepress-6': 'Low Budget University'
  };

  $('table.tablepress').each((_, tbl) => {
    const $tbl = $(tbl);
    const tableId = $tbl.attr('id') || 'tablepress-unknown';
    let tierLabel = tableTierMap[tableId];

    // Fallback: locate closest preceding heading if table ID changes in the future
    if (!tierLabel) {
      const prevHeading = $tbl
        .closest('.elementor-widget')
        .prevAll('.elementor-widget-custom-title-addons, .elementor-widget-heading')
        .first()
        .text();
      tierLabel = cleanText(prevHeading) || 'Partner University';
    }

    $tbl.find('tbody tr').each((rowIdx, tr) => {
      const tds = $(tr).find('td');
      if (tds.length < 3) return;

      const sn = cleanText($(tds[0]).text()) || String(rowIdx + 1);
      const $logoCell = $(tds[1]);
      const $nameCell = $(tds[2]);
      const $feeCell = tds.length >= 4 ? $(tds[3]) : null;

      const rawImgSrc = $logoCell.find('img').attr('src') || $logoCell.find('img').attr('data-src') || '';
      const rawWebsiteHref =
        $nameCell.find('a').first().attr('href') || $logoCell.find('a').first().attr('href') || '';
      const name = cleanText($nameCell.text());
      if (!name) return;

      const feeLabel = $feeCell ? cleanText($feeCell.text()) : '';
      const feeScheduleHref = $feeCell ? $feeCell.find('a').first().attr('href') || '' : '';
      const website = cleanUniversityWebsite(rawWebsiteHref);
      const dataQualityNote = /google\.com\/imgres/i.test(rawWebsiteHref)
        ? 'Normalized from Google imgres redirect URL in source HTML.'
        : '';

      records.push({
        sn,
        name,
        slug: slugify(name),
        category: tierLabel,
        source_table: tableId,
        country: 'Malaysia',
        city_location: 'Malaysia',
        address: 'N/A',
        phone: 'N/A',
        email: 'N/A',
        website: missingValue(website),
        fee_structure_label: missingValue(feeLabel),
        fee_schedule_url: missingValue(feeScheduleHref ? normalizeUrl(feeScheduleHref, origin) : ''),
        price: 'N/A',
        description: missingValue(
          `${name} — listed under "${tierLabel}" on New Window Consultancy (fee link: ${feeLabel || 'N/A'}).` +
            (dataQualityNote ? ` ${dataQualityNote}` : '')
        ),
        features: [tierLabel, feeLabel ? `Fee resource: ${feeLabel}` : 'Partner listing'],
        opening_hours: 'N/A',
        rating_reviews: 'N/A',
        listing_url: normalizeUrl(pageUrl, origin),
        image_urls: rawImgSrc ? [normalizeUrl(rawImgSrc, origin)] : [],
        verification_status: 'scraped_from_nwc_tablepress',
        scraped_at: new Date().toISOString()
      });
    });
  });

  return records;
}

module.exports = { extractUniversitiesFromPage };
