/**
 * WordPress Headless REST API Client for DedaHub.
 * Connects Next.js frontend to the custom PHP WordPress theme/plugin REST endpoints.
 * Falls back cleanly to curated local portalData when WORDPRESS_API_URL is unset or unreachable.
 */
const WP_API_URL = process.env.WORDPRESS_API_URL || '';

export async function fetchFromWordPress(endpoint, options = {}) {
  if (!WP_API_URL || WP_API_URL.includes('cms.dedaphub.com')) {
    return null;
  }

  try {
    const res = await fetch(`${WP_API_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`, {
      next: { revalidate: options.revalidate ?? 300 },
      headers: {
        Accept: 'application/json',
        ...(process.env.WORDPRESS_API_TOKEN
          ? { Authorization: `Bearer ${process.env.WORDPRESS_API_TOKEN}` }
          : {})
      }
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
