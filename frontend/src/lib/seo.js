import { SITE_CONFIG } from '@/data/portalData';

export function buildMetadata({ title, description, path = '/' }) {
  const fullTitle = title ? `${title} | ${SITE_CONFIG.brandName}` : `${SITE_CONFIG.brandName} — Malaysia University Admission & Fee Portal`;
  const desc = description || SITE_CONFIG.tagline;
  const canonical = `${SITE_CONFIG.siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;

  return {
    title: fullTitle,
    description: desc,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: SITE_CONFIG.brandName,
      type: 'website',
      images: [{ url: `${SITE_CONFIG.siteUrl}/images/dedaphub-logo.jpg`, alt: `${SITE_CONFIG.brandName} Logo` }]
    }
  };
}
