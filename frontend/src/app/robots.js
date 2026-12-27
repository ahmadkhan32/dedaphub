import { SITE_CONFIG } from '@/data/portalData';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/']
    },
    sitemap: `${SITE_CONFIG.siteUrl.replace(/\/$/, '')}/sitemap.xml`
  };
}
