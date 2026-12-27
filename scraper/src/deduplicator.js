/**
 * Deduplicates arrays of scraped records by a deterministic key selector.
 * Returns both the unique list and duplicate telemetry.
 */
function deduplicateRecords(records, keyFn) {
  const seen = new Map();
  const unique = [];
  const duplicates = [];

  for (const record of records) {
    const rawKey = keyFn(record);
    const key = String(rawKey || '').trim().toLowerCase();
    if (!key) {
      unique.push(record);
      continue;
    }

    if (seen.has(key)) {
      duplicates.push({
        key,
        duplicateUrl: record.url || record.source_url || record.slug || '',
        name: record.title || record.name || ''
      });
    } else {
      seen.set(key, true);
      unique.push(record);
    }
  }

  return {
    unique,
    duplicateCount: duplicates.length,
    duplicates
  };
}

module.exports = { deduplicateRecords };
