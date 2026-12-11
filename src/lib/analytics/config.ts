/**
 * Cookieless audience measurement (Umami Cloud, EU region).
 *
 * Only anonymous, aggregated statistics for this site: no cookies, no
 * localStorage and no personal data in events. See the privacy policy.
 */
export const analyticsConfig = {
  enabled: true,
  websiteId: '4b77dfee-5ea4-4af0-a9e4-cde4520187e0',
  scriptSrc: 'https://cloud.umami.is/script.js',
  hostUrl: 'https://cloud.umami.is',
  domains: 'www.solbotferros.es,solbotferros.es',
} as const;
