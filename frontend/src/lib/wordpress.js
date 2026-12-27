import { cache } from 'react';
import { UNIVERSITIES, SCHOLARSHIPS, SITE_CONFIG } from '@/data/portalData';
import countries from '@/data/countries.json';
import { slides } from '@/data/slides';
import { catalogue, allowedUrl, uniqueAwards, uniqueSlides } from './catalogue';

export const wpBase = process.env.WORDPRESS_API_URL?.replace(/\/+$/, '');
export const canSave = Boolean(
  (wpBase && process.env.WORDPRESS_API_TOKEN) ||
  (process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    !process.env.SUPABASE_SERVICE_ROLE_KEY.includes('YOUR_')),
);

const local = UNIVERSITIES.map((u) => ({
  ...u,
  poster: '/images/campuses/' + u.slug + '.webp',
  logo: '/logos/' + u.slug + '.webp',
  scholarships: SCHOLARSHIPS.filter((s) => s.university === u.name || s.university.startsWith(u.name + ' (')),
  admissions: u.programmes
    .filter((p) => p.entry)
    .map((p) => ({ title: p.name + ' ·', detail: p.entry, url: p.url })),
}));

function settings(opts = {}) {
  const phone = opts.contact_phone || SITE_CONFIG.contactPhoneDisplay;
  const number = (opts.whatsapp_number || SITE_CONFIG.whatsappNumber).replace(/\D/g, '');
  const colors = Object.fromEntries(
    ['navy', 'navy_dark', 'gold', 'gold_dark', 'canvas']
      .filter((k) => /^#[a-f0-9]{6}$/i.test(opts['color_' + k]))
      .map((k) => ['--dh-' + k.replace('_', '-'), opts['color_' + k]]),
  );
  return {
    phone,
    tel: 'tel:' + phone.replace(/[^+\d]/g, ''),
    whatsapp: 'https://wa.me/' + number,
    email: opts.contact_email || SITE_CONFIG.email,
    github: allowedUrl(opts.github_url || SITE_CONFIG.githubUrl),
    logo: allowedUrl(opts.logo_url),
    facebook: allowedUrl(opts.facebook_url || SITE_CONFIG.facebookUrl),
    instagram: allowedUrl(opts.instagram_url || SITE_CONFIG.instagramUrl),
    colors,
  };
}

// A configured CMS owns its full publication list. Never resurrect a deleted record.
export const portal = cache(async () => {
  if (!wpBase)
    return {
      ...catalogue(local),
      settings: settings(),
      countries,
      slides: uniqueSlides(slides),
      scholarships: uniqueAwards(SCHOLARSHIPS),
    };
  const res = await fetch(wpBase + '/portal', {
    next: { revalidate: 120 },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Error('WordPress catalogue unavailable');
  const cms = await res.json();
  const published = cms.universities.map((u) => {
    const media = local.find((known) => known.slug === (u.starterSlug || u.slug));
    return { ...u, poster: u.poster || media?.poster, logo: u.logo || media?.logo };
  });
  const overrides = new Map(cms.countries.map((c) => [c.iso, c]));
  return {
    ...catalogue(published),
    settings: settings(cms.settings),
    scholarships: uniqueAwards(cms.scholarships),
    countries: countries
      .map((c) => overrides.get(c.iso) || c)
      .sort((a, b) => a.name.localeCompare(b.name, 'en')),
    slides: uniqueSlides(cms.slides).map((s) => ({
      ...s,
      poster: allowedUrl(s.poster, true) || slides[0].poster,
      mobile: allowedUrl(s.mobile, true),
      video: allowedUrl(s.video, true),
      url: allowedUrl(s.url, true) || '/universities',
    })),
  };
});
