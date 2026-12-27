/**
 * Normalization helpers for scraped web records.
 * Fixes common WordPress/Elementor quirks (e.g., "mailto:mailto:...", "tel:tel:...").
 */
function cleanText(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/\u200B|\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUrl(rawUrl, baseOrigin = 'https://newwindowconsultancy.com') {
  if (!rawUrl) return '';
  let url = cleanText(rawUrl);

  // Skip non-http/mailto/tel/javascript anchors where appropriate
  if (/^javascript:/i.test(url) || url === '#') return '';
  if (/^mailto:/i.test(url)) {
    return 'mailto:' + url.replace(/^(mailto:\s*)+/i, '').trim().toLowerCase();
  }
  if (/^tel:/i.test(url)) {
    return 'tel:' + url.replace(/^(tel:\s*)+/i, '').replace(/\s+/g, '').trim();
  }

  try {
    const parsed = new URL(url, baseOrigin);
    parsed.hash = '';
    // Normalize trailing slash on pathless directory routes, keep file extensions untouched
    if (!/\.[a-z0-9]{2,5}$/i.test(parsed.pathname) && !parsed.pathname.endsWith('/')) {
      parsed.pathname += '/';
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

function normalizePhone(rawPhone) {
  if (!rawPhone) return '';
  const cleaned = cleanText(rawPhone).replace(/^tel:\s*/i, '').replace(/[^\d+]/g, '');
  if (cleaned.length < 8 || cleaned.length > 16) return '';
  return cleaned;
}

function normalizeEmail(rawEmail) {
  if (!rawEmail) return '';
  const cleaned = cleanText(rawEmail).replace(/^(mailto:\s*)+/i, '').toLowerCase();
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(cleaned) ? cleaned : '';
}

function slugify(text) {
  return cleanText(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function missingValue(val, fallback = 'N/A') {
  if (val === null || val === undefined) return fallback;
  if (Array.isArray(val)) return val.length ? val : fallback;
  const s = cleanText(val);
  return s.length ? s : fallback;
}

function countMissingFields(records, requiredFields) {
  const counts = {};
  for (const field of requiredFields) counts[field] = 0;

  for (const rec of records) {
    for (const field of requiredFields) {
      const v = rec[field];
      const empty =
        v === null ||
        v === undefined ||
        v === '' ||
        v === 'N/A' ||
        (Array.isArray(v) && v.length === 0);
      if (empty) counts[field] += 1;
    }
  }
  return counts;
}

module.exports = {
  cleanText,
  normalizeUrl,
  normalizePhone,
  normalizeEmail,
  slugify,
  missingValue,
  countMissingFields
};
