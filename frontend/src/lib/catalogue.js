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
export function catalogue(records) {
  const universities = records.map((u) => {
    const programmes = u.programmes.map((p) => ({
      ...p,
      url: allowedUrl(p.url),
      slug: u.slug + '-' + (p.slug?.endsWith('-' + u.slug) ? slugify(p.name) : p.slug || slugify(p.name)),
    }));
    const fees = u.fees
      .filter((f) => verified(f, u))
      .map((f) => ({ ...f, universityName: u.name, universitySlug: u.slug }));
    return {
      ...u,
      programmes,
      fees,
      website: allowedUrl(u.website),
      officialFeeUrl: allowedUrl(u.officialFeeUrl) || allowedUrl(u.website),
      video: allowedUrl(u.video, true),
      logo: allowedUrl(u.logo, true),
      poster: allowedUrl(u.poster, true) || '/posters/city-1440.webp',
    };
  });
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
