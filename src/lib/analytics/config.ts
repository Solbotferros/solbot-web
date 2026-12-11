/**
 * Cookieless audience measurement (Umami Cloud, EU region).
 *
 * Only anonymous, aggregated statistics for this site: no cookies, no
 * localStorage and no personal data in events. See the privacy policy.
 */
export const analyticsConfig = {
  enabled: true,
  websiteId: '4b77dfee-5ea4-4af0-a9e4-cde4520187e0',
  // Self-hosted copy of https://cloud.umami.is/script.js, downloaded 2026-12-11
  // (sha256 417a0b92f86899cb94acadcfabc431f1dbff2cb8d2b131f029580e3fd26713dd).
  // No cookies; it only reads an optional "umami.disabled" opt-out flag.
  scriptSrc: '/js/stats.js',
  hostUrl: 'https://cloud.umami.is',
  domains: 'www.solbotferros.es,solbotferros.es',
} as const;
