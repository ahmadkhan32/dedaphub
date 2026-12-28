export const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const typeName = (type) =>
  ({ public: 'Public', private: 'Private', branch_campus: 'Branch campus' })[type] || 'University';
export const levelName = (level) =>
  ({ foundation: 'Foundation', diploma: 'Diploma', bachelor: 'Bachelor’s', masters: 'Master’s', phd: 'PhD' })[
    level
  ] || level;

export function allowedUrl(url, local = false) {
  if (local && /^\/(?![\\/])[^\\\s]*$/.test(url)) return url;
  try {
    const u = new URL(url);
    if (u.protocol === 'https:' && !u.username && !u.password) return u.href;
  } catch {}
  return '';
}

export function verified(f, u) {
  if (!allowedUrl(f.sourceUrl) || f.verificationStatus !== 'verified_official') return false;
  const host = new URL(f.sourceUrl).hostname;
  const official = [u.website, u.officialFeeUrl]
    .filter((x) => allowedUrl(x))
    .some((x) => {
      const domain = new URL(x).hostname.replace(/^www\./, '');
      return host === domain || host.endsWith('.' + domain);
    });
  const date = String(f.verifiedAt);
  return (
    official &&
    /^\d{4}(\/\d{4})?$/.test(f.academicYear) &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Date.parse(date + 'T00:00:00+05:00') <= Date.now() &&
    new Date(date).toISOString().startsWith(date) &&
    Number.isFinite(f.min) &&
    Number.isFinite(f.max) &&
    f.min > 0 &&
    f.max >= f.min &&
    ['MYR', 'USD'].includes(f.currency) &&
    ['per_year', 'per_semester', 'total_programme'].includes(f.period) &&
    ['international', 'malaysian'].includes(f.category) &&
    u.programmes.some(
      (p) => p.name === f.programme && p.level === f.level && (!f.programmeId || p.id === f.programmeId),
    )
  );
}

const normal = (value) =>
  String(value ?? '')
    .normalize('NFKC')
    .replace(/[’‘]/g, "'")
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
const keyOf = (...parts) => JSON.stringify(parts);
function distinct(rows, key) {
  const seen = new Set();
  return rows.filter((row) => {
    const id = key(row);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
export const uniqueAwards = (rows) =>
  distinct(rows, (s) =>
    keyOf(
      normal(s.name),
      normal(s.university),
      s.eligibility,
      s.criteria,
      s.coverage,
      s.deadline,
      s.sourceUrl,
    ),
  );
export const uniqueSlides = (rows) =>
  distinct(rows, (s) =>
    keyOf(normal(s.heading), normal(s.description), s.video, s.poster, s.mobile, s.button, s.url),
  );

// Consolidate only within an institution. Preserve study levels and tracks with different
// subjects or duration, even when the display titles are identical.
function institution(group, routes) {
  const [u] = group;
  const programmes = new Map();
  const prices = new Map();
  for (const record of group) {
    const byRecord = new Map();
    for (const p of record.programmes) {
      const key = keyOf(normal(p.name), p.level, p.course, p.durationMonths);
      if (!programmes.has(key)) {
        const suffix = p.slug?.endsWith('-' + record.slug) ? slugify(p.name) : p.slug || slugify(p.name);
        const base = u.slug + '-' + (suffix || p.id);
        let slug = base;
        if (routes.has(slug)) slug = base + '-' + p.level;
        for (let n = 2; routes.has(slug); n++) slug = base + '-' + p.level + '-' + n;
        routes.add(slug);
        programmes.set(key, { ...p, ...(u.id ? { universityId: u.id } : {}), url: allowedUrl(p.url), slug });
      }
      byRecord.set(p, programmes.get(key));
    }
    for (const f of record.fees) {
      // Check ownership and the source against the original parent before redirecting a duplicate.
      if (!verified(f, record) || (f.universityId && f.universityId !== record.id)) continue;
      const matches = record.programmes.filter(
        (p) => p.name === f.programme && p.level === f.level && (!f.programmeId || p.id === f.programmeId),
      );
      const targets = new Set(matches.map((p) => byRecord.get(p)));
      if (targets.size !== 1) continue;
      const [p] = targets;
      const key = keyOf(p.slug, f.category, f.academicYear, f.period, f.currency);
      const existing = prices.get(key);
      if (existing && existing.verifiedAt > f.verifiedAt) continue;
      // Two contradictory amounts checked on the same date require editorial review.
      if (existing && existing.verifiedAt === f.verifiedAt) {
        if (existing.min !== f.min || existing.max !== f.max) existing.conflict = true;
        continue;
      }
      prices.set(key, {
        ...f,
        universityId: u.id,
        programmeId: p.id,
        programme: p.name,
        programmeSlug: p.slug,
        universityName: u.name,
        universitySlug: u.slug,
      });
    }
  }
  const list = (field) => group.flatMap((item) => item[field] || []);
  return {
    ...u,
    programmes: [...programmes.values()],
    fees: [...prices.values()].filter((f) => !f.conflict),
    intakes: distinct(list('intakes'), normal),
    campuses: distinct(list('campuses'), normal),
    scholarships: uniqueAwards(list('scholarships')),
    admissions: distinct(list('admissions'), (a) => keyOf(normal(a.title), normal(a.detail), a.url)),
    website: allowedUrl(u.website),
    officialFeeUrl: allowedUrl(u.officialFeeUrl) || allowedUrl(u.website),
    video: allowedUrl(u.video, true),
    logo: allowedUrl(u.logo, true),
    poster: allowedUrl(u.poster, true) || '/posters/city-1440.webp',
  };
}

export function catalogue(records) {
  const groups = new Map(),
    routes = new Set();
  for (const u of records) {
    const host = allowedUrl(u.website) && new URL(u.website).hostname.replace(/^www\./, '');
    const key =
      host && u.city ? keyOf(normal(u.name), normal(u.country || 'Malaysia'), normal(u.city), host) : u.slug;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(u);
  }
  const universities = Array.from(groups.values(), (group) => institution(group, routes));
  return {
    universities,
    fees: universities.flatMap((u) => u.fees),
    programmes: universities.flatMap((u) =>
      u.programmes.map((p) => ({
        ...p,
        universityName: u.name,
        universitySlug: u.slug,
        type: u.type,
        city: u.city,
      })),
    ),
  };
}

// Keep the published source and date alongside both category amounts when they match.
export function feeGroups(rows) {
  const result = new Map();
  for (const f of rows) {
    const key = keyOf(
      f.universitySlug,
      f.programmeSlug,
      f.academicYear,
      f.period,
      f.currency,
      f.sourceUrl,
      f.verifiedAt,
      f.notes,
    );
    if (!result.has(key)) result.set(key, { key, fee: f, amounts: [] });
    result.get(key).amounts.push(f);
  }
  return [...result.values()];
}

// Keep programme previews small and show a second institution where possible.
export function pathwayPreview(matches) {
  const [first, ...rest] = matches;
  const second =
    rest.find((p) => p.universitySlug !== first.universitySlug && p.name !== first.name) ||
    rest.find((p) => p.universitySlug !== first.universitySlug) ||
    rest[0];
  return {
    count: matches.length,
    examples: [first, second].filter(Boolean).map(({ name, slug, universityName, durationMonths }) => ({
      name,
      slug,
      universityName,
      durationMonths,
    })),
  };
}
