const fs = require('fs');
const path = require('path');
const { stringify } = require('csv-stringify/sync');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function flattenForCsv(records) {
  return records.map((rec) => {
    const flat = {};
    for (const [k, v] of Object.entries(rec)) {
      if (Array.isArray(v)) {
        // Avoid dumping giant link/nav arrays into CSV cells
        if (k === 'internal_links' || k === 'external_links' || k === 'nav_items') continue;
        flat[k] = v.join(' | ');
      } else if (v && typeof v === 'object') {
        flat[k] = JSON.stringify(v);
      } else {
        flat[k] = v === null || v === undefined ? 'N/A' : v;
      }
    }
    return flat;
  });
}

function saveJson(outputDir, filename, data) {
  ensureDir(outputDir);
  const fullPath = path.join(outputDir, filename);
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
  return fullPath;
}

function saveCsv(outputDir, filename, records) {
  ensureDir(outputDir);
  const fullPath = path.join(outputDir, filename);
  const rows = flattenForCsv(records);
  if (!rows.length) {
    fs.writeFileSync(fullPath, '', 'utf8');
    return fullPath;
  }
  const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const csv = stringify(rows, { header: true, columns });
  fs.writeFileSync(fullPath, csv, 'utf8');
  return fullPath;
}

module.exports = { saveJson, saveCsv, ensureDir };
