import { portal } from '@/lib/wordpress';
import { STUDY_LEVELS, COURSES, BLOG_POSTS, SITE_CONFIG } from '@/data/portalData';

export default async function sitemap() {
  const { universities: UNIVERSITIES, programmes } = await portal();
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const staticRoutes = [
    '/',
    '/eligibility','/study-cost','/compare','/student-guide','/consultation','/study-in-malaysia-from-pakistan',
    '/universities',
    '/universities/public',
    '/universities/private',
    '/universities/branch-campuses',
    '/study-levels',
    '/courses',
    '/programmes',
    '/countries',
    '/enquiry',
    '/student-registration',
    '/media-credits',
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
    '/terms',
  ];

  const dynamicRoutes = [
    ...STUDY_LEVELS.map((l) => `/study-levels/${l.slug}`),
    ...COURSES.map((c) => `/courses/${c.slug}`),
    ...UNIVERSITIES.map((u) => '/universities/' + u.slug),
    ...programmes.map((p) => '/programmes/' + p.slug),
    ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
  ];

  return [...new Set([...staticRoutes, ...dynamicRoutes])].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
