const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { saveJson, saveCsv } = require('./exporter');
const config = require('./config');

async function main() {
  const portalDataPath = path.resolve(__dirname, '../../frontend/src/data/portalData.js');
  const mod = await import(pathToFileURL(portalDataPath).href);
  const { UNIVERSITIES, STUDY_LEVELS, COURSES, SCHOLARSHIPS, TESTIMONIALS, SITE_CONFIG } = mod;

  const universities = UNIVERSITIES.map((u) => ({
    name: u.name,
    short_name: u.shortName,
    slug: u.slug,
    university_type: u.type,
    tier: u.tier,
    country: 'Malaysia',
    city: u.city,
    state: u.state,
    established_year: u.established,
    website: u.website,
    official_fee_url: u.officialFeeUrl,
    campuses: u.campuses,
    intakes: u.intakes,
    highlights: u.highlights,
    description: u.description,
    verification_status: u.verificationStatus,
    source_note: u.sourceNote
  }));

  const programmes = [];
  const fees = [];
  for (const u of UNIVERSITIES) {
    for (const p of u.programmes) {
      programmes.push({
        university_slug: u.slug,
        university_name: u.name,
        university_type: u.type,
        study_level: p.level,
        course_area: p.course,
        name: p.name,
        slug: `${u.slug}-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
        duration_months: p.durationMonths,
        official_url: u.officialFeeUrl
      });
    }
    for (const f of u.fees) {
      fees.push({
        university_slug: u.slug,
        university_name: u.name,
        university_type: u.type,
        study_level: f.level,
        programme_name: f.programme,
        student_category: f.category,
        tuition_fee_min: f.min,
        tuition_fee_max: f.max,
        currency: f.currency,
        fee_period: f.period,
        registration_fee: f.regFee,
        sst_applicable: f.sst,
        sst_rate_percent: f.sst ? 6 : 0,
        academic_year: '2025/2026',
        source_url: u.officialFeeUrl,
        fee_status: u.verificationStatus,
        notes: f.notes
      });
    }
  }

  saveJson(config.outputDir, 'universities.json', universities);
  saveCsv(config.outputDir, 'universities.csv', universities);
  saveJson(config.outputDir, 'programmes.json', programmes);
  saveCsv(config.outputDir, 'programmes.csv', programmes);
  saveJson(config.outputDir, 'fees.json', fees);
  saveCsv(config.outputDir, 'fees.csv', fees);

  // Also generate Supabase database/seed.sql from the exact same dataset
  const esc = (s) => (s === null || s === undefined ? 'null' : `'${String(s).replace(/'/g, "''")}'`);
  const sql = [];
  sql.push('-- =============================================================================');
  sql.push('-- DedaHub — Auto-generated Supabase Seed SQL');
  sql.push('-- Source: frontend/src/data/portalData.js (15 Malaysian Universities)');
  sql.push('-- =============================================================================\n');

  sql.push('-- Site Settings (editable from WordPress Admin / Supabase)');
  const settingsPairs = [
    ['brand_name', SITE_CONFIG.brandName],
    ['contact_phone', SITE_CONFIG.contactPhoneDisplay],
    ['whatsapp_number', SITE_CONFIG.whatsappNumber],
    ['facebook_url', SITE_CONFIG.facebookUrl || ''],
    ['instagram_url', SITE_CONFIG.instagramUrl || ''],
    ['github_url', SITE_CONFIG.githubUrl],
    ['color_navy', SITE_CONFIG.colors.navy],
    ['color_navy_dark', SITE_CONFIG.colors.navyDark],
    ['color_gold', SITE_CONFIG.colors.gold],
    ['color_gold_dark', SITE_CONFIG.colors.goldDark],
    ['color_canvas', SITE_CONFIG.colors.canvas]
  ];
  for (const [k, v] of settingsPairs) {
    sql.push(`insert into public.site_settings (key, value) values (${esc(k)}, ${esc(v)}) on conflict (key) do update set value = excluded.value;`);
  }

  sql.push('\n-- Study Levels');
  STUDY_LEVELS.forEach((lvl, idx) => {
    sql.push(
      `insert into public.study_levels (slug, name, summary, sort_order) values (${esc(lvl.slug)}, ${esc(lvl.name)}, ${esc(lvl.description)}, ${idx + 1}) on conflict (slug) do nothing;`
    );
  });

  sql.push('\n-- Courses / Disciplines');
  COURSES.forEach((c) => {
    sql.push(
      `insert into public.courses (slug, name, faculty_group, description) values (${esc(c.slug)}, ${esc(c.name)}, ${esc(c.facultyGroup)}, ${esc(c.summary)}) on conflict (slug) do nothing;`
    );
  });

  sql.push('\n-- Universities');
  UNIVERSITIES.forEach((u) => {
    sql.push(
      `insert into public.universities (name, slug, short_name, university_type, tier, city, state, established_year, website, official_fee_url, description, highlights, verification_status, source_note, is_featured) values (${esc(u.name)}, ${esc(u.slug)}, ${esc(u.shortName)}, ${esc(u.type)}, ${esc(u.tier)}, ${esc(u.city)}, ${esc(u.state)}, ${u.established}, ${esc(u.website)}, ${esc(u.officialFeeUrl)}, ${esc(u.description)}, ${esc(JSON.stringify(u.highlights))}::jsonb, ${esc(u.verificationStatus)}, ${esc(u.sourceNote)}, ${u.tier === 'top_ranking' || u.slug === 'universiti-malaya'}) on conflict (slug) do nothing;`
    );
  });

  sql.push('\n-- Fee Sources');
  UNIVERSITIES.forEach((u) => {
    sql.push(
      `insert into public.fee_sources (university_id, title, source_url, source_type, publication_year, notes) select id, ${esc(u.name + ' Official Fees Page')}, ${esc(u.officialFeeUrl)}, 'official_university', '2025/2026', ${esc(u.sourceNote)} from public.universities where slug = ${esc(u.slug)};`
    );
  });

  sql.push('\n-- Programmes & Fee Rows (separated by International vs Malaysian)');
  UNIVERSITIES.forEach((u) => {
    u.programmes.forEach((p) => {
      const pSlug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      sql.push(
        `insert into public.programmes (university_id, course_id, study_level, name, slug, duration_months) select u.id, c.id, ${esc(p.level)}, ${esc(p.name)}, ${esc(pSlug)}, ${p.durationMonths} from public.universities u left join public.courses c on c.slug = ${esc(p.course)} where u.slug = ${esc(u.slug)} on conflict (university_id, slug) do nothing;`
      );
    });
    u.fees.forEach((f) => {
      const fSlug = f.programme.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      sql.push(
        `insert into public.programmes (university_id, study_level, name, slug, duration_months) select id, ${esc(f.level)}, ${esc(f.programme)}, ${esc(fSlug)}, ${f.level === 'foundation' ? 12 : f.level === 'diploma' ? 24 : f.level === 'bachelor' ? 36 : f.level === 'masters' ? 18 : 36} from public.universities where slug = ${esc(u.slug)} on conflict (university_id, slug) do nothing;`
      );
      sql.push(
        `insert into public.programme_fees (programme_id, university_id, student_category, tuition_fee_min, tuition_fee_max, registration_fee, sst_applicable, sst_rate_percent, currency, fee_period, academic_year, source_url, fee_status, notes) select p.id, u.id, ${esc(f.category)}, ${f.min}, ${f.max}, ${f.regFee}, ${f.sst}, ${f.sst ? 6 : 0}, ${esc(f.currency)}, ${esc(f.period)}, '2025/2026', ${esc(u.officialFeeUrl)}, ${esc(u.verificationStatus)}, ${esc(f.notes)} from public.universities u join public.programmes p on p.university_id = u.id and p.slug = ${esc(fSlug)} where u.slug = ${esc(u.slug)};`
      );
    });
  });

  sql.push('\n-- Scholarships');
  SCHOLARSHIPS.forEach((s) => {
    sql.push(
      `insert into public.scholarships (name, slug, student_eligibility, study_levels, coverage, criteria, deadline_text, source_url) values (${esc(s.name)}, ${esc(s.slug)}, ${esc(s.eligibility.toLowerCase())}, ${esc(JSON.stringify(s.levels))}::jsonb, ${esc(s.coverage)}, ${esc(s.criteria)}, ${esc(s.deadline)}, ${esc(s.sourceUrl)}) on conflict (slug) do nothing;`
    );
  });

  sql.push('\n-- Testimonials');
  TESTIMONIALS.forEach((t) => {
    sql.push(
      `insert into public.testimonials (student_name, origin_country, university_name, programme_name, quote) values (${esc(t.name)}, ${esc(t.origin)}, ${esc(t.university)}, ${esc(t.programme)}, ${esc(t.quote)});`
    );
  });

  const seedPath = path.resolve(__dirname, '../../database/seed.sql');
  fs.writeFileSync(seedPath, sql.join('\n') + '\n', 'utf8');

  console.log(`Exported ${universities.length} universities, ${programmes.length} programmes, ${fees.length} fee records.`);
  console.log(`Generated ${seedPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
