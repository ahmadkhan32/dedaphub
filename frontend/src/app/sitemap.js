import { UNIVERSITIES, STUDY_LEVELS, COURSES, BLOG_POSTS, SITE_CONFIG } from '@/data/portalData';

export default function sitemap() {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const staticRoutes = [
    '/',
    '/universities',
    '/universities/public',
    '/universities/private',
    '/universities/branch-campuses',
    '/study-levels',
    '/courses',
    '/fees',
    '/scholarships',
    '/admission-requirements',
    '/application-process',
    '/intakes',
    '/study-in-malaysia',
    '/visa-guidance',
    '/blog',
    '/about',
    '/contact',
    '/apply-now',
    '/faq',
    '/privacy-policy',
    '/terms'
  ];

  const dynamicRoutes = [
    ...STUDY_LEVELS.map((l) => `/study-levels/${l.slug}`),
    ...COURSES.map((c) => `/courses/${c.slug}`),
    ...UNIVERSITIES.flatMap((u) => [`/university/${u.slug}`, `/university/${u.slug}/fees`]),
    ...BLOG_POSTS.map((p) => `/blog/${p.slug}`)
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date()
  }));
}
